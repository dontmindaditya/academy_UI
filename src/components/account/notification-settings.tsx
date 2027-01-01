"use client";

import { useActionState, useState } from "react";
import { CheckCircle2, CircleAlert, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

type ActionResult = { ok: string } | { error: string };

interface NotificationSettingsProps {
  newsByEmail: boolean;
  saveNewsAction: (
    previous: ActionResult | null,
    formData: FormData
  ) => Promise<ActionResult>;
}

export default function NotificationSettings({
  newsByEmail,
  saveNewsAction,
}: NotificationSettingsProps) {
  const [enabled, setEnabled] = useState(newsByEmail);
  const [state, formAction, pending] = useActionState(saveNewsAction, null);

  return (
    <form action={formAction} className="flex h-full min-w-0 flex-col">
      <Card className="flex h-full min-w-0 flex-col rounded-xl border border-border bg-card shadow-none">
        <CardHeader className="p-6 pb-4">
          <CardTitle className="text-[17px] font-semibold tracking-tight text-foreground">
            Notification preferences
          </CardTitle>
          <CardDescription className="break-normal text-[13px] text-muted-foreground">
            Manage the emails you receive from this academy.
          </CardDescription>
        </CardHeader>

        <CardContent className="flex-1 space-y-4 px-6 pb-6">
          <div className="flex items-start justify-between gap-4 rounded-lg border border-border bg-muted/40 p-4">
            <div className="min-w-0 space-y-1">
              <Label
                htmlFor="news-notifications"
                className="text-sm font-medium text-foreground"
              >
                Academy announcements
              </Label>
              <p
                id="news-description"
                className="break-normal text-[13px] leading-5 text-muted-foreground"
              >
                Receive announcements and course updates by email.
              </p>
            </div>

            <Switch
              id="news-notifications"
              aria-describedby="news-description"
              checked={enabled}
              onCheckedChange={setEnabled}
              disabled={pending}
              className="mt-0.5 shrink-0"
            />

            {enabled && <input type="hidden" name="news" value="on" />}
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
          <Button type="submit" disabled={pending} className="h-9 shrink-0 px-4">
            {pending && (
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            )}
            {pending ? "Saving..." : "Save preferences"}
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}
