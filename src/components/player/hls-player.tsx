"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";

import Hls from "hls.js";

import {
  Play,
  LoaderCircle,
} from "lucide-react";

import PlayerControls from "./player-controls";
import PlayerWatermark from "./player-watermark";

interface HlsPlayerProps {
  stream: string;
  mark: string;
  title: string;
  onError: (message: string) => void;
  onPlayingChange: (playing: boolean) => void;
}

export default function HlsPlayer({
  stream,
  mark,
  title,
  onError,
  onPlayingChange,
}: HlsPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const videoRef = useRef<HTMLVideoElement>(null);

  const previousVolume = useRef(1);

  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(true);

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);

  const [speed, setSpeed] = useState(1);
  const [fullscreen, setFullscreen] = useState(false);

  const [notice, setNotice] = useState("");

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    let hls: Hls | null = null;
    let disposed = false;

    function handleError() {
      if (disposed) return;

      onError(
        "The video could not be loaded. Please try again."
      );
    }

    try {
      const streamUrl = new URL(
        stream,
        window.location.origin
      );

      if (
        streamUrl.origin !== window.location.origin ||
        !streamUrl.pathname.startsWith("/video/")
      ) {
        onError("Invalid video source.");
        return;
      }

      if (Hls.isSupported()) {
        hls = new Hls({
          enableWorker: false,
          lowLatencyMode: false,
          maxBufferLength: 30,
          backBufferLength: 30,
        });

        hls.on(Hls.Events.ERROR, (_, data) => {
          if (disposed || !data.fatal) return;

          if (data.response?.code === 429) {
            onError(
              "Playback limit reached. Please wait a few minutes."
            );

            return;
          }

          if (data.response?.code === 404) {
            onError(
              "Your playback session has ended. Start the video again."
            );

            return;
          }

          handleError();
        });

        hls.attachMedia(video);
        hls.loadSource(streamUrl.href);
      } else if (
        video.canPlayType(
          "application/vnd.apple.mpegurl"
        )
      ) {
        video.src = streamUrl.href;
      } else {
        onError(
          "Your browser does not support this video format."
        );

        return;
      }
    } catch {
      handleError();
    }

    video.addEventListener("error", handleError);

    return () => {
      disposed = true;

      video.removeEventListener("error", handleError);

      video.pause();

      hls?.destroy();

      video.removeAttribute("src");
      video.load();
    };
  }, [stream, onError]);

  useEffect(() => {
    function handleFullscreenChange() {
      setFullscreen(
        document.fullscreenElement === containerRef.current
      );
    }

    document.addEventListener(
      "fullscreenchange",
      handleFullscreenChange
    );

    return () => {
      document.removeEventListener(
        "fullscreenchange",
        handleFullscreenChange
      );
    };
  }, []);

  const togglePlay = useCallback(async () => {
    const video = videoRef.current;

    if (!video) return;

    setNotice("");

    if (!video.paused) {
      video.pause();
      return;
    }

    try {
      await video.play();
    } catch {
      setNotice("Press play to start the video.");
    }
  }, []);

  function seek(time: number) {
    const video = videoRef.current;

    if (!video || !Number.isFinite(video.duration)) {
      return;
    }

    video.currentTime = Math.max(
      0,
      Math.min(time, video.duration)
    );
  }

  function changeVolume(value: number) {
    const video = videoRef.current;

    if (!video) return;

    const nextVolume = Math.max(
      0,
      Math.min(1, value)
    );

    video.volume = nextVolume;
    video.muted = nextVolume === 0;

    if (nextVolume > 0) {
      previousVolume.current = nextVolume;
    }
  }

  function toggleMute() {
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
  }

  function changeSpeed(value: number) {
    const video = videoRef.current;

    if (!video) return;

    video.playbackRate = value;
    setSpeed(value);
  }

  async function toggleFullscreen() {
    const container = containerRef.current;

    if (!container) return;

    try {
      setNotice("");

      if (document.fullscreenElement === container) {
        await document.exitFullscreen();
      } else {
        // Fullscreen the wrapper so the watermark stays visible.
        await container.requestFullscreen();
      }
    } catch {
      setNotice(
        "Fullscreen is unavailable in this browser."
      );
    }
  }

  function handleKeyboard(
    event: KeyboardEvent<HTMLDivElement>
  ) {
    if (
      event.target !== event.currentTarget ||
      event.ctrlKey ||
      event.altKey ||
      event.metaKey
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
        seek(currentTime + 10);
        break;

      case "arrowleft":
        event.preventDefault();
        seek(currentTime - 10);
        break;

      case "arrowup":
        event.preventDefault();
        changeVolume(volume + 0.05);
        break;

      case "arrowdown":
        event.preventDefault();
        changeVolume(volume - 0.05);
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
  }

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      role="region"
      aria-label={`Video player: ${title}`}
      onKeyDown={handleKeyboard}
      className="relative flex aspect-video
      w-full items-center justify-center
      overflow-hidden bg-black outline-none
      focus-visible:ring-2
      focus-visible:ring-inset
      focus-visible:ring-ring
      fullscreen:h-dvh fullscreen:w-screen"
    >
      <video
        ref={videoRef}
        aria-label={title}
        playsInline
        controls={false}
        disablePictureInPicture
        disableRemotePlayback
        controlsList="nodownload noremoteplayback"
        preload="metadata"
        className="absolute inset-0 size-full
        object-contain"
        onLoadedMetadata={(event) => {
          const value = event.currentTarget.duration;

          setDuration(
            Number.isFinite(value) ? value : 0
          );

          setLoading(false);
        }}
        onDurationChange={(event) => {
          const value = event.currentTarget.duration;

          setDuration(
            Number.isFinite(value) ? value : 0
          );
        }}
        onTimeUpdate={(event) =>
          setCurrentTime(
            event.currentTarget.currentTime
          )
        }
        onVolumeChange={(event) => {
          setVolume(event.currentTarget.volume);
          setMuted(event.currentTarget.muted);
        }}
        onPlaying={() => {
          setPlaying(true);
          setLoading(false);
          onPlayingChange(true);
        }}
        onPause={() => {
          setPlaying(false);
          setLoading(false);
          onPlayingChange(false);
        }}
        onEnded={() => {
          setPlaying(false);
          onPlayingChange(false);
        }}
        onWaiting={() => setLoading(true)}
        onCanPlay={() => setLoading(false)}
      />

      <button
        type="button"
        aria-label={playing ? "Pause video" : "Play video"}
        onClick={() => void togglePlay()}
        className="absolute inset-0 z-10
        flex items-center justify-center
        bg-transparent"
      >
        {!playing && !loading && (
          <span
            className="flex size-14 items-center
            justify-center rounded-full
            border border-white/30 bg-black/45
            backdrop-blur-md sm:size-16"
          >
            <Play className="ml-1 size-6 fill-white text-white" />
          </span>
        )}
      </button>

      <PlayerWatermark mark={mark} />

      {loading && (
        <div
          role="status"
          className="pointer-events-none absolute
          z-20 flex items-center justify-center"
        >
          <LoaderCircle
            className="size-8 animate-spin text-white"
          />

          <span className="sr-only">
            Loading video
          </span>
        </div>
      )}

      {notice && (
        <p
          role="status"
          className="absolute top-4 z-30
          max-w-[85%] rounded-md bg-black/75
          px-4 py-2 text-center text-xs text-white"
        >
          {notice}
        </p>
      )}

      <PlayerControls
        playing={playing}
        currentTime={currentTime}
        duration={duration}
        volume={volume}
        muted={muted}
        speed={speed}
        fullscreen={fullscreen}
        onTogglePlay={() => void togglePlay()}
        onSeek={seek}
        onVolumeChange={changeVolume}
        onToggleMute={toggleMute}
        onSpeedChange={changeSpeed}
        onToggleFullscreen={() =>
          void toggleFullscreen()
        }
      />
    </div>
  );
}