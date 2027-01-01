"use client";

import {
  useActionState,
  type ReactNode,
} from "react";

import { unstable_rethrow } from "next/navigation";

import SubmitButton from "./submit-button";

export type ActionResult =
  | { ok: string }
  | { error: string };

export type FormAction = (
  previous: ActionResult | null,
  formData: FormData
) => Promise<ActionResult>;

interface ActionFormProps {
  action: FormAction;
  children: ReactNode;
  submit?: string;
  pendingText?: string;
  className?: string;
  buttonClassName?: string;
  hideSubmit?: boolean;
  disabled?: boolean;
}

export default function ActionForm({
  action,
  children,
  submit = "Save changes",
  pendingText = "Saving...",
  className = "",
  buttonClassName = "",
  hideSubmit = false,
  disabled = false,
}: ActionFormProps) {
  const [state, formAction, pending] = useActionState(
    async (
      previous: ActionResult | null,
      formData: FormData
    ): Promise<ActionResult> => {
      try {
        return await action(previous, formData);
      } catch (error) {
        unstable_rethrow(error);

        return {
          error: "Unable to complete the request. Please try again.",
        };
      }
    },
    null
  );

  return (
    <form
      action={formAction}
      aria-busy={pending}
      className={`space-y-5 ${className}`}
    >
      {children}

      {!pending && state && "error" in state && (
        <div
          role="alert"
          className="rounded-lg bg-red-50
          px-4 py-3 text-sm leading-6 text-red-700"
        >
          {state.error}
        </div>
      )}

      {!pending && state && "ok" in state && (
        <div
          role="status"
          className="rounded-lg bg-muted
          px-4 py-3 text-sm leading-6 text-foreground"
        >
          {state.ok}
        </div>
      )}

      {!hideSubmit && (
        <SubmitButton
          pendingText={pendingText}
          disabled={disabled}
          className={buttonClassName}
        >
          {submit}
        </SubmitButton>
      )}
    </form>
  );
}