"use client"

import { useState } from "react"

import Link from "next/link"

import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import { authClient } from "@/lib/auth-client"

interface SignupFormProps {
  email?: string
  next: string
}

export default function SignupForm({
  email: initialEmail = "",
  next,
}: SignupFormProps) {
  const [name, setName] = useState("")
  const [email, setEmail] = useState(initialEmail)

  const [password, setPassword] = useState("")

  const [confirmPassword, setConfirmPassword] =
    useState("")

  const [showPassword, setShowPassword] = useState(false)

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false)

  const [pending, setPending] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault()

    if (pending) return

    setError("")

    if (!name.trim() || name.trim().length > 80) {
      setError("Enter a valid full name.")
      return
    }

    if (!email.trim()) {
      setError("Enter your email address.")
      return
    }

    if (!password) {
      setError("Create a password.")
      return
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.")
      return
    }

    setPending(true)

    try {
      const result = await authClient.signUp.email({
        name: name.trim(),
        email: email.trim(),
        password,
        callbackURL: next,
      })

      if (result.error) {
        setError(
          "Unable to create your account. Check your details and try again."
        )

        return
      }

      setPassword("")
      setConfirmPassword("")

      const session = await authClient.getSession()

      if (session.data?.user) {
        window.location.replace(next)
        return
      }

      setSuccess(true)
    } catch {
      setError(
        "Unable to connect to the authentication service."
      )
    } finally {
      setPending(false)
    }
  }

  if (success) {
    return (
      <div className="space-y-6">
        <div className="flex items-start gap-3 rounded-lg bg-muted p-4">
          <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-foreground" />

          <div>
            <h3 className="text-sm font-medium text-foreground">
              Registration submitted
            </h3>

            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              Check your inbox for any required verification
              instructions.
            </p>
          </div>
        </div>

        <Button
          asChild
          className="h-11 w-full bg-[var(--academy-primary)] text-white hover:opacity-90"
        >
          <Link href={`/login?next=${encodeURIComponent(next)}`}>
            Continue to sign in

            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        <div className="space-y-2">
          <Label htmlFor="student-name">
            Full name
          </Label>

          <Input
            id="student-name"
            name="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter your full name"
            autoComplete="name"
            maxLength={80}
            disabled={pending}
            className="h-11"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="student-email">
            Email address
          </Label>

          <Input
            id="student-email"
            name="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={254}
            disabled={pending}
            className="h-11"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="student-password">
            Password
          </Label>

          <div className="relative">
            <Input
              id="student-password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(event) =>
                setPassword(event.target.value)
              }
              placeholder="Create a password"
              autoComplete="new-password"
              disabled={pending}
              className="h-11 pr-12"
              required
            />

            <button
              type="button"
              aria-label={
                showPassword
                  ? "Hide password"
                  : "Show password"
              }
              aria-pressed={showPassword}
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground hover:text-foreground/90"
            >
              {showPassword ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="student-confirm-password">
            Confirm password
          </Label>

          <div className="relative">
            <Input
              id="student-confirm-password"
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(event) =>
                setConfirmPassword(event.target.value)
              }
              placeholder="Re-enter your password"
              autoComplete="new-password"
              disabled={pending}
              className="h-11 pr-12"
              required
            />

            <button
              type="button"
              aria-label={
                showConfirmPassword
                  ? "Hide confirmation password"
                  : "Show confirmation password"
              }
              aria-pressed={showConfirmPassword}
              onClick={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground hover:text-foreground/90"
            >
              {showConfirmPassword ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </button>
          </div>

          {confirmPassword &&
            password !== confirmPassword && (
              <p className="text-xs text-red-600">
                Passwords do not match.
              </p>
            )}
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-lg border border-red-100 bg-red-50 p-3.5 text-sm leading-6 text-red-700"
          >
            {error}
          </div>
        )}

        <p className="text-xs leading-5 text-muted-foreground">
          By creating an account, you agree to the{" "}

          <Link
            href="/terms"
            className="font-medium text-[var(--academy-primary)] hover:underline"
          >
            Terms of service
          </Link>

          {" "}and acknowledge the{" "}

          <Link
            href="/privacy"
            className="font-medium text-[var(--academy-primary)] hover:underline"
          >
            Privacy policy
          </Link>
          .
        </p>

        <Button
          type="submit"
          disabled={
            pending ||
            !name.trim() ||
            !email.trim() ||
            !password ||
            password !== confirmPassword
          }
          className="h-11 w-full bg-[var(--academy-primary)] text-white hover:opacity-90"
        >
          {pending ? (
            <>
              <Loader2 className="size-4 animate-spin" />

              Creating account...
            </>
          ) : (
            <>
              Create account

              <ArrowRight className="size-4" />
            </>
          )}
        </Button>
      </form>

      <div className="border-t border-border pt-5 text-center">
        <p className="text-sm text-muted-foreground">
          Already have an account?{" "}

          <Link
            href={`/login?next=${encodeURIComponent(next)}`}
            className="font-medium text-[var(--academy-primary)] hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}
