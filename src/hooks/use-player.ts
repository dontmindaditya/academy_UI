"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";

import { useFullscreen } from "./use-fullscreen";

interface PlayerState {
  playing: boolean;
  loading: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  muted: boolean;
  speed: number;
  ended: boolean;
}

const INITIAL_STATE: PlayerState = {
  playing: false,
  loading: true,
  currentTime: 0,
  duration: 0,
  volume: 1,
  muted: false,
  speed: 1,
  ended: false,
};

export function usePlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);

  const previousVolume = useRef(1);

  const [state, setState] =
    useState<PlayerState>(INITIAL_STATE);

  const [error, setError] = useState("");

  const {
    containerRef,
    fullscreen,
    supported: fullscreenSupported,
    error: fullscreenError,
    toggleFullscreen,
  } = useFullscreen<HTMLDivElement>();

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    function updateState(
      changes: Partial<PlayerState>
    ) {
      setState((previous) => ({
        ...previous,
        ...changes,
      }));
    }

    function handlePlaying() {
      updateState({
        playing: true,
        loading: false,
        ended: false,
      });
    }

    function handlePause() {
      updateState({
        playing: false,
        loading: false,
      });
    }

    function handleWaiting() {
      updateState({
        loading: true,
      });
    }

    function handleCanPlay() {
      updateState({
        loading: false,
      });
    }

    function handleEnded() {
      updateState({
        ended: true,
        playing: false,
        loading: false,
      });
    }

    function handleTimeUpdate() {
      const element = videoRef.current;

      if (!element) return;

      updateState({
        currentTime: element.currentTime,
      });
    }

    function handleDurationChange() {
      const element = videoRef.current;

      if (!element) return;

      updateState({
        duration: Number.isFinite(element.duration)
          ? element.duration
          : 0,
      });
    }

    function handleVolumeChange() {
      const element = videoRef.current;

      if (!element) return;

      updateState({
        volume: element.volume,
        muted: element.muted,
      });
    }

    function handleRateChange() {
      const element = videoRef.current;

      if (!element) return;

      updateState({
        speed: element.playbackRate,
      });
    }

    function handleError() {
      updateState({
        playing: false,
        loading: false,
      });

      setError("The video could not be played.");
    }

    video.addEventListener("playing", handlePlaying);
    video.addEventListener("pause", handlePause);
    video.addEventListener("waiting", handleWaiting);
    video.addEventListener("canplay", handleCanPlay);
    video.addEventListener("ended", handleEnded);

    video.addEventListener(
      "timeupdate",
      handleTimeUpdate
    );

    video.addEventListener(
      "durationchange",
      handleDurationChange
    );

    video.addEventListener(
      "volumechange",
      handleVolumeChange
    );

    video.addEventListener(
      "ratechange",
      handleRateChange
    );

    video.addEventListener("error", handleError);

    return () => {
      video.removeEventListener(
        "playing",
        handlePlaying
      );

      video.removeEventListener(
        "pause",
        handlePause
      );

      video.removeEventListener(
        "waiting",
        handleWaiting
      );

      video.removeEventListener(
        "canplay",
        handleCanPlay
      );

      video.removeEventListener(
        "ended",
        handleEnded
      );

      video.removeEventListener(
        "timeupdate",
        handleTimeUpdate
      );

      video.removeEventListener(
        "durationchange",
        handleDurationChange
      );

      video.removeEventListener(
        "volumechange",
        handleVolumeChange
      );

      video.removeEventListener(
        "ratechange",
        handleRateChange
      );

      video.removeEventListener(
        "error",
        handleError
      );
    };
  }, []);

  const play = useCallback(async () => {
    const video = videoRef.current;

    if (!video) return;

    setError("");

    try {
      await video.play();
    } catch {
      setError("Press play to start the video.");
    }
  }, []);

  const pause = useCallback(() => {
    videoRef.current?.pause();
  }, []);

  const togglePlay = useCallback(async () => {
    const video = videoRef.current;

    if (!video) return;

    if (video.paused) {
      await play();
    } else {
      pause();
    }
  }, [play, pause]);

  const seek = useCallback((time: number) => {
    const video = videoRef.current;

    if (
      !video ||
      !Number.isFinite(video.duration) ||
      !Number.isFinite(time)
    ) {
      return;
    }

    video.currentTime = Math.max(
      0,
      Math.min(time, video.duration)
    );
  }, []);

  const skipForward = useCallback(
    (seconds = 10) => {
      const video = videoRef.current;

      if (video) {
        seek(video.currentTime + seconds);
      }
    },
    [seek]
  );

  const skipBackward = useCallback(
    (seconds = 10) => {
      const video = videoRef.current;

      if (video) {
        seek(video.currentTime - seconds);
      }
    },
    [seek]
  );

  const changeVolume = useCallback(
    (volume: number) => {
      const video = videoRef.current;

      if (!video || !Number.isFinite(volume)) {
        return;
      }

      const value = Math.max(
        0,
        Math.min(1, volume)
      );

      video.volume = value;
      video.muted = value === 0;

      if (value > 0) {
        previousVolume.current = value;
      }
    },
    []
  );

  const toggleMute = useCallback(() => {
    const video = videoRef.current;

    if (!video) return;

    if (video.muted || video.volume === 0) {
      video.muted = false;

      if (video.volume === 0) {
        video.volume = previousVolume.current || 1;
      }

      return;
    }

    previousVolume.current = video.volume;
    video.muted = true;
  }, []);

  const changeSpeed = useCallback(
    (speed: number) => {
      const video = videoRef.current;

      if (!video) return;

      const supportedSpeeds = [
        0.5,
        0.75,
        1,
        1.25,
        1.5,
        1.75,
        2,
      ];

      if (supportedSpeeds.includes(speed)) {
        video.playbackRate = speed;
      }
    },
    []
  );

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (
        event.target !== event.currentTarget ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey
      ) {
        return;
      }

      switch (event.key.toLowerCase()) {
        case " ":
        case "k":
          event.preventDefault();
          void togglePlay();
          break;

        case "arrowright":
          event.preventDefault();
          skipForward();
          break;

        case "arrowleft":
          event.preventDefault();
          skipBackward();
          break;

        case "arrowup":
          event.preventDefault();
          changeVolume(state.volume + 0.05);
          break;

        case "arrowdown":
          event.preventDefault();
          changeVolume(state.volume - 0.05);
          break;

        case "m":
          event.preventDefault();
          toggleMute();
          break;

        case "f":
          event.preventDefault();
          void toggleFullscreen();
          break;
      }
    },
    [
      togglePlay,
      skipForward,
      skipBackward,
      changeVolume,
      state.volume,
      toggleMute,
      toggleFullscreen,
    ]
  );

  return {
    videoRef,
    containerRef,

    ...state,

    fullscreen,
    fullscreenSupported,

    error: error || fullscreenError,

    play,
    pause,
    togglePlay,

    seek,
    skipForward,
    skipBackward,

    changeVolume,
    toggleMute,
    changeSpeed,

    toggleFullscreen,
    handleKeyDown,
  };
}

export default usePlayer;