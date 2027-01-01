"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import AnnouncementEditor from "./announcement-editor";
import type { AnnouncementCourse } from "@/types/announcement";
import type { FormAction } from "@/types/action-result";

interface MobileAnnouncementDrawerProps {
  courses: AnnouncementCourse[];
  publishAction: FormAction;
}

export default function MobileAnnouncementDrawer({
  courses,
  publishAction,
}: MobileAnnouncementDrawerProps) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button type="button" className="h-9 shrink-0 xl:hidden">
          <Plus className="size-4" aria-hidden="true" />
          <span>New announcement</span>
        </Button>
      </SheetTrigger>

      <SheetContent
        side="bottom"
        className="max-h-[90dvh] overflow-y-auto rounded-t-2xl border-t border-border bg-card p-5"
      >
        <SheetHeader className="sr-only">
          <SheetTitle>Publish announcement</SheetTitle>
          <SheetDescription>
            Create and publish a new announcement for students.
          </SheetDescription>
        </SheetHeader>

        <div className="pt-1">
          <AnnouncementEditor
            courses={courses}
            publishAction={publishAction}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
}
