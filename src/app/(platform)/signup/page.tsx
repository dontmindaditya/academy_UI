"use client"

import { Suspense, useState } from "react"

import Link from "next/link"
import { useSearchParams } from "next/navigation"

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
} from "lucide-react"

import AuthLayout from "@/components/auth/auth-layout"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Skeleton } from "@/components/ui/skeleton"

import { authClient } from "@/lib/auth-client"

function safeSignupDestination(value: string | null) {
  if (
    !value ||
    value.length > 2048 ||
    !value.startsWith("/") ||
    value.startsWith("//") ||
    value.includes("\\") ||
    /[\u0000-\u001F\u007F]/.test(value)
  ) {
    return "/academies"
  }

  try {
    const origin = "https://staff.invalid"

    const url = new URL(value, origin)

    if (url.origin !== origin) {
      return "/academies"
    }

    const allowed =
      url.pathname === "/academies" ||
      url.pathname.startsWith("/academies/") ||
      url.pathname.startsWith("/invite/") ||
      url.pathname.startsWith("/a/") ||
      url.pathname === "/security"

    if (!allowed) {
      return "/academies"
    }

    return `${url.pathname}${url.search}`
  } catch {
    return "/academies"
  }
}

function SignupContent() {
  const searchParams = useSearchParams()

  const next = safeSignupDestination(
    searchParams.get("next")
  )

  const invited = searchParams.get("invited") === "1"

  const initialEmail =
    searchParams.get("email")?.slice(0, 254) ?? ""

  const [name, setName] = useState("")
  const [email, setEmail] = useState(initialEmail)
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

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

    if (password !== confirmPassword) {
      setError("Passwords do not match.")
      return
    }

    setPending(true)

    try {
      // The auth backend must enforce registration eligibility,
      // invitation requirements and password policy.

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
      <AuthLayout
        title="Check your email"
        description="Complete your account verification to continue."
      >
        <div className="space-y-6">
          <div className="flex items-start gap-3 rounded-lg bg-muted p-4">
            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-foreground" />

            <div>
              <p className="text-sm font-medium text-foreground">
                Registration submitted
              </p>

              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                Check your inbox for any required verification
                instructions.
              </p>
            </div>
          </div>

          <Button
            asChild
            className="h-11 w-full bg-primary text-primary-foreground hover:bg-primary"
          >
            <Link href={`/login?next=${encodeURIComponent(next)}`}>
              Continue to sign in

              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout
      title={invited ? "Join your academy" : "Create your account"}
      description={
        invited
          ? "Create an account using the email address that received your invitation."
          : "Set up your account to manage your academy workspace."
      }
    >
      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        <div className="space-y-2">
          <Label htmlFor="signup-name">
            Full name
          </Label>

          <Input
            id="signup-name"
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
          <Label htmlFor="signup-email">
            Email address
          </Label>

          <Input
            id="signup-email"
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
          <Label htmlFor="signup-password">
            Password
          </Label>

          <div className="relative">
            <Input
              id="signup-password"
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
          <Label htmlFor="signup-confirm-password">
            Confirm password
          </Label>

          <div className="relative">
            <Input
              id="signup-confirm-password"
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

          {confirmPassword && password !== confirmPassword && (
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

        <Button
          type="submit"
          disabled={
            pending ||
            !name.trim() ||
            !email.trim() ||
            !password ||
            password !== confirmPassword
          }
          className="h-11 w-full bg-primary text-primary-foreground hover:bg-primary"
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

      <div className="mt-6 border-t border-border pt-5 text-center">
        <Link
          href={`/login?next=${encodeURIComponent(next)}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" />

          Already have an account? Sign in
        </Link>
      </div>
    </AuthLayout>
  )
}

function SignupLoading() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-background px-4">
      <div className="w-full max-w-md space-y-6 rounded-xl border border-border bg-card p-8">
        <Skeleton className="h-8 w-48" />

        <Skeleton className="h-4 w-full" />

        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="space-y-2">
            <Skeleton className="h-4 w-24" />

            <Skeleton className="h-11 w-full rounded-md" />
          </div>
        ))}

        <Skeleton className="h-11 w-full rounded-md" />
      </div>
    </div>
  )
}

export default function SignupPage() {
  return (
    <Suspense fallback={<SignupLoading />}>
      <SignupContent />
    </Suspense>
  )
}