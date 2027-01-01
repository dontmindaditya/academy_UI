"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { useRouter } from "next/navigation";

import {
  UPLOAD_LIMITS,
  type VideoUploadStatus,
} from "@/constants/upload-limits";

export type CheckVideoAction = (
  slug: string,
  lessonId: string
) => Promise<VideoUploadStatus>;

interface UseVideoStatusOptions {
  slug: string;
  lessonId: string;
  initialStatus: VideoUploadStatus;

  checkVideoAction: CheckVideoAction;
}

export function useVideoStatus({
  slug,
  lessonId,
  initialStatus,
  checkVideoAction,
}: UseVideoStatusOptions) {
  const router = useRouter();

  const [status, setStatus] =
    useState<VideoUploadStatus>(initialStatus);

  const [checking, setChecking] = useState(false);
  const [error, setError] = useState("");

  const checkingRef = useRef(false);
  const versionRef = useRef(0);

  useEffect(() => {
    versionRef.current += 1;

    checkingRef.current = false;

    setStatus(initialStatus);
    setChecking(false);
    setError("");

    return () => {
      versionRef.current += 1;
    };
  }, [slug, lessonId, initialStatus]);

  const refreshStatus = useCallback(async () => {
    if (checkingRef.current) return;

    const version = versionRef.current;

    checkingRef.current = true;
    setChecking(true);

    try {
      const nextStatus = await checkVideoAction(
        slug,
        lessonId
      );

      if (version !== versionRef.current) return;

      setStatus(nextStatus);
      setError("");

      if (
        nextStatus === "ready" ||
        nextStatus === "failed"
      ) {
        router.refresh();
      }
    } catch {
      if (version === versionRef.current) {
        setError(
          "Unable to check the video status."
        );
      }
    } finally {
      if (version === versionRef.current) {
        checkingRef.current = false;
        setChecking(false);
      }
    }
  }, [slug, lessonId, checkVideoAction, router]);

  const polling =
    status === "uploading" ||
    status === "processing";

  useEffect(() => {
    if (!polling) return;

    const interval = window.setInterval(() => {
      void refreshStatus();
    }, UPLOAD_LIMITS.VIDEO_STATUS_INTERVAL_MS);

    return () => {
      window.clearInterval(interval);
    };
  }, [polling, refreshStatus]);

  const startPolling = useCallback(
    (nextStatus: VideoUploadStatus = "processing") => {
      versionRef.current += 1;

      checkingRef.current = false;

      setChecking(false);
      setStatus(nextStatus);
      setError("");
    },
    []
  );

  const resetStatus = useCallback(() => {
    versionRef.current += 1;

    checkingRef.current = false;

    setStatus(null);
    setChecking(false);
    setError("");
  }, []);

  return {
    status,
    checking,
    polling,
    error,

    isReady: status === "ready",
    isFailed: status === "failed",
    isProcessing: status === "processing",
    isUploading: status === "uploading",

    refreshStatus,
    startPolling,
    resetStatus,
  };
}

export default useVideoStatus;