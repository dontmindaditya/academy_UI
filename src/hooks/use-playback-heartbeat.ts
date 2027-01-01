"use client";

import { useEffect, useRef } from "react";

import { PLAYBACK_LIMITS } from "@/constants/upload-limits";

interface UsePlaybackHeartbeatOptions {
  lessonId: string;
  playing: boolean;
  enabled?: boolean;

  beatAction: (
    lessonId: string,
    visible: boolean
  ) => Promise<boolean>;

  onStop: (message: string) => void;
}

export function usePlaybackHeartbeat({
  lessonId,
  playing,
  enabled = true,
  beatAction,
  onStop,
}: UsePlaybackHeartbeatOptions) {
  const beatRef = useRef(beatAction);
  const stopRef = useRef(onStop);

  useEffect(() => {
    beatRef.current = beatAction;
    stopRef.current = onStop;
  }, [beatAction, onStop]);

  useEffect(() => {
    if (!enabled || !playing || !lessonId) {
      return;
    }

    let disposed = false;
    let sending = false;
    let stopped = false;

    let interval: number | undefined;

    function stop(message: string) {
      if (disposed || stopped) return;

      stopped = true;

      window.clearInterval(interval);

      stopRef.current(message);
    }

    async function sendHeartbeat() {
      if (disposed || sending || stopped) return;

      sending = true;

      try {
        const visible =
          document.visibilityState === "visible";

        const valid = await beatRef.current(
          lessonId,
          visible
        );

        if (disposed) return;

        if (valid === false) {
          stop(
            "Your playback session has ended. Please start the video again."
          );
        }
      } catch {
        if (!disposed) {
          stop(
            "Connection lost. Please restart the video."
          );
        }
      } finally {
        sending = false;
      }
    }

    function handleVisibilityChange() {
      void sendHeartbeat();
    }

    interval = window.setInterval(
      sendHeartbeat,
      PLAYBACK_LIMITS.HEARTBEAT_INTERVAL_MS
    );

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    return () => {
      disposed = true;

      window.clearInterval(interval);

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
    };
  }, [lessonId, playing, enabled]);
}

export default usePlaybackHeartbeat;