"use client";

import { useState, useTransition } from "react";
import Link from "next/link";

import { unstable_rethrow } from "next/navigation";

import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";

import CoursePricing from "./course-pricing";
import EnrollmentStatus from "./enrollment-status";

import AccessRequestForm, {
  type AccessRequestFormProps,
} from "./access-request-form";

type RedirectAction = () => Promise<
  { error: string } | void
>;

export interface CourseEnrollmentProps {
  courseSlug: string;
  signedIn: boolean;
  hasAccess: boolean;
  openJoining: boolean;
  price?: string | null;
  asked?: "open" | "declined" | null;
  orderStatus?: string | null;
  paymentsEnabled?: boolean;

  joinAction: RedirectAction;
  buyAction: RedirectAction;

  askAction: AccessRequestFormProps["askAction"];
}

export default function CourseEnrollment({
  courseSlug,
  signedIn,
  hasAccess,
  openJoining,
  price,
  asked,
  orderStatus,
  paymentsEnabled = false,
  joinAction,
  buyAction,
  askAction,
}: CourseEnrollmentProps) {
  const [pending, startTransition] = useTransition();

  const [error, setError] = useState("");

  const coursePath =
    `/courses/${encodeURIComponent(courseSlug)}`;

  const learnPath =
    `/learn/${encodeURIComponent(courseSlug)}`;

  const loginPath =
    `/login?next=${encodeURIComponent(coursePath)}`;

  function handleAction(action: RedirectAction) {
    if (pending) return;

    setError("");

    startTransition(async () => {
      try {
        const result = await action();

        if (result && "error" in result) {
          setError(result.error);
        }
      } catch (error) {
        unstable_rethrow(error);

        setError(
          "Unable to complete your request. Please try again."
        );
      }
    });
  }

  return (
    <aside
      className="rounded-xl border border-border
      bg-card p-6"
    >
      <div className="space-y-6">
        {!hasAccess && (
          <CoursePricing
            price={price}
            openJoining={openJoining}
            hasAccess={hasAccess}
            paymentsEnabled={paymentsEnabled}
          />
        )}

        <EnrollmentStatus
          hasAccess={hasAccess}
          asked={asked}
          orderStatus={orderStatus}
        />

        {hasAccess ? (
          <Button
            asChild
            className="h-12 w-full bg-primary text-primary-foreground shadow-none hover:bg-primary"
          >
            <Link href={learnPath}>
              Continue learning

              <ArrowUpRight className="size-4" />
            </Link>
          </Button>
        ) : !signedIn ? (
          <Button
            asChild
            className="h-12 w-full bg-primary text-primary-foreground shadow-none hover:bg-primary"
          >
            <Link href={loginPath}>
              Log in to enroll
            </Link>
          </Button>
        ) : openJoining ? (
          <Button
            type="button"
            disabled={pending}
            onClick={() => handleAction(joinAction)}
            className="h-12 w-full bg-primary text-primary-foreground shadow-none hover:bg-primary"
          >
            {pending ? "Enrolling..." : "Enroll now"}
          </Button>
        ) : (
          <>
            {price && paymentsEnabled && (
              <Button
                type="button"
                disabled={pending}
                onClick={() => handleAction(buyAction)}
                className="h-12 w-full bg-primary text-primary-foreground shadow-none hover:bg-primary"
              >
                {pending
                  ? "Opening checkout..."
                  : "Purchase course"}
              </Button>
            )}

            {asked !== "open" && (
              <AccessRequestForm askAction={askAction} />
            )}
          </>
        )}

        {error && (
          <p
            role="alert"
            className="text-sm leading-6 text-red-700"
          >
            {error}
          </p>
        )}

        <div className="border-t border-border pt-5">
          <a
            href="#curriculum"
            className="text-sm font-medium text-foreground
            hover:underline"
          >
            View course curriculum
          </a>
        </div>
      </div>
    </aside>
  );
}