"use client";

import {
  useActionState,
  useId,
  useState,
} from "react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

import type {
  DiscussionAction,
  DiscussionResult,
} from "./question-form";

interface ReplyFormProps {
  answerQuestionAction: DiscussionAction;
}

export default function ReplyForm({
  answerQuestionAction,
}: ReplyFormProps) {
  const [open, setOpen] = useState(false);
  const [body, setBody] = useState("");

  const id = useId();

  const [state, formAction, pending] = useActionState(
    async (
      previous: DiscussionResult | null,
      formData: FormData
    ): Promise<DiscussionResult> => {
      try {
        const result = await answerQuestionAction(
          previous,
          formData
        );

        if ("ok" in result) {
          setBody("");
          setOpen(false);
        }

        return result;
      } catch {
        return {
          error: "Unable to post your reply.",
        };
      }
    },
    null
  );

  if (!open) {
    return (
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={false}
          className="text-sm font-medium text-foreground
          hover:underline"
        >
          Reply
        </button>

        {state && "ok" in state && (
          <span
            role="status"
            className="text-xs text-muted-foreground"
          >
            {state.ok}
          </span>
        )}
      </div>
    );
  }

  return (
    <form
      action={formAction}
      className="mt-4 space-y-3"
    >
      <label htmlFor={id} className="sr-only">
        Write a reply
      </label>

      <Textarea
        id={id}
        name="body"
        value={body}
        onChange={(event) => setBody(event.target.value)}
        placeholder="Write a reply..."
        minLength={1}
        maxLength={3000}
        rows={3}
        required
        readOnly={pending}
        className="min-h-24 resize-y border-border
        bg-card p-3 shadow-none
        focus-visible:border-border
        focus-visible:ring-ring"
      />

      <div
        className="flex flex-wrap items-center
        justify-between gap-3"
      >
        <span className="text-xs text-muted-foreground">
          {body.length} / 3000
        </span>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="ghost"
            disabled={pending}
            onClick={() => {
              setBody("");
              setOpen(false);
            }}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            disabled={pending || !body.trim()}
            className="bg-primary text-primary-foreground
            shadow-none hover:bg-primary"
          >
            {pending ? "Posting..." : "Post reply"}
          </Button>
        </div>
      </div>

      {state && "error" in state && (
        <p role="alert" className="text-sm text-red-700">
          {state.error}
        </p>
      )}
    </form>
  );
}