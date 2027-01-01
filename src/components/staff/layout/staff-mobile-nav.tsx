"use client"

import { useState } from "react"
import { Menu } from "lucide-react"

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetDescription,
} from "@/components/ui/sheet"

import { Button } from "@/components/ui/button"

import StaffSidebar from "./staff-sidebar"

import type { ComponentProps } from "react"

type StaffMobileNavProps = Omit<
  ComponentProps<typeof StaffSidebar>,
  "mobile" | "onNavigate"
>

export default function StaffMobileNav(
  props: StaffMobileNavProps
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
          className="size-9 text-foreground/90 lg:hidden"
        >
          <Menu className="size-5" />
        </Button>
      </SheetTrigger>

      <SheetContent
        side="left"
        className="w-[min(85vw,300px)] gap-0 border-border bg-card p-0"
      >
        <SheetHeader className="sr-only">
          <SheetTitle>Staff navigation</SheetTitle>

          <SheetDescription>
            Navigate between academy management pages.
          </SheetDescription>
        </SheetHeader>

        <StaffSidebar
          {...props}
          mobile
          onNavigate={() => setOpen(false)}
        />
      </SheetContent>
    </Sheet>
  )
}