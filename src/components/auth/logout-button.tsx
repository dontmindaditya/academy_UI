"use client";

import { useState } from "react";

import { LogOut } from "lucide-react";

import { authClient } from "@/lib/auth-client";

import { Button } from "@/components/ui/button";

interface LogoutButtonProps {
  className?: string;
  redirectTo?: "/" | "/login";
}

export default function LogoutButton({
  className = "",
  redirectTo = "/login",
}: LogoutButtonProps) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function handleLogout() {
    if (pending) return;

    setPending(true);
    setError("");

    try {
      const { error: authError } =
        await authClient.signOut();

      if (authError) {
        setError("Unable to sign out. Please try again.");
        return;
      }

      window.location.replace(redirectTo);
    } catch {
      setError("Unable to sign out. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div>
      <Button
        type="button"
        variant="ghost"
        disabled={pending}
        onClick={handleLogout}
        className={`justify-start gap-3 text-foreground/90
        hover:bg-muted hover:text-foreground
        ${className}`}
      >
        <LogOut className="size-4" />

        {pending ? "Signing out..." : "Log out"}
      </Button>

      {error && (
        <p role="alert" className="mt-2 text-xs text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}