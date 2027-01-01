"use client";

import {
  Maximize,
  Minimize,
} from "lucide-react";

interface FullscreenButtonProps {
  fullscreen: boolean;
  onToggle: () => void;
}

export default function FullscreenButton({
  fullscreen,
  onToggle,
}: FullscreenButtonProps) {
  return (
    <button
      type="button"
      aria-label={
        fullscreen
          ? "Exit fullscreen"
          : "Enter fullscreen"
      }
      title={
        fullscreen
          ? "Exit fullscreen (F)"
          : "Fullscreen (F)"
      }
      aria-pressed={fullscreen}
      onClick={onToggle}
      className="flex size-10 shrink-0
      items-center justify-center rounded-md
      text-white hover:bg-card/15
      focus-visible:outline-2
      focus-visible:outline-white"
    >
      {fullscreen ? (
        <Minimize className="size-5" />
      ) : (
        <Maximize className="size-5" />
      )}
    </button>
  );
}