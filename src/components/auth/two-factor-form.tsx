"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

import { authClient } from "@/lib/auth-client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { safeNextPath } from "./login-form";

interface TwoFactorFormProps {
  next?: string;
  destination?: "/learn" | "/academies";
}

export default function TwoFactorForm({
  next,
  destination = "/learn",
}: TwoFactorFormProps) {
  const [backupMode, setBackupMode] = useState(false);
  const [code, setCode] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (pending) return;

    const submittedCode = backupMode
      ? code.trim()
      : code.replace(/\s/g, "");

    if (!backupMode && !/^\d{6}$/.test(submittedCode)) {
      setError("Enter a valid six-digit code.");
      return;
    }

    setPending(true);
    setError("");

    try {
      const result = backupMode
        ? await authClient.twoFactor.verifyBackupCode({
          code: submittedCode,
        })
        : await authClient.twoFactor.verifyTotp({
          code: submittedCode,
        });

      if (result.error) {
        if (
          result.error.code === "INVALID_TWO_FACTOR_COOKIE"
        ) {
          const redirectPath = safeNextPath(
            next,
            destination
          );

          window.location.replace(
            `/login?next=${encodeURIComponent(redirectPath)}`
          );

          return;
        }

        setError(
          result.error.status === 429
            ? "Too many attempts. Please wait a few minutes."
            : result.error.message ||
            "Invalid verification code."
        );

        return;
      }

      window.location.replace(
        safeNextPath(next, destination)
      );
    } catch {
      setError("Unable to verify your code. Try again.");
    } finally {
      setPending(false);
    }
  }

  function switchMethod() {
    setBackupMode((value) => !value);
    setCode("");
    setError("");
  }

  return (
    <div>
      <h1
        className="text-3xl font-bold tracking-tight
        text-foreground"
      >
        Two-step verification
      </h1>

      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        {backupMode
          ? "Enter one of your unused backup codes."
          : "Enter the six-digit code from your authenticator app."}
      </p>

      <form
        method="post"
        onSubmit={handleSubmit}
        className="mt-8 space-y-5"
      >
        <div className="space-y-2">
          <Label htmlFor="verification-code">
            {backupMode
              ? "Backup code"
              : "Verification code"}
          </Label>

          <Input
            id="verification-code"
            name="code"
            type="text"
            inputMode={backupMode ? "text" : "numeric"}
            autoComplete="one-time-code"
            autoCapitalize="none"
            spellCheck={false}
            placeholder={
              backupMode ? "Enter backup code" : "000000"
            }
            value={code}
            onChange={(event) => {
              const value = event.target.value;

              setCode(
                backupMode
                  ? value
                  : value.replace(/\D/g, "").slice(0, 6)
              );
            }}
            required
            disabled={pending}
            className={`h-12 border-input shadow-none ${backupMode
              ? "font-mono"
              : "text-center font-mono text-xl tracking-[0.45em]"
              }`}
          />
        </div>

        {error && (
          <p role="alert" className="text-sm text-red-700">
            {error}
          </p>
        )}

        <Button
          type="submit"
          disabled={
            pending ||
            (backupMode ? !code.trim() : code.length !== 6)
          }
          className="h-11 w-full bg-primary text-primary-foreground hover:bg-primary"
        >
          {pending ? "Verifying..." : "Verify"}
        </Button>
      </form>

      <div className="mt-6 flex flex-col items-center gap-4">
        <button
          type="button"
          disabled={pending}
          onClick={switchMethod}
          className="text-sm font-medium text-foreground
          hover:underline"
        >
          {backupMode
            ? "Use authenticator app"
            : "Use a backup code"}
        </button>

        <Link
          href="/login"
          className="text-sm text-muted-foreground hover:underline"
        >
          Return to login
        </Link>
      </div>
    </div>
  );
}