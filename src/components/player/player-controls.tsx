"use client";

import {
  Play,
  Pause,
  RotateCcw,
  RotateCw,
} from "lucide-react";

import PlayerProgress, {
  formatVideoTime,
} from "./player-progress";

import VolumeControl from "./volume-control";
import PlaybackSpeed from "./playback-speed";
import FullscreenButton from "./fullscreen-button";

interface PlayerControlsProps {
  playing: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  muted: boolean;
  speed: number;
  fullscreen: boolean;

  onTogglePlay: () => void;
  onSeek: (time: number) => void;
  onVolumeChange: (volume: number) => void;
  onToggleMute: () => void;
  onSpeedChange: (speed: number) => void;
  onToggleFullscreen: () => void;
}

export default function PlayerControls({
  playing,
  currentTime,
  duration,
  volume,
  muted,
  speed,
  fullscreen,
  onTogglePlay,
  onSeek,
  onVolumeChange,
  onToggleMute,
  onSpeedChange,
  onToggleFullscreen,
}: PlayerControlsProps) {
  return (
    <div
      className="absolute inset-x-0 bottom-0 z-30
      bg-linear-to-t from-black/90 via-black/65
      to-transparent px-3 pb-2 pt-8 sm:px-5"
    >
      <PlayerProgress
        currentTime={currentTime}
        duration={duration}
        onSeek={onSeek}
      />

      <div className="flex items-center justify-between gap-1">
        <div className="flex min-w-0 items-center">
          <button
            type="button"
            aria-label={playing ? "Pause" : "Play"}
            title={playing ? "Pause (K)" : "Play (K)"}
            onClick={onTogglePlay}
            className="flex size-10 shrink-0
            items-center justify-center rounded-md
            text-white hover:bg-white/15"
          >
            {playing ? (
              <Pause className="size-5 fill-white" />
            ) : (
              <Play className="size-5 fill-white" />
            )}
          </button>

          <button
            type="button"
            aria-label="Rewind 10 seconds"
            title="Rewind 10 seconds"
            onClick={() =>
              onSeek(Math.max(0, currentTime - 10))
            }
            className="hidden size-10 items-center
            justify-center rounded-md text-white
            hover:bg-white/15 md:flex"
          >
            <RotateCcw className="size-5" />
          </button>

          <button
            type="button"
            aria-label="Forward 10 seconds"
            title="Forward 10 seconds"
            onClick={() =>
              onSeek(Math.min(duration, currentTime + 10))
            }
            className="hidden size-10 items-center
            justify-center rounded-md text-white
            hover:bg-white/15 md:flex"
          >
            <RotateCw className="size-5" />
          </button>

          <VolumeControl
            volume={volume}
            muted={muted}
            onVolumeChange={onVolumeChange}
            onToggleMute={onToggleMute}
          />

          <div
            className="ml-1 flex shrink-0 items-center
            gap-1 text-[11px] tabular-nums
            text-white sm:ml-4 sm:text-xs"
          >
            <span>{formatVideoTime(currentTime)}</span>

            <span className="text-white/60">/</span>

            <span className="text-white/80">
              {formatVideoTime(duration)}
            </span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <PlaybackSpeed
            speed={speed}
            onSpeedChange={onSpeedChange}
          />

          <FullscreenButton
            fullscreen={fullscreen}
            onToggle={onToggleFullscreen}
          />
        </div>
      </div>
    </div>
  );
}