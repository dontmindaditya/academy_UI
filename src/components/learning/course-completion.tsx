"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { unstable_rethrow } from "next/navigation";

import {
  Award,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

import { Button } from "@/components/ui/button";

interface CourseCompletionProps {
  courseTitle: string;
  completedLessons: number;
  totalLessons: number;
  certificateEnabled: boolean;
  certificateCode?: string | null;

  getCertificateAction: () => Promise<
    { error: string } | void
  >;
}

export default function CourseCompletion({
  courseTitle,
  completedLessons,
  totalLessons,
  certificateEnabled,
  certificateCode,
  getCertificateAction,
}: CourseCompletionProps) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");

  const completed =
    totalLessons > 0 &&
    completedLessons >= totalLessons;

  if (!completed) return null;

  function handleCertificate() {
    if (pending) return;

    setError("");

    startTransition(async () => {
      try {
        const result = await getCertificateAction();

        if (result && "error" in result) {
          setError(result.error);
        }
      } catch (error) {
        unstable_rethrow(error);

        setError(
          "Unable to generate your certificate. Please try again."
        );
      }
    });
  }

  return (
    <section
      className="rounded-xl border border-border
      bg-card p-6 md:p-8"
    >
      <div className="flex items-start gap-4">
        <div
          className="flex size-12 shrink-0 items-center
          justify-center rounded-lg bg-muted"
        >
          <CheckCircle2 className="size-6 text-foreground" />
        </div>

        <div className="min-w-0 flex-1">
          <h2
            className="text-xl font-semibold tracking-tight
            text-foreground md:text-2xl"
          >
            Course completed
          </h2>

          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            You've completed all {totalLessons} lessons in{" "}
            <span className="font-medium text-foreground">
              {courseTitle}
            </span>
            .
          </p>

          {certificateEnabled && (
            <div className="mt-6">
              {certificateCode ? (
                <Button
                  asChild
                  className="h-11 bg-primary text-primary-foreground shadow-none hover:bg-primary"
                >
                  <Link
                    href={`/certificate/${encodeURIComponent(
                      certificateCode.replaceAll("-", "")
                    )}`}
                  >
                    <Award className="size-4" />
                    View certificate
                  </Link>
                </Button>
              ) : (
                <Button
                  type="button"
                  disabled={pending}
                  onClick={handleCertificate}
                  className="h-11 bg-primary text-primary-foreground shadow-none hover:bg-primary"
                >
                  <Award className="size-4" />

                  {pending
                    ? "Generating certificate..."
                    : "Get certificate"}
                </Button>
              )}
            </div>
          )}

          {error && (
            <p
              role="alert"
              className="mt-4 text-sm text-red-700"
            >
              {error}
            </p>
          )}

          <Link
            href="/learn"
            className="mt-5 inline-flex items-center
            gap-1.5 text-sm font-medium text-foreground
            hover:underline"
          >
            Back to my learning
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}