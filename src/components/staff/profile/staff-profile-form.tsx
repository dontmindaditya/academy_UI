"use client";

import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  CircleAlert,
  Loader2,
  Mail,
  Trash2,
  Upload,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getInitials } from "@/lib/utils";
import type { ActionResult } from "@/types/action-result";

interface StaffProfileFormProps {
  name: string;
  email: string;
  image: string | null;
  emailVerified: boolean;
  action: (
    previous: ActionResult | null,
    formData: FormData
  ) => Promise<ActionResult>;
}

export default function StaffProfileForm({
  name,
  email,
  image,
  emailVerified,
  action,
}: StaffProfileFormProps) {
  const router = useRouter();
  const [displayName, setDisplayName] = useState(name);
  const [photoNotice, setPhotoNotice] = useState("");
  const [state, formAction, pending] = useActionState(action, null);

  useEffect(() => {
    if (state && "ok" in state) {
      router.refresh();
    }
  }, [state, router]);

  return (
    <section
      aria-labelledby="personal-info-heading"
      className="rounded-xl border border-border bg-card p-5 text-card-foreground sm:p-6"
    >
      <div className="border-b border-border pb-4">
        <h2
          id="personal-info-heading"
          className="text-base font-semibold tracking-tight text-foreground"
        >
          Personal information
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Update your display name and profile photo visible across your workspace.
        </p>
      </div>

      {/* Profile picture row */}
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Avatar className="size-16 rounded-full border border-border">
          {image && <AvatarImage src={image} alt={name} />}
          <AvatarFallback className="rounded-full bg-muted text-base font-medium text-foreground">
            {getInitials(displayName || name || email)}
          </AvatarFallback>
        </Avatar>

        <div className="min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                setPhotoNotice(
                  "Profile photo uploads will be enabled once the file storage backend is connected."
                )
              }
            >
              <Upload className="size-3.5" aria-hidden="true" />
              Change photo
            </Button>

            {image && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="text-muted-foreground hover:text-foreground"
                onClick={() =>
                  setPhotoNotice(
                    "Profile photo removal will be enabled once the file storage backend is connected."
                  )
                }
              >
                <Trash2 className="size-3.5" aria-hidden="true" />
                Remove photo
              </Button>
            )}
          </div>
          <p className="text-xs text-muted-foreground">
            Recommended: square PNG, JPG, or WebP under 2 MB.
          </p>
          {photoNotice && (
            <p className="text-xs text-muted-foreground">{photoNotice}</p>
          )}
        </div>
      </div>

      <form action={formAction} className="mt-6 space-y-5">
        <div className="space-y-2">
          <Label htmlFor="staff-profile-name">Full name</Label>
          <Input
            id="staff-profile-name"
            name="name"
            value={displayName}
            onChange={(event) => setDisplayName(event.target.value)}
            maxLength={80}
            required
            disabled={pending}
            autoComplete="name"
            className="h-10 bg-background"
          />
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Label htmlFor="staff-profile-email">Email address</Label>
            <span className="inline-flex items-center gap-1 rounded-md border border-border bg-muted px-2 py-0.5 text-xs font-medium text-foreground">
              <Mail className="size-3 text-muted-foreground" aria-hidden="true" />
              {emailVerified ? "Verified" : "Unverified"}
            </span>
          </div>
          <Input
            id="staff-profile-email"
            type="email"
            value={email}
            readOnly
            disabled
            className="h-10 bg-muted/50 text-muted-foreground"
          />
          <p className="text-xs text-muted-foreground">
            Your email address is used to sign in and cannot be edited here.
          </p>
        </div>

        {state && "error" in state && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-lg border border-destructive/25 bg-destructive/5 px-3.5 py-2.5 text-sm text-destructive"
          >
            <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>{state.error}</span>
          </div>
        )}

        {state && "ok" in state && (
          <div
            role="status"
            className="flex items-start gap-2 rounded-lg border border-border bg-muted px-3.5 py-2.5 text-sm text-foreground"
          >
            <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>{state.ok}</span>
          </div>
        )}

        <div className="flex justify-end border-t border-border pt-4">
          <Button type="submit" disabled={pending || !displayName.trim()} className="h-9">
            {pending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
            {pending ? "Saving..." : "Save changes"}
          </Button>
        </div>
      </form>
    </section>
  );
}
