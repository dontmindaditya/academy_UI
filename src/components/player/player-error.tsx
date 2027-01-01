"use client";

import {
  CircleAlert,
  RotateCcw,
} from "lucide-react";

interface PlayerErrorProps {
  message: string;
  onRetry?: () => void;
  pending?: boolean;
}

export default function PlayerError({
  message,
  onRetry,
  pending = false,
}: PlayerErrorProps) {
  return (
    <div
      role="alert"
      className="flex aspect-video w-full
      flex-col items-center justify-center
      bg-slate-950 px-6 text-center"
    >
      <CircleAlert
        aria-hidden="true"
        className="mb-4 size-8 text-muted-foreground"
      />

      <h3 className="text-base font-semibold text-white">
        Unable to play video
      </h3>

      <p
        className="mt-2 max-w-md text-sm
        leading-6 text-slate-300"
      >
        {message}
      </p>

      {onRetry && (
        <button
          type="button"
          disabled={pending}
          onClick={onRetry}
          className="mt-5 inline-flex items-center
          gap-2 rounded-md bg-card px-4 py-2.5
          text-sm font-medium text-foreground
          hover:bg-muted disabled:opacity-60"
        >
          <RotateCcw className="size-4" />

          {pending ? "Retrying..." : "Try again"}
        </button>
      )}
    </div>
  );
}