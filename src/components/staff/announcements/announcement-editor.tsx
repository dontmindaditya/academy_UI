"use client";

import { useActionState, useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import type {
  AnnouncementCourse,
} from "@/types/announcement";

import type {
  ActionResult,
  FormAction,
} from "@/types/action-result";

interface AnnouncementEditorProps {
  courses: AnnouncementCourse[];
  publishAction: FormAction;
}

export default function AnnouncementEditor({
  courses,
  publishAction,
}: AnnouncementEditorProps) {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [courseId, setCourseId] = useState("everyone");
  const [sendEmail, setSendEmail] = useState(false);

  const [state, formAction, pending] = useActionState(
    async (
      previous: ActionResult | null,
      formData: FormData
    ): Promise<ActionResult> => {
      try {
        const result = await publishAction(
          previous,
          formData
        );

        if ("ok" in result) {
          setTitle("");
          setBody("");
          setCourseId("everyone");
          setSendEmail(false);

          router.refresh();
        }

        return result;
      } catch {
        return {
          error: "Unable to publish this announcement.",
        };
      }
    },
    null
  );

  return (
    <section className="rounded-xl border border-border bg-card">
      <header className="border-b border-border px-6 py-5">
        <h2 className="text-lg font-semibold tracking-tight text-foreground">
          New announcement
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          Share an update with your students.
        </p>
      </header>

      <form
        action={formAction}
        className="space-y-6 p-5 md:p-6"
      >
        <div className="space-y-2">
          <Label htmlFor="announcement-title">
            Title
          </Label>

          <Input
            id="announcement-title"
            name="title"
            value={title}
            onChange={(event) =>
              setTitle(event.target.value)
            }
            placeholder="Enter announcement title"
            minLength={2}
            maxLength={120}
            required
            readOnly={pending}
            className="h-11 border-border shadow-none"
          />

          <p className="text-right text-xs text-muted-foreground">
            {title.length}/120
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="announcement-body">
            Message
          </Label>

          <Textarea
            id="announcement-body"
            name="body"
            value={body}
            onChange={(event) =>
              setBody(event.target.value)
            }
            placeholder="Write your announcement..."
            minLength={1}
            maxLength={5000}
            rows={8}
            required
            readOnly={pending}
            className="min-h-44 resize-y border-border
            p-4 leading-7 shadow-none"
          />

          <p className="text-right text-xs text-muted-foreground">
            {body.length}/5000
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="announcement-audience">
            Audience
          </Label>

          <Select
            value={courseId}
            onValueChange={(value) => {
              if (value !== null) setCourseId(value);
            }}
            disabled={pending}
          >
            <SelectTrigger
              id="announcement-audience"
              className="h-11 w-full shadow-none"
            >
              <SelectValue placeholder="Select audience" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="everyone">
                All students
              </SelectItem>

              {courses.map((course) => (
                <SelectItem
                  key={course.id}
                  value={course.id}
                >
                  {course.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <input
            type="hidden"
            name="courseId"
            value={
              courseId === "everyone" ? "" : courseId
            }
          />
        </div>

        <div
          className="flex items-center justify-between
          gap-5 rounded-lg bg-muted/50 p-4"
        >
          <div>
            <Label htmlFor="announcement-email">
              Send email notification
            </Label>

            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              Email students who have enabled
              announcement notifications.
            </p>
          </div>

          <Switch
            id="announcement-email"
            checked={sendEmail}
            onCheckedChange={setSendEmail}
            disabled={pending}
            className="shrink-0 data-[state=checked]:bg-primary"
          />

          {sendEmail && (
            <input
              type="hidden"
              name="email"
              value="on"
            />
          )}
        </div>

        {state && "error" in state && (
          <p role="alert" className="text-sm text-red-700">
            {state.error}
          </p>
        )}

        {state && "ok" in state && (
          <p role="status" className="text-sm text-foreground">
            {state.ok}
          </p>
        )}

        <div
          className="flex justify-end border-t
          border-border pt-5"
        >
          <Button
            type="submit"
            disabled={
              pending ||
              title.trim().length < 2 ||
              !body.trim()
            }
            className="h-11 bg-primary px-6 text-primary-foreground
            shadow-none hover:bg-primary/90"
          >
            {pending
              ? "Publishing..."
              : "Publish announcement"}
          </Button>
        </div>
      </form>
    </section>
  );
}