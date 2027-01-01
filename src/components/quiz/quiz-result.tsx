"use client";

import {
  CheckCircle2,
  RotateCcw,
  ArrowRight,
  CircleAlert,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export interface QuizScore {
  score: number;
  total: number;
  passed: boolean;
}

interface QuizResultProps {
  result: QuizScore;
  passPercent: number;
  canReview: boolean;
  onRetry: () => void;
  onReview: () => void;
}

export default function QuizResult({
  result,
  passPercent,
  canReview,
  onRetry,
  onReview,
}: QuizResultProps) {
  const percentage =
    result.total > 0
      ? Math.round(
        (result.score / result.total) * 100
      )
      : 0;

  const incorrect = Math.max(
    0,
    result.total - result.score
  );

  return (
    <section
      aria-labelledby="quiz-result-heading"
      className="rounded-xl border border-border
      bg-card p-6 md:p-8"
    >
      <div className="flex items-start gap-4">
        <div
          className={`flex size-12 shrink-0
          items-center justify-center rounded-lg ${result.passed
              ? "bg-muted"
              : "bg-amber-50"
            }`}
        >
          {result.passed ? (
            <CheckCircle2 className="size-6 text-foreground" />
          ) : (
            <CircleAlert className="size-6 text-amber-700" />
          )}
        </div>

        <div>
          <h2
            id="quiz-result-heading"
            className="text-2xl font-semibold
            tracking-tight text-foreground"
          >
            {result.passed
              ? "Quiz completed"
              : "Quiz submitted"}
          </h2>

          <p
            role="status"
            className="mt-2 text-sm leading-6 text-muted-foreground"
          >
            {result.passed
              ? "You passed this quiz and completed the lesson."
              : `You need ${passPercent}% to pass. Review the lesson and try again.`}
          </p>
        </div>
      </div>

      <div
        className="mt-8 grid grid-cols-2
        gap-6 rounded-lg bg-muted/50
        p-5 sm:grid-cols-4"
      >
        <div>
          <p className="text-xs text-muted-foreground">
            Your score
          </p>

          <p
            className={`mt-2 text-3xl font-semibold
            tracking-tight ${result.passed
                ? "text-foreground"
                : "text-foreground"
              }`}
          >
            {percentage}%
          </p>
        </div>

        <div>
          <p className="text-xs text-muted-foreground">
            Correct
          </p>

          <p
            className="mt-2 text-3xl font-semibold
            tracking-tight text-foreground"
          >
            {result.score}
          </p>
        </div>

        <div>
          <p className="text-xs text-muted-foreground">
            Incorrect
          </p>

          <p
            className="mt-2 text-3xl font-semibold
            tracking-tight text-foreground"
          >
            {incorrect}
          </p>
        </div>

        <div>
          <p className="text-xs text-muted-foreground">
            Pass mark
          </p>

          <p
            className="mt-2 text-3xl font-semibold
            tracking-tight text-foreground"
          >
            {passPercent}%
          </p>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        {!result.passed && (
          <Button
            type="button"
            onClick={onRetry}
            className="h-11 bg-primary text-primary-foreground shadow-none
            hover:bg-primary"
          >
            <RotateCcw className="size-4" />
            Try again
          </Button>
        )}

        {result.passed && canReview && (
          <Button
            type="button"
            onClick={onReview}
            className="h-11 bg-primary text-primary-foreground shadow-none
            hover:bg-primary"
          >
            Review answers
            <ArrowRight className="size-4" />
          </Button>
        )}
      </div>
    </section>
  );
}