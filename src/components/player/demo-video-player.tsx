"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Check,
  Maximize,
  Minimize,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Settings,
  Volume1,
  Volume2,
  VolumeX,
} from "lucide-react";

import PlayerWatermark from "./player-watermark";

interface DemoVideoPlayerProps {
  src: string;
  poster?: string;
  watermark: string;
  title: string;
}

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2] as const;
const HIDE_DELAY_MS = 2500;

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

export default function DemoVideoPlayer({
  src,
  poster,
  watermark,
  title,
}: DemoVideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [bufferedEnd, setBufferedEnd] = useState(0);
  const [speed, setSpeed] = useState<number>(1);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);

  const clearHideTimer = useCallback(() => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  }, []);

  const scheduleHide = useCallback(() => {
    clearHideTimer();
    if (playing && !settingsOpen) {
      hideTimerRef.current = setTimeout(() => {
        setControlsVisible(false);
      }, HIDE_DELAY_MS);
    }
  }, [clearHideTimer, playing, settingsOpen]);

  const revealControls = useCallback(() => {
    setControlsVisible(true);
    scheduleHide();
  }, [scheduleHide]);

  useEffect(() => {
    if (!playing || settingsOpen) {
      clearHideTimer();
      setControlsVisible(true);
    } else {
      scheduleHide();
    }
    return clearHideTimer;
  }, [playing, settingsOpen, clearHideTimer, scheduleHide]);

  useEffect(() => {
    function onFullscreenChange() {
      setIsFullscreen(Boolean(document.fullscreenElement));
    }
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  function togglePlay() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
    revealControls();
  }

  function skipBy(delta: number) {
    const video = videoRef.current;
    if (!video) return;
    const next = Math.max(0, Math.min(video.duration || 0, video.currentTime + delta));
    video.currentTime = next;
    setCurrentTime(next);
    revealControls();
  }

  function toggleMute() {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setMuted(nextMuted);
    if (!nextMuted && video.volume === 0) {
      video.volume = 0.5;
      setVolume(0.5);
    }
    revealControls();
  }

  function handleVolumeChange(next: number) {
    const video = videoRef.current;
    if (!video) return;
    video.volume = next;
    setVolume(next);
    const shouldMute = next === 0;
    video.muted = shouldMute;
    setMuted(shouldMute);
    revealControls();
  }

  function handleSeek(next: number) {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = next;
    setCurrentTime(next);
    revealControls();
  }

  function selectSpeed(nextSpeed: number) {
    const video = videoRef.current;
    if (!video) return;
    video.playbackRate = nextSpeed;
    setSpeed(nextSpeed);
    setSettingsOpen(false);
    revealControls();
  }

  async function toggleFullscreen() {
    const container = containerRef.current;
    if (!container) return;
    if (document.fullscreenElement) {
      await document.exitFullscreen().catch(() => {});
    } else {
      // Fullscreen the wrapper so the moving watermark remains visible.
      await container.requestFullscreen().catch(() => {});
    }
    revealControls();
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (
      event.target instanceof HTMLInputElement ||
      event.target instanceof HTMLTextAreaElement
    ) {
      return;
    }

    switch (event.key.toLowerCase()) {
      case " ":
      case "k":
        event.preventDefault();
        togglePlay();
        break;
      case "arrowleft":
        event.preventDefault();
        skipBy(-10);
        break;
      case "arrowright":
        event.preventDefault();
        skipBy(10);
        break;
      case "m":
        event.preventDefault();
        toggleMute();
        break;
      case "f":
        event.preventDefault();
        toggleFullscreen();
        break;
      default:
        break;
    }
  }

  const playedPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const bufferedPercent = duration > 0 ? Math.min(100, (bufferedEnd / duration) * 100) : 0;
  const showBar = controlsVisible || !playing || settingsOpen;

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseMove={revealControls}
      onMouseEnter={revealControls}
      onMouseLeave={() => {
        if (playing && !settingsOpen) {
          setControlsVisible(false);
        }
      }}
      onContextMenu={(event) => event.preventDefault()}
      className={`video-player group relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-black outline-none focus-visible:ring-2 focus-visible:ring-ring ${
        !showBar && playing ? "cursor-none" : ""
      }`}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        aria-label={title}
        controls={false}
        controlsList="nodownload noremoteplayback"
        disablePictureInPicture
        playsInline
        preload="metadata"
        onClick={() => {
          if (settingsOpen) {
            setSettingsOpen(false);
            return;
          }
          togglePlay();
        }}
        onDoubleClick={toggleFullscreen}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setPlaying(false);
          setControlsVisible(true);
        }}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onProgress={(e) => {
          const buf = e.currentTarget.buffered;
          if (buf.length > 0) {
            setBufferedEnd(buf.end(buf.length - 1));
          }
        }}
        className="size-full cursor-pointer object-contain"
      />

      {/* Moving student email watermark (always visible, including fullscreen) */}
      <PlayerWatermark mark={watermark} />

      {/* Center play button when paused */}
      {!playing && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label="Play video"
          className="absolute left-1/2 top-1/2 z-30 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white backdrop-blur-sm transition-opacity hover:bg-black/80"
        >
          <Play className="ml-0.5 size-7" fill="currentColor" />
        </button>
      )}

      {/* Playback speed menu (YouTube-style popover above gear icon) */}
      {settingsOpen && (
        <div
          role="menu"
          aria-label="Playback speed"
          className="absolute right-3 bottom-16 z-40 w-44 rounded-lg border border-white/15 bg-neutral-900/95 p-1.5 text-white shadow-lg backdrop-blur-sm"
        >
          <p className="px-2.5 py-1.5 text-[11px] font-medium text-white/60">
            Playback speed
          </p>
          {SPEEDS.map((option) => (
            <button
              key={option}
              type="button"
              role="menuitemradio"
              aria-checked={speed === option}
              onClick={() => selectSpeed(option)}
              className="flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-xs hover:bg-white/10"
            >
              <span>{option === 1 ? "Normal (1x)" : `${option}x`}</span>
              {speed === option && <Check className="size-3.5 text-white" />}
            </button>
          ))}
        </div>
      )}

      {/* YouTube-style auto-hiding bottom control bar */}
      <div
        className={`absolute inset-x-0 bottom-0 z-30 bg-black/80 px-3 pt-2 pb-2.5 text-white transition-opacity duration-200 sm:px-4 ${
          showBar
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        {/* Full-width seek bar above buttons */}
        <div className="group/seek relative mb-2 flex h-3.5 w-full cursor-pointer items-center">
          <div className="relative h-1 w-full overflow-hidden rounded-full bg-white/25 transition-all group-hover/seek:h-1.5">
            <div
              className="absolute inset-y-0 left-0 bg-white/40"
              style={{ width: `${bufferedPercent}%` }}
            />
            <div
              className="absolute inset-y-0 left-0 bg-white"
              style={{ width: `${playedPercent}%` }}
            />
          </div>
          <div
            className="pointer-events-none absolute size-3 -translate-x-1/2 rounded-full bg-white opacity-0 transition-opacity group-hover/seek:opacity-100"
            style={{ left: `${playedPercent}%` }}
          />
          <input
            type="range"
            min={0}
            max={duration || 100}
            step={0.1}
            value={currentTime}
            onChange={(e) => handleSeek(Number(e.target.value))}
            aria-label="Seek video"
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
        </div>

        {/* Button row */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 sm:gap-1.5">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? "Pause (k)" : "Play (k)"}
              className="inline-flex size-8 items-center justify-center rounded-md hover:bg-white/15"
            >
              {playing ? (
                <Pause className="size-4" fill="currentColor" />
              ) : (
                <Play className="size-4" fill="currentColor" />
              )}
            </button>

            <button
              type="button"
              onClick={() => skipBy(-10)}
              aria-label="Rewind 10 seconds"
              className="inline-flex size-8 items-center justify-center rounded-md hover:bg-white/15"
            >
              <RotateCcw className="size-4" />
            </button>

            <button
              type="button"
              onClick={() => skipBy(10)}
              aria-label="Forward 10 seconds"
              className="inline-flex size-8 items-center justify-center rounded-md hover:bg-white/15"
            >
              <RotateCw className="size-4" />
            </button>

            <div className="group/vol flex items-center">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? "Unmute (m)" : "Mute (m)"}
                className="inline-flex size-8 items-center justify-center rounded-md hover:bg-white/15"
              >
                {muted || volume === 0 ? (
                  <VolumeX className="size-4" />
                ) : volume < 0.5 ? (
                  <Volume1 className="size-4" />
                ) : (
                  <Volume2 className="size-4" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={muted ? 0 : volume}
                onChange={(e) => handleVolumeChange(Number(e.target.value))}
                aria-label="Volume"
                className="ml-1 hidden h-1 w-16 cursor-pointer appearance-none rounded-full bg-white/30 accent-white sm:block"
              />
            </div>

            <span className="ml-1.5 shrink-0 font-mono text-[11px] text-white/85 tabular-nums">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setSettingsOpen((open) => !open)}
              aria-label="Playback settings"
              aria-expanded={settingsOpen}
              className="inline-flex h-8 items-center gap-1 rounded-md px-2 text-xs hover:bg-white/15"
            >
              <Settings className="size-4" />
              <span className="hidden font-mono text-[11px] sm:inline">
                {speed}x
              </span>
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? "Exit fullscreen (f)" : "Enter fullscreen (f)"}
              className="inline-flex size-8 items-center justify-center rounded-md hover:bg-white/15"
            >
              {isFullscreen ? (
                <Minimize className="size-4" />
              ) : (
                <Maximize className="size-4" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
