"use client";

import { useState, type FormEvent } from "react";

import { authClient } from "@/lib/auth-client";

import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

import PasswordInput from "./password-input";

export default function ChangePasswordForm() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (pending) return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    const currentPassword = String(
      formData.get("currentPassword") ?? ""
    );

    const newPassword = String(
      formData.get("newPassword") ?? ""
    );

    const confirmPassword = String(
      formData.get("confirmPassword") ?? ""
    );

    setError("");
    setSuccess("");

    if (newPassword !== confirmPassword) {
      setError("The new passwords do not match.");
      return;
    }

    setPending(true);

    try {
      const { error: authError } =
        await authClient.changePassword({
          currentPassword,
          newPassword,
          revokeOtherSessions: true,
        });

      if (authError) {
        setError(
          authError.message ||
          "Unable to change your password."
        );

        return;
      }

      form.reset();

      setSuccess(
        "Password updated. Other devices have been signed out."
      );
    } catch {
      setError("Unable to complete the request.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form
      method="post"
      onSubmit={handleSubmit}
      className="max-w-xl space-y-5"
    >
      <div className="space-y-2">
        <Label htmlFor="current-password">
          Current password
        </Label>

        <PasswordInput
          id="current-password"
          name="currentPassword"
          autoComplete="current-password"
          required
          disabled={pending}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="new-password">
          New password
        </Label>

        <PasswordInput
          id="new-password"
          name="newPassword"
          autoComplete="new-password"
          minLength={12}
          maxLength={128}
          required
          disabled={pending}
        />

        <p className="text-xs text-muted-foreground">
          Use between 12 and 128 characters.
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="confirm-password">
          Confirm new password
        </Label>

        <PasswordInput
          id="confirm-password"
          name="confirmPassword"
          autoComplete="new-password"
          minLength={12}
          maxLength={128}
          required
          disabled={pending}
        />
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}

      {success && (
        <p role="status" className="text-sm text-foreground">
          {success}
        </p>
      )}

      <Button
        type="submit"
        disabled={pending}
        className="h-11 bg-primary px-6
        text-primary-foreground hover:bg-primary"
      >
        {pending ? "Updating..." : "Change password"}
      </Button>
    </form>
  );
}