"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

import { ArrowLeft } from "lucide-react";

import { authClient } from "@/lib/auth-client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function ForgotPasswordForm() {
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (pending) return;

    const formData = new FormData(event.currentTarget);

    const email = String(
      formData.get("email") ?? ""
    ).trim();

    setPending(true);
    setError("");

    try {
      const { error: authError } =
        await authClient.requestPasswordReset({
          email,
        });

      if (authError) {
        setError(
          authError.status === 429
            ? "Too many requests. Please try again later."
            : "Unable to send the reset request."
        );

        return;
      }

      setSent(true);
    } catch {
      setError("Please check your connection and try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div>
      <h1
        className="text-3xl font-bold tracking-tight
        text-foreground sm:text-4xl"
      >
        {sent ? "Check your email" : "Forgot password?"}
      </h1>

      {sent ? (
        <div
          role="status"
          className="mt-5 space-y-4 text-sm
          leading-7 text-muted-foreground"
        >
          <p>
            If an account exists for this email address,
            you'll receive a password reset link.
          </p>

          <p>The link expires in 30 minutes.</p>
        </div>
      ) : (
        <>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Enter your email address to receive a password
            reset link.
          </p>

          <form
            method="post"
            onSubmit={handleSubmit}
            className="mt-8 space-y-5"
          >
            <div className="space-y-2">
              <Label htmlFor="recovery-email">
                Email address
              </Label>

              <Input
                id="recovery-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
                disabled={pending}
                className="h-11 border-input shadow-none"
              />
            </div>

            {error && (
              <p role="alert" className="text-sm text-red-700">
                {error}
              </p>
            )}

            <Button
              type="submit"
              disabled={pending}
              className="h-11 w-full bg-primary text-primary-foreground hover:bg-primary"
            >
              {pending ? "Sending..." : "Send reset link"}
            </Button>
          </form>
        </>
      )}

      <Link
        href="/login"
        className="mt-7 inline-flex items-center gap-2
        text-sm font-medium text-foreground
        hover:underline"
      >
        <ArrowLeft className="size-4" />
        Back to login
      </Link>
    </div>
  );
}