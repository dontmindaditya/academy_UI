"use client";

import { useId } from "react";

interface PlaybackSpeedProps {
  speed: number;
  onSpeedChange: (speed: number) => void;
}

const speeds = [
  0.5,
  0.75,
  1,
  1.25,
  1.5,
  1.75,
  2,
];

export default function PlaybackSpeed({
  speed,
  onSpeedChange,
}: PlaybackSpeedProps) {
  const id = useId();

  return (
    <div className="flex shrink-0 items-center">
      <label htmlFor={id} className="sr-only">
        Playback speed
      </label>

      <select
        id={id}
        value={speed}
        onChange={(event) =>
          onSpeedChange(Number(event.target.value))
        }
        title="Playback speed"
        className="h-9 cursor-pointer appearance-none
        rounded-md border-0 bg-transparent px-2
        text-sm font-medium text-white
        hover:bg-card/15
        focus-visible:outline-2
        focus-visible:outline-white"
      >
        {speeds.map((value) => (
          <option
            key={value}
            value={value}
            className="bg-slate-900 text-white"
          >
            {value}x
          </option>
        ))}
      </select>
    </div>
  );
}