"use client";

import { useActionState, useState } from "react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export type DiscussionResult =
  | { ok: string }
  | { error: string };

export type DiscussionAction = (
  previous: DiscussionResult | null,
  formData: FormData
) => Promise<DiscussionResult>;

interface QuestionFormProps {
  askQuestionAction: DiscussionAction;
}

export default function QuestionForm({
  askQuestionAction,
}: QuestionFormProps) {
  const [body, setBody] = useState("");

  const [state, formAction, pending] = useActionState(
    async (
      previous: DiscussionResult | null,
      formData: FormData
    ): Promise<DiscussionResult> => {
      try {
        const result = await askQuestionAction(
          previous,
          formData
        );

        if ("ok" in result) {
          setBody("");
        }

        return result;
      } catch {
        return {
          error: "Unable to post your question.",
        };
      }
    },
    null
  );

  return (
    <form
      action={formAction}
      className="space-y-4"
    >
      <div className="space-y-3">
        <Label
          htmlFor="lesson-question"
          className="text-base font-semibold text-foreground"
        >
          Ask a question
        </Label>

        <Textarea
          id="lesson-question"
          name="body"
          value={body}
          onChange={(event) => setBody(event.target.value)}
          placeholder="What would you like to understand?"
          rows={4}
          minLength={1}
          maxLength={3000}
          required
          readOnly={pending}
          className="min-h-28 resize-y rounded-lg
          border-border bg-card p-4
          text-sm leading-6 shadow-none
          focus-visible:border-border
          focus-visible:ring-ring"
        />
      </div>

      <div className="flex items-center justify-between gap-4">
        <span className="text-xs tabular-nums text-muted-foreground">
          {body.length} / 3000
        </span>

        <Button
          type="submit"
          disabled={pending || !body.trim()}
          className="h-10 rounded-md bg-primary text-primary-foreground shadow-none hover:bg-primary"
        >
          {pending ? "Posting..." : "Post question"}
        </Button>
      </div>

      {state && "error" in state && (
        <p role="alert" className="text-sm text-red-700">
          {state.error}
        </p>
      )}

      {state && "ok" in state && (
        <p role="status" className="text-sm text-foreground">
          {state.ok}
        </p>
      )}
    </form>
  );
}