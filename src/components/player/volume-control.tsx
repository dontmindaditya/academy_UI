"use client";

import {
  Volume1,
  Volume2,
  VolumeX,
} from "lucide-react";

interface VolumeControlProps {
  volume: number;
  muted: boolean;
  onVolumeChange: (volume: number) => void;
  onToggleMute: () => void;
}

export default function VolumeControl({
  volume,
  muted,
  onVolumeChange,
  onToggleMute,
}: VolumeControlProps) {
  const silent = muted || volume === 0;

  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        onClick={onToggleMute}
        aria-label={silent ? "Unmute" : "Mute"}
        aria-pressed={silent}
        title={silent ? "Unmute (M)" : "Mute (M)"}
        className="flex size-10 shrink-0 items-center
        justify-center rounded-md text-white
        hover:bg-card/15 focus-visible:outline-2
        focus-visible:outline-white"
      >
        {silent ? (
          <VolumeX className="size-5" />
        ) : volume < 0.5 ? (
          <Volume1 className="size-5" />
        ) : (
          <Volume2 className="size-5" />
        )}
      </button>

      <input
        type="range"
        min={0}
        max={1}
        step={0.05}
        value={muted ? 0 : volume}
        aria-label="Volume"
        aria-valuetext={`${Math.round(
          (muted ? 0 : volume) * 100
        )}%`}
        onChange={(event) =>
          onVolumeChange(Number(event.target.value))
        }
        className="hidden h-1 w-20 cursor-pointer
        accent-[#F4F4F5] sm:block"
      />
    </div>
  );
}