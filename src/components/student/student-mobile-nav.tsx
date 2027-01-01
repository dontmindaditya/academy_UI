"use client"

import { useState } from "react"
import { Menu } from "lucide-react"

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

import { Button } from "@/components/ui/button"

import StudentSidebar from "./student-sidebar"

import type { ComponentProps } from "react"

type StudentMobileNavProps = Omit<
  ComponentProps<typeof StudentSidebar>,
  "mobile" | "onNavigate"
>

export default function StudentMobileNav(
  props: StudentMobileNavProps
) {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Open navigation"
          className="size-9 shrink-0 text-foreground/90 hover:bg-muted lg:hidden"
        >
          <Menu className="size-5" strokeWidth={1.8} />
        </Button>
      </SheetTrigger>

      <SheetContent
        side="left"
        className="w-[min(85vw,300px)] gap-0 border-border bg-card p-0"
      >
        <SheetHeader className="sr-only">
          <SheetTitle>Student navigation</SheetTitle>

          <SheetDescription>
            Access your courses, announcements and account.
          </SheetDescription>
        </SheetHeader>

        <StudentSidebar
          {...props}
          mobile
          onNavigate={() => setOpen(false)}
        />
      </SheetContent>
    </Sheet>
  )
}