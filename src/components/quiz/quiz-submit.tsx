"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface QuizSubmitProps {
  answered: number;
  total: number;
  pending: boolean;
  onSubmit: () => void;
}

export default function QuizSubmit({
  answered,
  total,
  pending,
  onSubmit,
}: QuizSubmitProps) {
  const [open, setOpen] = useState(false);

  const remaining = Math.max(0, total - answered);

  function handleConfirm() {
    if (pending) return;

    setOpen(false);
    onSubmit();
  }

  return (
    <>
      <Button
        type="button"
        disabled={pending || answered === 0}
        onClick={() => setOpen(true)}
        className="h-11 rounded-md bg-primary text-primary-foreground shadow-none
        hover:bg-primary"
      >
        {pending ? "Submitting..." : "Submit quiz"}
      </Button>

      <AlertDialog
        open={open}
        onOpenChange={setOpen}
      >
        <AlertDialogContent
          className="max-w-md rounded-xl
          bg-card p-6"
        >
          <AlertDialogHeader>
            <AlertDialogTitle
              className="text-xl font-semibold
              tracking-tight text-foreground"
            >
              Submit your quiz?
            </AlertDialogTitle>

            <AlertDialogDescription
              className="text-sm leading-6 text-muted-foreground"
            >
              You've answered {answered} of {total} questions.
              Your answers will be submitted for grading.
            </AlertDialogDescription>
          </AlertDialogHeader>

          {remaining > 0 && (
            <p
              className="rounded-lg bg-amber-50
              p-4 text-sm leading-6 text-amber-800"
            >
              {remaining}{" "}
              {remaining === 1
                ? "question remains"
                : "questions remain"}{" "}
              unanswered.
            </p>
          )}

          <AlertDialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={pending}
            >
              Review answers
            </Button>

            <Button
              type="button"
              disabled={pending}
              onClick={handleConfirm}
              className="bg-primary text-primary-foreground
              hover:bg-primary"
            >
              Confirm submission
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}