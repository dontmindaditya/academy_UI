"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  UPLOAD_LIMITS,
  validateVideo,
  type VideoUploadStatus,
} from "@/constants/upload-limits";

import {
  sendUploadRequest,
  getUploadError,
} from "./use-file-upload";

import {
  useVideoStatus,
  type CheckVideoAction,
} from "./use-video-status";

export interface DirectVideoUpload {
  url: string;
  fields: Record<string, string>;
}

export type StartVideoUploadResult =
  | {
    upload: "parts";
  }
  | {
    upload: DirectVideoUpload;
  }
  | {
    error: string;
  };

export type StartVideoUploadAction = (
  slug: string,
  lessonId: string,
  fileName: string,
  size: number
) => Promise<StartVideoUploadResult>;

interface UseVideoUploadOptions {
  slug: string;
  lessonId: string;

  initialStatus?: VideoUploadStatus;

  startUploadAction: StartVideoUploadAction;
  checkVideoAction: CheckVideoAction;
}

type UploadPhase =
  | "idle"
  | "starting"
  | "uploading"
  | "uploaded"
  | "cancelled"
  | "error";

interface VideoPartResponse {
  have: number;
  done: boolean;
}

function isVideoPartResponse(
  data: unknown
): data is VideoPartResponse {
  return (
    typeof data === "object" &&
    data !== null &&
    "have" in data &&
    "done" in data &&
    typeof data.have === "number" &&
    Number.isSafeInteger(data.have) &&
    typeof data.done === "boolean"
  );
}

function waitForRetry(
  milliseconds: number,
  signal: AbortSignal
): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(
        new DOMException(
          "Upload cancelled.",
          "AbortError"
        )
      );

      return;
    }

    const timeout = window.setTimeout(() => {
      signal.removeEventListener("abort", cancel);
      resolve();
    }, milliseconds);

    function cancel() {
      window.clearTimeout(timeout);

      reject(
        new DOMException(
          "Upload cancelled.",
          "AbortError"
        )
      );
    }

    signal.addEventListener("abort", cancel, {
      once: true,
    });
  });
}

interface UploadPartsOptions {
  slug: string;
  lessonId: string;
  file: File;
  signal: AbortSignal;
  onProgress: (bytes: number) => void;
}

async function uploadVideoParts({
  slug,
  lessonId,
  file,
  signal,
  onProgress,
}: UploadPartsOptions): Promise<void> {
  let offset = 0;
  let retries = 0;
  let stalledParts = 0;

  while (offset < file.size) {
    signal.throwIfAborted();

    const end = Math.min(
      offset + UPLOAD_LIMITS.VIDEO_CHUNK_BYTES,
      file.size
    );

    const chunk = file.slice(offset, end);

    const currentOffset = offset;

    const url =
      `/a/${encodeURIComponent(slug)}` +
      `/videos/${encodeURIComponent(lessonId)}` +
      `?offset=${currentOffset}`;

    const response = await sendUploadRequest({
      url,
      body: chunk,
      signal,

      onProgress: (loaded) => {
        if (!signal.aborted) {
          onProgress(
            Math.min(
              file.size,
              currentOffset + loaded
            )
          );
        }
      },
    });

    signal.throwIfAborted();

    if (response.status === 429) {
      retries += 1;

      if (
        retries > UPLOAD_LIMITS.MAX_RETRY_ATTEMPTS
      ) {
        throw new Error(
          "The upload service is busy. Please try again later."
        );
      }

      await waitForRetry(
        response.retryAfter ??
        UPLOAD_LIMITS.UPLOAD_RETRY_DELAY_MS,
        signal
      );

      continue;
    }

    if (response.status === 409) {
      throw new Error(
        getUploadError(
          response.data,
          "The upload cannot continue. Remove the video and start again."
        )
      );
    }

    if (response.status === 413) {
      throw new Error(
        "The video part exceeds the 8 MB limit."
      );
    }

    if (response.status === 507) {
      throw new Error(
        "The server has insufficient storage."
      );
    }

    if (response.status !== 200) {
      throw new Error(
        getUploadError(
          response.data,
          "Unable to upload this video."
        )
      );
    }

    if (!isVideoPartResponse(response.data)) {
      throw new Error(
        "The server returned an invalid upload response."
      );
    }

    const receivedBytes = response.data.have;

    if (
      receivedBytes < 0 ||
      receivedBytes > file.size
    ) {
      throw new Error(
        "The server returned an invalid upload offset."
      );
    }

    if (receivedBytes === currentOffset) {
      stalledParts += 1;

      if (stalledParts >= 3) {
        throw new Error(
          "The upload stopped making progress."
        );
      }
    } else {
      stalledParts = 0;
    }

    retries = 0;

    // The server's received byte count determines
    // the next offset, including repeated final chunks.
    offset = receivedBytes;

    onProgress(offset);
  }
}

interface DirectUploadOptions {
  file: File;
  upload: DirectVideoUpload;
  signal: AbortSignal;
  onProgress: (bytes: number) => void;
}

async function uploadDirectly({
  file,
  upload,
  signal,
  onProgress,
}: DirectUploadOptions): Promise<void> {
  const formData = new FormData();

  for (const [name, value] of Object.entries(
    upload.fields
  )) {
    formData.append(name, value);
  }

  // The provider requires the file after its signed fields.
  formData.append("file", file);

  const response = await sendUploadRequest({
    url: upload.url,
    body: formData,
    signal,
    external: true,

    onProgress: (loaded, total) => {
      if (signal.aborted || total <= 0) return;

      onProgress(
        Math.floor((loaded / total) * file.size)
      );
    },
  });

  if (
    response.status < 200 ||
    response.status >= 300
  ) {
    throw new Error(
      getUploadError(
        response.data,
        "The video provider rejected the upload."
      )
    );
  }
}

export function useVideoUpload({
  slug,
  lessonId,
  initialStatus = null,
  startUploadAction,
  checkVideoAction,
}: UseVideoUploadOptions) {
  const controllerRef =
    useRef<AbortController | null>(null);

  const [phase, setPhase] =
    useState<UploadPhase>("idle");

  const [fileName, setFileName] = useState("");

  const [fileSize, setFileSize] = useState(0);

  const [uploadedBytes, setUploadedBytes] =
    useState(0);

  const [error, setError] = useState("");

  const videoStatus = useVideoStatus({
    slug,
    lessonId,
    initialStatus,
    checkVideoAction,
  });

  const {
    startPolling,
    resetStatus,
  } = videoStatus;

  useEffect(() => {
    return () => {
      controllerRef.current?.abort();
      controllerRef.current = null;
    };
  }, [slug, lessonId]);

  const uploadVideo = useCallback(
    async (file: File): Promise<boolean> => {
      if (controllerRef.current) {
        return false;
      }

      const validationError = validateVideo(file);

      if (validationError) {
        setError(validationError);
        setPhase("error");

        return false;
      }

      const controller = new AbortController();

      controllerRef.current = controller;

      setError("");
      setPhase("starting");
      setFileName(file.name);
      setFileSize(file.size);
      setUploadedBytes(0);

      try {
        const result = await startUploadAction(
          slug,
          lessonId,
          file.name,
          file.size
        );

        controller.signal.throwIfAborted();

        if ("error" in result) {
          throw new Error(result.error);
        }

        setPhase("uploading");

        const updateProgress = (bytes: number) => {
          if (controller.signal.aborted) return;

          setUploadedBytes(
            Math.max(0, Math.min(bytes, file.size))
          );
        };

        if (result.upload === "parts") {
          await uploadVideoParts({
            slug,
            lessonId,
            file,
            signal: controller.signal,
            onProgress: updateProgress,
          });
        } else {
          await uploadDirectly({
            file,
            upload: result.upload,
            signal: controller.signal,
            onProgress: updateProgress,
          });
        }

        controller.signal.throwIfAborted();

        setUploadedBytes(file.size);
        setPhase("uploaded");

        startPolling("processing");

        return true;
      } catch (error) {
        if (controller.signal.aborted) {
          return false;
        }

        setPhase("error");

        setError(
          error instanceof Error
            ? error.message
            : "Unable to upload the video."
        );

        return false;
      } finally {
        if (controllerRef.current === controller) {
          controllerRef.current = null;
        }
      }
    },
    [
      slug,
      lessonId,
      startUploadAction,
      startPolling,
    ]
  );

  const cancelUpload = useCallback(() => {
    if (!controllerRef.current) return;

    controllerRef.current.abort();
    controllerRef.current = null;

    setPhase("cancelled");
    setError("");
  }, []);

  const resetUpload = useCallback(() => {
    controllerRef.current?.abort();
    controllerRef.current = null;

    setPhase("idle");
    setFileName("");
    setFileSize(0);
    setUploadedBytes(0);
    setError("");

    resetStatus();
  }, [resetStatus]);

  const progress =
    phase === "uploaded"
      ? 100
      : fileSize > 0
        ? Math.min(
          99,
          Math.floor(
            (uploadedBytes / fileSize) * 100
          )
        )
        : 0;

  return {
    phase,

    fileName,
    fileSize,
    uploadedBytes,
    progress,

    error: error || videoStatus.error,

    isStarting: phase === "starting",

    isUploading:
      phase === "starting" ||
      phase === "uploading",

    isUploaded: phase === "uploaded",

    isCancelled: phase === "cancelled",

    isProcessing: videoStatus.isProcessing,

    isReady: videoStatus.isReady,

    isFailed: videoStatus.isFailed,

    status: videoStatus.status,

    checking: videoStatus.checking,

    uploadVideo,
    cancelUpload,
    resetUpload,

    refreshStatus: videoStatus.refreshStatus,
  };
}

export default useVideoUpload;