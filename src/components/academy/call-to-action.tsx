import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";

interface CallToActionProps {
  signedIn: boolean;
  signupsOpen: boolean;
}

export default function CallToAction({
  signedIn,
  signupsOpen,
}: CallToActionProps) {
  const href = signedIn
    ? "/learn"
    : signupsOpen
      ? "/signup"
      : "/login";

  const label = signedIn
    ? "Continue learning"
    : signupsOpen
      ? "Create account"
      : "Log in";

  return (
    <section
      className="mx-auto max-w-[1440px] px-5 py-16
      md:px-8 lg:px-12"
    >
      <div
        className="flex flex-col justify-between gap-8
        rounded-xl border border-border bg-card
        p-7 md:flex-row md:items-center md:p-12"
      >
        <div className="space-y-3">
          <h2
            className="text-3xl font-bold tracking-tight
            text-foreground md:text-4xl"
          >
            {signedIn
              ? "Pick up where you left off."
              : signupsOpen
                ? "Ready to start learning?"
                : "Already enrolled?"}
          </h2>

          <p className="text-base text-muted-foreground">
            {signedIn
              ? "Access your courses and continue your progress."
              : signupsOpen
                ? "Create your account to get started."
                : "Sign in to access your courses."}
          </p>
        </div>

        <Button
          asChild
          size="lg"
          className="h-12 shrink-0 bg-primary text-primary-foreground hover:bg-primary"
        >
          <Link href={href}>
            {label}
            <ArrowUpRight className="size-5" />
          </Link>
        </Button>
      </div>
    </section>
  );
}