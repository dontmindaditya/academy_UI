"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
} from "@/components/ui/alert-dialog";

export type AcademyStatusValue =
  | "active"
  | "suspended";

export type AcademyStatusAction = (
  status: AcademyStatusValue
) => Promise<
  | { ok: string }
  | { error: string }
  | void
>;

interface AcademyStatusProps {
  status: AcademyStatusValue;
  academyName: string;
  statusAction?: AcademyStatusAction;
  editable?: boolean;
}

export default function AcademyStatus({
  status,
  academyName,
  statusAction,
  editable = false,
}: AcademyStatusProps) {
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");

  const [pending, startTransition] = useTransition();

  const active = status === "active";

  const nextStatus: AcademyStatusValue = active
    ? "suspended"
    : "active";

  function handleStatusChange() {
    if (!statusAction || pending) return;

    setError("");

    startTransition(async () => {
      try {
        const result = await statusAction(nextStatus);

        if (result && "error" in result) {
          setError(result.error);
          return;
        }

        setOpen(false);

        router.refresh();
      } catch {
        setError(
          "Unable to update the academy status."
        );
      }
    });
  }

  return (
    <div className="flex flex-wrap items-center gap-4">
      <span
        className={`inline-flex items-center gap-2
        rounded-md px-2.5 py-1 text-xs font-medium ${active
            ? "bg-muted text-foreground"
            : "bg-red-50 text-red-700"
          }`}
      >
        <span
          aria-hidden="true"
          className={`size-1.5 rounded-full ${active ? "bg-primary" : "bg-red-600"
            }`}
        />

        {active ? "Active" : "Suspended"}
      </span>

      {editable && statusAction && (
        <>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setError("");
              setOpen(true);
            }}
            className={
              active
                ? "border-red-200 text-red-700 hover:bg-red-50"
                : "border-border text-foreground hover:bg-muted"
            }
          >
            {active
              ? "Suspend academy"
              : "Reactivate academy"}
          </Button>

          <AlertDialog
            open={open}
            onOpenChange={(value) => {
              if (!pending) setOpen(value);
            }}
          >
            <AlertDialogContent className="max-w-md">
              <AlertDialogHeader>
                <AlertDialogTitle>
                  {active
                    ? "Suspend academy?"
                    : "Reactivate academy?"}
                </AlertDialogTitle>

                <AlertDialogDescription>
                  {active
                    ? `Students will lose access to ${academyName} while the academy is suspended.`
                    : `Restore access to ${academyName} for eligible members.`}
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
                  onClick={handleStatusChange}
                  className={
                    active
                      ? "bg-red-600 text-white hover:bg-red-700"
                      : "bg-primary text-primary-foreground hover:bg-primary"
                  }
                >
                  {pending
                    ? "Updating..."
                    : active
                      ? "Confirm suspension"
                      : "Confirm reactivation"}
                </Button>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </>
      )}
    </div>
  );
}