"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

import { authClient } from "@/lib/auth-client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import PasswordInput from "./password-input";

interface LoginFormProps {
  signupsOpen?: boolean;
  next?: string;
  defaultEmail?: string;
  destination?: "/learn" | "/academies";
}

export function safeNextPath(
  next: string | undefined,
  fallback: string
) {
  if (
    !next ||
    !next.startsWith("/") ||
    next.startsWith("//") ||
    next.includes("\\")
  ) {
    return fallback;
  }

  try {
    const base = new URL("https://academy.invalid");
    const target = new URL(next, base);

    if (
      target.origin !== base.origin ||
      target.pathname.startsWith("/api/") ||
      target.pathname.startsWith("//")
    ) {
      return fallback;
    }

    return `${target.pathname}${target.search}${target.hash}`;
  } catch {
    return fallback;
  }
}

export default function LoginForm({
  signupsOpen = true,
  next,
  defaultEmail = "",
  destination = "/learn",
}: LoginFormProps) {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  const redirectPath = safeNextPath(next, destination);

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (pending) return;

    const formData = new FormData(event.currentTarget);

    const email = String(
      formData.get("email") ?? ""
    ).trim();

    const password = String(
      formData.get("password") ?? ""
    );

    setPending(true);
    setError("");

    try {
      const { data, error: authError } =
        await authClient.signIn.email({
          email,
          password,
        });

      if (authError) {
        if (authError.status === 429) {
          setError(
            "Too many attempts. Please wait a few minutes."
          );

          return;
        }

        if (authError.code === "EMAIL_NOT_VERIFIED") {
          setError(
            "Please verify your email. A new confirmation link has been sent."
          );

          return;
        }

        setError(
          authError.message || "Unable to sign in."
        );

        return;
      }

      if (
        data &&
        "twoFactorRedirect" in data &&
        data.twoFactorRedirect === true
      ) {
        window.location.assign(
          `/two-factor?next=${encodeURIComponent(redirectPath)}`
        );

        return;
      }

      if (data) {
        window.location.assign(redirectPath);
        return;
      }

      setError("Unable to complete sign-in.");
    } catch {
      setError(
        "Something went wrong. Please try again."
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <div>
      <div className="mb-9">
        <h1
          className="text-3xl font-bold tracking-tight
          text-foreground sm:text-4xl"
        >
          Welcome back
        </h1>

        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          Sign in to continue to your account.
        </p>
      </div>

      <form
        method="post"
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        <div className="space-y-2">
          <Label htmlFor="login-email">
            Email address
          </Label>

          <Input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            defaultValue={defaultEmail}
            placeholder="you@example.com"
            required
            disabled={pending}
            className="h-11 border-input shadow-none
            focus-visible:border-border
            focus-visible:ring-ring"
          />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between gap-3">
            <Label htmlFor="login-password">
              Password
            </Label>

            <Link
              href="/forgot-password"
              className="text-sm font-medium text-foreground
              hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          <PasswordInput
            id="login-password"
            name="password"
            placeholder="Enter your password"
            autoComplete="current-password"
            required
            disabled={pending}
          />
        </div>

        {error && (
          <p
            role="alert"
            className="text-sm leading-6 text-red-700"
          >
            {error}
          </p>
        )}

        <Button
          type="submit"
          disabled={pending}
          className="h-11 w-full rounded-md bg-primary text-primary-foreground shadow-none
          hover:bg-primary"
        >
          {pending ? "Signing in..." : "Log in"}
        </Button>
      </form>

      {signupsOpen && (
        <p className="mt-7 text-center text-sm text-muted-foreground">
          Don't have an account?{" "}

          <Link
            href={`/signup?next=${encodeURIComponent(redirectPath)}`}
            className="font-semibold text-foreground
            hover:underline"
          >
            Sign up
          </Link>
        </p>
      )}
    </div>
  );
}