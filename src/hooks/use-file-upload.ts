"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { useRouter } from "next/navigation";

import {
  validateLessonFile,
  UPLOAD_LIMITS,
} from "@/constants/upload-limits";

export interface UploadResponse {
  status: number;
  data: unknown;
  retryAfter: number | null;
}

interface UploadRequestOptions {
  url: string;
  body: Blob | FormData;
  signal: AbortSignal;
  onProgress?: (loaded: number, total: number) => void;
  external?: boolean;
}

export function sendUploadRequest({
  url,
  body,
  signal,
  onProgress,
  external = false,
}: UploadRequestOptions): Promise<UploadResponse> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(
        new DOMException("Upload cancelled.", "AbortError")
      );

      return;
    }

    const target = new URL(
      url,
      window.location.origin
    );

    if (
      !external &&
      target.origin !== window.location.origin
    ) {
      reject(new Error("Invalid upload destination."));
      return;
    }

    if (
      external &&
      (
        target.protocol !== "https:" ||
        target.username ||
        target.password
      )
    ) {
      reject(
        new Error("Invalid external upload destination.")
      );

      return;
    }

    const xhr = new XMLHttpRequest();

    xhr.open("POST", target.href);

    xhr.withCredentials = false;

    if (!(body instanceof FormData)) {
      xhr.setRequestHeader(
        "Content-Type",
        "application/octet-stream"
      );
    }

    function abort() {
      xhr.abort();
    }

    function cleanup() {
      signal.removeEventListener("abort", abort);
    }

    signal.addEventListener("abort", abort, {
      once: true,
    });

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        onProgress?.(event.loaded, event.total);
      }
    };

    xhr.onload = () => {
      cleanup();

      const contentType =
        xhr.getResponseHeader("Content-Type") ?? "";

      if (
        !external &&
        (
          !xhr.responseURL ||
          new URL(xhr.responseURL).href !== target.href ||
          contentType.includes("text/html")
        )
      ) {
        reject(
          new Error(
            "Your session or upload permission is unavailable."
          )
        );

        return;
      }

      let data: unknown = null;

      if (contentType.includes("application/json")) {
        try {
          data = JSON.parse(xhr.responseText);
        } catch {
          reject(
            new Error("Invalid server response.")
          );

          return;
        }
      }

      const retryHeader =
        xhr.getResponseHeader("Retry-After");

      const retrySeconds = retryHeader
        ? Number(retryHeader)
        : NaN;

      resolve({
        status: xhr.status,
        data,
        retryAfter:
          Number.isFinite(retrySeconds) &&
            retrySeconds >= 0
            ? retrySeconds * 1000
            : null,
      });
    };

    xhr.onerror = () => {
      cleanup();

      reject(
        new Error(
          "Network error. Check your connection."
        )
      );
    };

    xhr.onabort = () => {
      cleanup();

      reject(
        new DOMException(
          "Upload cancelled.",
          "AbortError"
        )
      );
    };

    xhr.ontimeout = () => {
      cleanup();

      reject(new Error("The upload timed out."));
    };

    xhr.send(body);
  });
}

export function getUploadError(
  data: unknown,
  fallback: string
): string {
  if (
    data &&
    typeof data === "object" &&
    "error" in data &&
    typeof data.error === "string"
  ) {
    return data.error;
  }

  return fallback;
}

interface UseFileUploadOptions {
  slug: string;
  lessonId: string;
  existingFiles?: number;
  checking?: boolean;
}

type UploadState =
  | "idle"
  | "uploading"
  | "checking"
  | "error"
  | "cancelled";

export function useFileUpload({
  slug,
  lessonId,
  existingFiles = 0,
  checking = false,
}: UseFileUploadOptions) {
  const router = useRouter();

  const controllerRef =
    useRef<AbortController | null>(null);

  const [status, setStatus] =
    useState<UploadState>("idle");

  const [progress, setProgress] = useState(0);

  const [error, setError] = useState("");

  const [fileName, setFileName] = useState("");

  useEffect(() => {
    return () => {
      controllerRef.current?.abort();
      controllerRef.current = null;
    };
  }, [slug, lessonId]);

  useEffect(() => {
    if (!checking) return;

    const interval = window.setInterval(() => {
      router.refresh();
    }, UPLOAD_LIMITS.FILE_STATUS_INTERVAL_MS);

    return () => {
      window.clearInterval(interval);
    };
  }, [checking, router]);

  const uploadFile = useCallback(
    async (file: File): Promise<boolean> => {
      if (controllerRef.current) return false;

      const validationError = validateLessonFile(
        file,
        existingFiles
      );

      if (validationError) {
        setError(validationError);
        setStatus("error");

        return false;
      }

      const controller = new AbortController();

      controllerRef.current = controller;

      setStatus("uploading");
      setFileName(file.name);
      setProgress(0);
      setError("");

      try {
        const params = new URLSearchParams({
          lesson: lessonId,
          name: file.name,
        });

        const response = await sendUploadRequest({
          url:
            `/a/${encodeURIComponent(slug)}/files?` +
            params.toString(),

          body: file,

          signal: controller.signal,

          onProgress: (loaded, total) => {
            if (controller.signal.aborted) return;

            setProgress(
              Math.min(
                99,
                Math.round((loaded / total) * 100)
              )
            );
          },
        });

        if (controller.signal.aborted) return false;

        if (response.status === 429) {
          throw new Error(
            "The upload service is busy. Please try again shortly."
          );
        }

        if (response.status === 413) {
          throw new Error(
            "The file is too large or the upload was too slow."
          );
        }

        if (response.status === 503) {
          throw new Error(
            "File uploads are currently unavailable."
          );
        }

        if (
          response.status !== 200 ||
          !response.data ||
          typeof response.data !== "object" ||
          !("ok" in response.data) ||
          response.data.ok !== true
        ) {
          throw new Error(
            getUploadError(
              response.data,
              "Unable to upload this file."
            )
          );
        }

        setProgress(100);
        setStatus("checking");

        router.refresh();

        return true;
      } catch (error) {
        if (controller.signal.aborted) {
          return false;
        }

        setError(
          error instanceof Error
            ? error.message
            : "Unable to upload the file."
        );

        setStatus("error");

        return false;
      } finally {
        if (controllerRef.current === controller) {
          controllerRef.current = null;
        }
      }
    },
    [slug, lessonId, existingFiles, router]
  );

  const cancelUpload = useCallback(() => {
    if (!controllerRef.current) return;

    controllerRef.current.abort();
    controllerRef.current = null;

    setStatus("cancelled");
    setProgress(0);
  }, []);

  const resetUpload = useCallback(() => {
    controllerRef.current?.abort();
    controllerRef.current = null;

    setStatus("idle");
    setProgress(0);
    setFileName("");
    setError("");
  }, []);

  return {
    status,
    progress,
    error,
    fileName,

    isUploading: status === "uploading",
    isChecking: checking,

    uploadFile,
    cancelUpload,
    resetUpload,
  };
}

export default useFileUpload;