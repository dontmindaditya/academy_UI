"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

import { authClient } from "@/lib/auth-client";

import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

import PasswordInput from "./password-input";

interface ResetPasswordFormProps {
  token?: string | null;
}

export default function ResetPasswordForm({
  token,
}: ResetPasswordFormProps) {
  const [pending, setPending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!token || pending) return;

    const formData = new FormData(event.currentTarget);

    const newPassword = String(
      formData.get("newPassword") ?? ""
    );

    const confirmPassword = String(
      formData.get("confirmPassword") ?? ""
    );

    if (newPassword !== confirmPassword) {
      setError("The passwords do not match.");
      return;
    }

    setPending(true);
    setError("");

    try {
      const { error: authError } =
        await authClient.resetPassword({
          token,
          newPassword,
        });

      if (authError) {
        setError(
          authError.code === "INVALID_TOKEN"
            ? "This reset link is invalid or has expired."
            : authError.message ||
            "Unable to reset your password."
        );

        return;
      }

      setSuccess(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setPending(false);
    }
  }

  if (!token) {
    return (
      <div className="space-y-5">
        <h1 className="text-3xl font-bold tracking-tight">
          Invalid reset link
        </h1>

        <p className="text-sm text-muted-foreground">
          Request a new link to reset your password.
        </p>

        <Button asChild>
          <Link href="/forgot-password">
            Request new link
          </Link>
        </Button>
      </div>
    );
  }

  if (success) {
    return (
      <div className="space-y-5">
        <h1 className="text-3xl font-bold tracking-tight">
          Password updated
        </h1>

        <p className="text-sm leading-6 text-muted-foreground">
          Your password has been reset. Sign in again
          using your new password.
        </p>

        <Button
          asChild
          className="h-11 w-full bg-primary text-primary-foreground hover:bg-primary"
        >
          <Link href="/login">Log in</Link>
        </Button>
      </div>
    );
  }

  return (
    <div>
      <h1
        className="text-3xl font-bold tracking-tight
        text-foreground"
      >
        Set a new password
      </h1>

      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        Use between 12 and 128 characters.
      </p>

      <form
        method="post"
        onSubmit={handleSubmit}
        className="mt-8 space-y-5"
      >
        <div className="space-y-2">
          <Label htmlFor="reset-password">
            New password
          </Label>

          <PasswordInput
            id="reset-password"
            name="newPassword"
            autoComplete="new-password"
            minLength={12}
            maxLength={128}
            required
            disabled={pending}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="reset-confirm">
            Confirm new password
          </Label>

          <PasswordInput
            id="reset-confirm"
            name="confirmPassword"
            autoComplete="new-password"
            minLength={12}
            maxLength={128}
            required
            disabled={pending}
          />
        </div>

        {error && (
          <div className="space-y-2">
            <p role="alert" className="text-sm text-red-700">
              {error}
            </p>

            <Link
              href="/forgot-password"
              className="text-sm text-foreground hover:underline"
            >
              Request another reset link
            </Link>
          </div>
        )}

        <Button
          type="submit"
          disabled={pending}
          className="h-11 w-full bg-primary text-primary-foreground hover:bg-primary"
        >
          {pending ? "Updating..." : "Reset password"}
        </Button>
      </form>
    </div>
  );
}