"use client";

import { useActionState, useState } from "react";
import { CircleAlert, Loader2, Trash2, TriangleAlert } from "lucide-react";

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type ActionResult = { ok: string } | { error: string };

type DeleteAction = (
  previous: ActionResult | null,
  formData: FormData
) => Promise<ActionResult | void>;

interface DeleteAccountDialogProps {
  isStudent: boolean;
  deleteAccountAction: DeleteAction;
}

function DeleteForm({
  deleteAccountAction,
  onCancel,
}: {
  deleteAccountAction: DeleteAction;
  onCancel: () => void;
}) {
  const [state, formAction, pending] = useActionState(
    deleteAccountAction,
    null
  );

  return (
    <AlertDialogContent
      onKeyDown={(event) => {
        if (pending && event.key === "Escape") {
          event.preventDefault();
        }
      }}
      className="max-w-md rounded-xl border border-border bg-card"
    >
      <AlertDialogHeader>
        <div className="mb-2 flex size-10 items-center justify-center rounded-full bg-destructive/10">
          <TriangleAlert className="size-5 text-destructive" aria-hidden="true" />
        </div>
        <AlertDialogTitle className="text-lg font-semibold text-foreground">
          Delete your account?
        </AlertDialogTitle>
        <AlertDialogDescription className="break-normal text-sm leading-6 text-muted-foreground">
          This permanently deletes your student account and associated learning
          data according to the academy deletion policy. This action cannot be
          undone.
        </AlertDialogDescription>
      </AlertDialogHeader>

      <form action={formAction} className="mt-2 space-y-4">
        <div className="space-y-2">
          <Label htmlFor="delete-account-password">
            Confirm your password
          </Label>
          <Input
            id="delete-account-password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            required
            disabled={pending}
            className="h-10 bg-background"
          />
        </div>

        {state && "error" in state && (
          <p
            role="alert"
            className="flex items-center gap-2 text-sm text-destructive"
          >
            <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
            <span className="break-normal">{state.error}</span>
          </p>
        )}

        <AlertDialogFooter className="gap-2 pt-2">
          <Button
            type="button"
            variant="outline"
            disabled={pending}
            onClick={onCancel}
          >
            Cancel
          </Button>
          <Button type="submit" variant="destructive" disabled={pending}>
            {pending && (
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            )}
            {pending ? "Deleting..." : "Delete account"}
          </Button>
        </AlertDialogFooter>
      </form>
    </AlertDialogContent>
  );
}

export default function DeleteAccountDialog({
  isStudent,
  deleteAccountAction,
}: DeleteAccountDialogProps) {
  const [open, setOpen] = useState(false);

  if (!isStudent) {
    return null;
  }

  return (
    <Card className="min-w-0 rounded-xl border border-destructive/30 bg-card p-6 shadow-none">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="min-w-0 space-y-1">
          <h2 className="text-[17px] font-semibold tracking-tight text-foreground">
            Delete account
          </h2>
          <p className="break-normal text-[13px] leading-5 text-muted-foreground">
            Permanently delete your student account and associated data,
            according to the existing deletion policy.
          </p>
        </div>

        <AlertDialog open={open} onOpenChange={setOpen}>
          <AlertDialogTrigger asChild>
            <Button
              type="button"
              variant="destructive"
              className="h-9 w-fit shrink-0 px-4"
            >
              <Trash2 className="size-4 shrink-0" aria-hidden="true" />
              <span>Delete account</span>
            </Button>
          </AlertDialogTrigger>

          {open && (
            <DeleteForm
              deleteAccountAction={deleteAccountAction}
              onCancel={() => setOpen(false)}
            />
          )}
        </AlertDialog>
      </div>
    </Card>
  );
}
