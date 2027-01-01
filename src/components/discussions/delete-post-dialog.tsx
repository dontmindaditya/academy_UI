"use client";

import { useState, useTransition } from "react";

import { Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export type DeletePostAction = () => Promise<
  | { ok: string }
  | { error: string }
  | void
>;

interface DeletePostDialogProps {
  kind: "question" | "reply";
  deleteAction: DeletePostAction;
}

export default function DeletePostDialog({
  kind,
  deleteAction,
}: DeletePostDialogProps) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");

  const [pending, startTransition] = useTransition();

  function handleDelete() {
    if (pending) return;

    setError("");

    startTransition(async () => {
      try {
        const result = await deleteAction();

        if (result && "error" in result) {
          setError(result.error);
          return;
        }

        setOpen(false);
      } catch {
        setError(
          `Unable to delete this ${kind}. Please try again.`
        );
      }
    });
  }

  return (
    <AlertDialog
      open={open}
      onOpenChange={(value) => {
        if (pending) return;

        setError("");
        setOpen(value);
      }}
    >
      <AlertDialogTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={`Delete ${kind}`}
          className="size-8 text-muted-foreground
          hover:bg-red-50 hover:text-red-700"
        >
          <Trash2 className="size-4" />
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent className="max-w-md rounded-xl">
        <AlertDialogHeader>
          <AlertDialogTitle>
            Delete this {kind}?
          </AlertDialogTitle>

          <AlertDialogDescription>
            This action is permanent. You will lose the
            content of this {kind}.
          </AlertDialogDescription>
        </AlertDialogHeader>

        {error && (
          <p
            role="alert"
            className="text-sm text-red-700"
          >
            {error}
          </p>
        )}

        <AlertDialogFooter>
          <Button
            type="button"
            variant="outline"
            disabled={pending}
            onClick={() => setOpen(false)}
          >
            Cancel
          </Button>

          <Button
            type="button"
            disabled={pending}
            onClick={handleDelete}
            className="bg-red-600 text-white
            hover:bg-red-700"
          >
            {pending ? "Deleting..." : "Delete"}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}