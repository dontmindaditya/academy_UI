interface QuizProgressProps {
  current: number;
  total: number;
  answered: number;
}

export default function QuizProgress({
  current,
  total,
  answered,
}: QuizProgressProps) {
  const completed = Math.min(
    Math.max(answered, 0),
    total
  );

  const percentage =
    total > 0
      ? Math.round((completed / total) * 100)
      : 0;

  return (
    <div className="space-y-3">
      <div
        className="flex flex-wrap items-center
        justify-between gap-3"
      >
        <p className="text-sm font-medium text-foreground">
          Question {current} of {total}
        </p>

        <span className="text-sm tabular-nums text-muted-foreground">
          {completed} answered
        </span>
      </div>

      <progress
        aria-label="Quiz progress"
        value={completed}
        max={total || 1}
        className="block h-1.5 w-full overflow-hidden
        rounded-full border-0 bg-muted
        accent-[#09090B]
        [&::-webkit-progress-bar]:bg-muted
        [&::-webkit-progress-value]:rounded-full
        [&::-webkit-progress-value]:bg-primary
        [&::-moz-progress-bar]:bg-primary"
      />

      <span className="sr-only">
        {percentage}% answered
      </span>
    </div>
  );
}