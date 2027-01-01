"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

import {
  Check,
  CheckCircle2,
  Circle,
  LockKeyhole,
} from "lucide-react";

import { Button } from "@/components/ui/button";

interface LessonCompletionProps {
  completed: boolean;
  hasQuiz: boolean;

  completeAction: (
    done: boolean
  ) => Promise<
    | { ok: string }
    | { error: string }
  >;
}

export default function LessonCompletion({
  completed,
  hasQuiz,
  completeAction,
}: LessonCompletionProps) {
  const router = useRouter();

  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");

  function handleCompletion() {
    if (pending || hasQuiz) return;

    setError("");

    startTransition(async () => {
      try {
        const result = await completeAction(!completed);

        if ("error" in result) {
          setError(result.error);
          return;
        }

        router.refresh();
      } catch {
        setError(
          "Unable to update your progress. Please try again."
        );
      }
    });
  }

  if (hasQuiz && !completed) {
    return (
      <div
        className="flex items-center gap-3 rounded-lg
        bg-muted/50 px-4 py-3"
      >
        <LockKeyhole
          className="size-4 shrink-0 text-muted-foreground"
        />

        <p className="text-sm text-muted-foreground">
          Pass the quiz to complete this lesson.
        </p>
      </div>
    );
  }

  if (hasQuiz && completed) {
    return (
      <div
        className="inline-flex items-center gap-2
        rounded-md bg-muted px-4 py-3
        text-sm font-medium text-foreground"
      >
        <CheckCircle2 className="size-4" />
        Quiz passed · Lesson completed
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <Button
        type="button"
        disabled={pending}
        onClick={handleCompletion}
        aria-pressed={completed}
        title={
          completed
            ? "Mark this lesson as incomplete"
            : "Mark this lesson as complete"
        }
        className={`h-11 rounded-md px-5 shadow-none ${completed
            ? "border border-border bg-muted text-foreground hover:bg-muted"
            : "bg-primary text-primary-foreground hover:bg-primary"
          }`}
      >
        {pending ? (
          <>
            <Circle className="size-4" />
            Updating...
          </>
        ) : completed ? (
          <>
            <CheckCircle2 className="size-4" />
            Completed
          </>
        ) : (
          <>
            <Check className="size-4" />
            Mark as complete
          </>
        )}
      </Button>

      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}