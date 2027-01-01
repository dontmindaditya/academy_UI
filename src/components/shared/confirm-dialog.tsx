"use client";

import {
  useState,
  useTransition,
  type ReactElement,
} from "react";

import { unstable_rethrow } from "next/navigation";
import { useRouter } from "next/navigation";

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

import type { ActionResult } from "./action-form";

interface ConfirmDialogProps {
  trigger: ReactElement;
  title: string;
  description: string;
  confirmText?: string;
  cancelText?: string;
  pendingText?: string;
  destructive?: boolean;

  confirmAction: () => Promise<ActionResult | void>;
}

export default function ConfirmDialog({
  trigger,
  title,
  description,
  confirmText = "Confirm",
  cancelText = "Cancel",
  pendingText = "Please wait...",
  destructive = false,
  confirmAction,
}: ConfirmDialogProps) {
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");

  const [pending, startTransition] = useTransition();

  function handleConfirm() {
    if (pending) return;

    setError("");

    startTransition(async () => {
      try {
        const result = await confirmAction();

        if (result && "error" in result) {
          setError(result.error);
          return;
        }

        setOpen(false);

        router.refresh();
      } catch (error) {
        unstable_rethrow(error);

        setError(
          "Unable to complete the request. Please try again."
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
        {trigger}
      </AlertDialogTrigger>

      <AlertDialogContent
        className="max-w-md rounded-xl
        border-border bg-card p-6"
      >
        <AlertDialogHeader>
          <AlertDialogTitle
            className="text-xl font-semibold
            tracking-tight text-foreground"
          >
            {title}
          </AlertDialogTitle>

          <AlertDialogDescription
            className="mt-2 whitespace-pre-line
            text-sm leading-6 text-muted-foreground"
          >
            {description}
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

        <AlertDialogFooter className="mt-3 gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={pending}
            onClick={() => setOpen(false)}
          >
            {cancelText}
          </Button>

          <Button
            type="button"
            disabled={pending}
            onClick={handleConfirm}
            className={
              destructive
                ? "bg-red-600 text-white hover:bg-red-700"
                : "bg-primary text-primary-foreground hover:bg-primary"
            }
          >
            {pending ? pendingText : confirmText}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}