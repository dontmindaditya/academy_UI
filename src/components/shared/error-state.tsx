"use client";

import Link from "next/link";

import {
  CircleAlert,
  RotateCcw,
} from "lucide-react";

import { Button } from "@/components/ui/button";

interface ErrorStateProps {
  title?: string;
  message?: string;
  retry?: () => void;
  retryText?: string;
  backHref?: string;
  backText?: string;
  className?: string;
}

export default function ErrorState({
  title = "Something went wrong",
  message = "We couldn't load this content. Please try again.",
  retry,
  retryText = "Try again",
  backHref,
  backText = "Go back",
  className = "",
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={`flex min-h-64 flex-col
      items-center justify-center rounded-xl
      border border-border bg-card
      px-6 py-14 text-center ${className}`}
    >
      <CircleAlert
        aria-hidden="true"
        strokeWidth={1.5}
        className="mb-5 size-10 text-muted-foreground"
      />

      <h3
        className="text-xl font-semibold
        tracking-tight text-foreground"
      >
        {title}
      </h3>

      <p
        className="mt-2 max-w-md text-sm
        leading-6 text-muted-foreground"
      >
        {message}
      </p>

      {(retry || backHref) && (
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {backHref && (
            <Button asChild variant="outline">
              <Link href={backHref}>
                {backText}
              </Link>
            </Button>
          )}

          {retry && (
            <Button
              type="button"
              onClick={retry}
              className="bg-primary text-primary-foreground
              shadow-none hover:bg-primary"
            >
              <RotateCcw className="size-4" />
              {retryText}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}