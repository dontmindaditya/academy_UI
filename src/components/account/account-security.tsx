"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, CircleAlert, Eye, EyeOff, Loader2 } from "lucide-react";

import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface PasswordFieldProps {
  id: string;
  label: string;
  autoComplete: "current-password" | "new-password";
  pending: boolean;
}

function PasswordField({
  id,
  label,
  autoComplete,
  pending,
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  const isNewPassword = autoComplete === "new-password";

  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-sm font-medium">
        {label}
      </Label>
      <div className="relative">
        <Input
          id={id}
          name={id}
          type={visible ? "text" : "password"}
          autoComplete={autoComplete}
          minLength={isNewPassword ? 12 : undefined}
          maxLength={isNewPassword ? 128 : undefined}
          required
          readOnly={pending}
          className="h-10 bg-background pr-11"
        />
        <button
          type="button"
          aria-label={visible ? `Hide ${label}` : `Show ${label}`}
          aria-pressed={visible}
          onClick={() => setVisible((prev) => !prev)}
          className="absolute right-1.5 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </button>
      </div>
    </div>
  );
}

export default function AccountSecurity() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [formVersion, setFormVersion] = useState(0);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    setError("");
    setSuccess("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const currentPassword = String(formData.get("currentPassword") ?? "");
    const newPassword = String(formData.get("newPassword") ?? "");
    const confirmPassword = String(formData.get("confirmPassword") ?? "");

    if (newPassword.length < 12 || newPassword.length > 128) {
      setError("Your password must contain 12–128 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("The new passwords do not match.");
      return;
    }

    setPending(true);

    try {
      const { error: authError } = await authClient.changePassword({
        currentPassword,
        newPassword,
        revokeOtherSessions: true,
      });

      if (authError) {
        setError(authError.message || "Unable to update your password.");
        return;
      }

      form.reset();
      setFormVersion((value) => value + 1);
      setSuccess("Password updated. Other devices have been signed out.");
    } catch {
      setError("Unable to update your password. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form method="post" onSubmit={handleSubmit} className="flex h-full min-w-0 flex-col">
      <Card className="flex h-full min-w-0 flex-col rounded-xl border border-border bg-card shadow-none">
        <CardHeader className="p-6 pb-4">
          <CardTitle className="text-[17px] font-semibold tracking-tight text-foreground">
            Account security
          </CardTitle>
          <CardDescription className="break-normal text-[13px] text-muted-foreground">
            Update your password to keep your account secure.
          </CardDescription>
        </CardHeader>

        <CardContent className="flex-1 space-y-4 px-6 pb-6">
          <div key={formVersion} className="space-y-4">
            <PasswordField
              id="currentPassword"
              label="Current password"
              autoComplete="current-password"
              pending={pending}
            />
            <PasswordField
              id="newPassword"
              label="New password"
              autoComplete="new-password"
              pending={pending}
            />
            <PasswordField
              id="confirmPassword"
              label="Confirm new password"
              autoComplete="new-password"
              pending={pending}
            />
          </div>

          <p className="break-normal text-[13px] leading-5 text-muted-foreground">
            Use 12–128 characters. Updating your password signs you out of all other devices.
          </p>

          {error && (
            <p
              role="alert"
              className="flex items-center gap-2 text-sm text-destructive"
            >
              <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
              <span className="break-normal">{error}</span>
            </p>
          )}

          {success && (
            <p
              role="status"
              className="flex items-center gap-2 text-sm text-foreground"
            >
              <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
              <span className="break-normal">{success}</span>
            </p>
          )}
        </CardContent>

        <CardFooter className="mt-auto flex justify-end border-t border-border px-6 py-4">
          <Button type="submit" disabled={pending} className="h-9 shrink-0 px-4">
            {pending && (
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            )}
            {pending ? "Updating..." : "Update password"}
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}
