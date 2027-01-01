"use client";

interface PlayerProgressProps {
  currentTime: number;
  duration: number;
  onSeek: (time: number) => void;
}

export function formatVideoTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return "0:00";
  }

  const total = Math.floor(seconds);

  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);

  const remainingSeconds = String(
    total % 60
  ).padStart(2, "0");

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(
      2,
      "0"
    )}:${remainingSeconds}`;
  }

  return `${minutes}:${remainingSeconds}`;
}

export default function PlayerProgress({
  currentTime,
  duration,
  onSeek,
}: PlayerProgressProps) {
  const validDuration =
    Number.isFinite(duration) && duration > 0
      ? duration
      : 0;

  const safeTime = Math.min(
    Math.max(currentTime, 0),
    validDuration
  );

  return (
    <div className="flex h-6 w-full items-center">
      <input
        type="range"
        min={0}
        max={validDuration || 1}
        step={0.1}
        value={safeTime}
        disabled={!validDuration}
        aria-label="Video progress"
        aria-valuetext={`${formatVideoTime(
          safeTime
        )} of ${formatVideoTime(validDuration)}`}
        onChange={(event) =>
          onSeek(Number(event.target.value))
        }
        className="h-1.5 w-full cursor-pointer
        rounded-full accent-[#F4F4F5]
        disabled:cursor-default
        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-white"
      />
    </div>
  );
}