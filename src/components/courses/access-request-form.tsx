"use client";

import { useActionState, useState } from "react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export type ActionResult =
  | { ok: string }
  | { error: string };

export interface AccessRequestFormProps {
  askAction: (
    previous: ActionResult | null,
    formData: FormData
  ) => Promise<ActionResult>;
}

export default function AccessRequestForm({
  askAction,
}: AccessRequestFormProps) {
  const [note, setNote] = useState("");

  const [state, formAction, pending] = useActionState(
    askAction,
    null
  );

  if (state && "ok" in state) {
    return (
      <div
        role="status"
        className="rounded-lg bg-muted p-4"
      >
        <p className="text-sm font-medium text-foreground">
          {state.ok}
        </p>

        <p className="mt-1 text-sm text-muted-foreground">
          Your request has been submitted for review.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-3">
          <Label
            htmlFor="access-note"
            className="text-sm font-medium text-foreground"
          >
            Message to the instructor
          </Label>

          <span className="text-xs text-muted-foreground">
            Optional
          </span>
        </div>

        <Textarea
          id="access-note"
          name="note"
          value={note}
          onChange={(event) => setNote(event.target.value)}
          placeholder="Tell us why you'd like to join this course."
          maxLength={500}
          rows={4}
          readOnly={pending}
          className="min-h-28 resize-y border-border
          bg-card shadow-none focus-visible:border-border
          focus-visible:ring-ring"
        />

        <p className="text-right text-xs text-muted-foreground">
          {note.length}/500
        </p>
      </div>

      {state && "error" in state && (
        <p
          role="alert"
          className="text-sm leading-6 text-red-700"
        >
          {state.error}
        </p>
      )}

      <Button
        type="submit"
        disabled={pending}
        className="h-11 w-full rounded-md bg-primary text-primary-foreground shadow-none hover:bg-primary"
      >
        {pending ? "Submitting..." : "Request access"}
      </Button>
    </form>
  );
}