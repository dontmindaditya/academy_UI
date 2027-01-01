"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

export function useFullscreen<
  T extends HTMLElement = HTMLDivElement
>() {
  const containerRef = useRef<T>(null);

  const [fullscreen, setFullscreen] = useState(false);

  const [supported, setSupported] = useState(false);

  const [error, setError] = useState("");

  useEffect(() => {
    function handleChange() {
      setFullscreen(
        document.fullscreenElement ===
        containerRef.current
      );
    }

    function handleError() {
      setError("Fullscreen is currently unavailable.");
    }

    setSupported(
      Boolean(
        document.fullscreenEnabled &&
        containerRef.current?.requestFullscreen
      )
    );

    handleChange();

    document.addEventListener(
      "fullscreenchange",
      handleChange
    );

    document.addEventListener(
      "fullscreenerror",
      handleError
    );

    return () => {
      document.removeEventListener(
        "fullscreenchange",
        handleChange
      );

      document.removeEventListener(
        "fullscreenerror",
        handleError
      );
    };
  }, []);

  const enterFullscreen = useCallback(async () => {
    const container = containerRef.current;

    if (!container) return;

    setError("");

    if (!document.fullscreenEnabled) {
      setError(
        "Fullscreen is unavailable in this browser."
      );

      return;
    }

    try {
      if (document.fullscreenElement !== container) {
        await container.requestFullscreen();
      }
    } catch {
      setError("Unable to enter fullscreen.");
    }
  }, []);

  const exitFullscreen = useCallback(async () => {
    setError("");

    try {
      if (
        document.fullscreenElement &&
        document.fullscreenElement === containerRef.current
      ) {
        await document.exitFullscreen();
      }
    } catch {
      setError("Unable to exit fullscreen.");
    }
  }, []);

  const toggleFullscreen = useCallback(async () => {
    if (
      document.fullscreenElement === containerRef.current &&
      document.fullscreenElement
    ) {
      await exitFullscreen();
    } else {
      await enterFullscreen();
    }
  }, [enterFullscreen, exitFullscreen]);

  return {
    containerRef,
    fullscreen,
    supported,
    error,

    enterFullscreen,
    exitFullscreen,
    toggleFullscreen,
  };
}

export default useFullscreen;