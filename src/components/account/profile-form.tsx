"use client";

import { useActionState, useState } from "react";
import { CheckCircle2, CircleAlert, Loader2, Mail } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getInitials } from "@/lib/utils";

type ActionResult = { ok: string } | { error: string };

interface ProfileFormProps {
  name: string;
  email: string;
  emailVerified?: boolean;
  saveNameAction: (
    previous: ActionResult | null,
    formData: FormData
  ) => Promise<ActionResult>;
}

export default function ProfileForm({
  name,
  email,
  emailVerified = true,
  saveNameAction,
}: ProfileFormProps) {
  const [displayName, setDisplayName] = useState(name);
  const [state, formAction, pending] = useActionState(saveNameAction, null);

  return (
    <form action={formAction} className="flex h-full min-w-0 flex-col">
      <Card className="flex h-full min-w-0 flex-col rounded-xl border border-border bg-card shadow-none">
        <CardHeader className="p-6 pb-4">
          <CardTitle className="text-[17px] font-semibold tracking-tight text-foreground">
            Personal information
          </CardTitle>
          <CardDescription className="break-normal text-[13px] text-muted-foreground">
            Update your name and review your student account details.
          </CardDescription>
        </CardHeader>

        <CardContent className="flex-1 space-y-5 px-6 pb-6">
          <div className="flex items-center gap-3.5">
            <Avatar className="size-12 shrink-0 rounded-full border border-border">
              <AvatarFallback className="rounded-full bg-muted text-sm font-medium text-foreground">
                {getInitials(displayName || name || email)}
              </AvatarFallback>
            </Avatar>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">
                {displayName || name}
              </p>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <span>Student</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-border bg-muted px-2 py-0.5 font-medium text-foreground">
                  <Mail className="size-3 text-muted-foreground" aria-hidden="true" />
                  {emailVerified ? "Email verified" : "Unverified"}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="student-name" className="text-sm font-medium">
              Full name
            </Label>
            <Input
              id="student-name"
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
            <Label htmlFor="student-email" className="text-sm font-medium">
              Email address
            </Label>
            <Input
              id="student-email"
              type="email"
              value={email}
              readOnly
              disabled
              className="h-10 bg-muted/50 text-muted-foreground"
            />
          </div>

          {state && "error" in state && (
            <p
              role="alert"
              className="flex items-center gap-2 text-sm text-destructive"
            >
              <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
              <span className="break-normal">{state.error}</span>
            </p>
          )}

          {state && "ok" in state && (
            <p
              role="status"
              className="flex items-center gap-2 text-sm text-foreground"
            >
              <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
              <span className="break-normal">{state.ok}</span>
            </p>
          )}
        </CardContent>

        <CardFooter className="mt-auto flex justify-end border-t border-border px-6 py-4">
          <Button
            type="submit"
            disabled={pending || !displayName.trim()}
            className="h-9 shrink-0 px-4"
          >
            {pending && (
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            )}
            {pending ? "Saving..." : "Save changes"}
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}
