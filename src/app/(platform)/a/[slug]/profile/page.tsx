import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

import PageHeader from "@/components/shared/page-header";
import StaffProfileForm from "@/components/staff/profile/staff-profile-form";
import { Button } from "@/components/ui/button";

import { requireAcademy } from "@/lib/auth";
import { getRoleLabel } from "@/lib/permissions";
import { updateStaffProfile } from "./actions";

export const metadata: Metadata = {
  title: "My profile",
  description: "Manage your personal information and account preferences.",
};

interface StaffProfilePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function StaffProfilePage({
  params,
}: StaffProfilePageProps) {
  const { slug } = await params;

  const { academy, user, role } = await requireAcademy(slug, "overview");

  const emailVerified = Boolean(user.emailVerified);
  const twoFactorEnabled = Boolean(user.twoFactorEnabled);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <PageHeader
        title="My profile"
        description="Manage your personal information and account preferences."
      />

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        {/* Left column: Personal information */}
        <div className="min-w-0">
          <StaffProfileForm
            name={user.name}
            email={user.email}
            image={user.image ?? null}
            emailVerified={emailVerified}
            action={updateStaffProfile.bind(null, slug)}
          />
        </div>

        {/* Right column: Read-only membership & account information */}
        <div className="min-w-0 space-y-6">
          <section
            aria-labelledby="academy-membership-heading"
            className="rounded-xl border border-border bg-card p-5 text-card-foreground sm:p-6"
          >
            <div className="border-b border-border pb-4">
              <h2
                id="academy-membership-heading"
                className="text-base font-semibold tracking-tight text-foreground"
              >
                Academy membership
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Your read-only role and status in this academy.
              </p>
            </div>

            <dl className="mt-4 divide-y divide-border text-sm">
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-muted-foreground">Academy</dt>
                <dd className="truncate font-medium text-foreground">
                  {academy.name}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-muted-foreground">Role</dt>
                <dd className="rounded-md border border-border bg-muted px-2 py-0.5 text-xs font-medium text-foreground">
                  {getRoleLabel(role)}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-muted-foreground">Status</dt>
                <dd className="text-foreground">Active</dd>
              </div>

              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-muted-foreground">Joined</dt>
                <dd className="font-mono text-xs text-muted-foreground">
                  Unavailable
                </dd>
              </div>
            </dl>
          </section>

          <section
            aria-labelledby="account-info-heading"
            className="rounded-xl border border-border bg-card p-5 text-card-foreground sm:p-6"
          >
            <div className="border-b border-border pb-4">
              <h2
                id="account-info-heading"
                className="text-base font-semibold tracking-tight text-foreground"
              >
                Account information
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Sign-in and authentication details for your account.
              </p>
            </div>

            <dl className="mt-4 divide-y divide-border text-sm">
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-muted-foreground">Account created</dt>
                <dd className="font-mono text-xs text-muted-foreground">
                  Unavailable
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-muted-foreground">Last sign-in</dt>
                <dd className="font-mono text-xs text-muted-foreground">
                  Unavailable
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-muted-foreground">Sign-in method</dt>
                <dd className="text-foreground">Email &amp; password</dd>
              </div>

              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-muted-foreground">Two-factor auth</dt>
                <dd className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted px-2 py-0.5 text-xs font-medium text-foreground">
                  <ShieldCheck
                    className="size-3.5 text-muted-foreground"
                    aria-hidden="true"
                  />
                  {twoFactorEnabled ? "Enabled" : "Not enabled"}
                </dd>
              </div>
            </dl>

            <div className="mt-5 border-t border-border pt-4">
              <Button asChild variant="outline" className="h-9 w-full">
                <Link href="/security">Manage security</Link>
              </Button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
