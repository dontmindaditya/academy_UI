"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

interface MobileNavigationProps {
  signedIn: boolean;
  signupsOpen: boolean;
  academyName: string;
  showAbout?: boolean;
  showFaq?: boolean;
}

export default function MobileNavigation({
  signedIn,
  signupsOpen,
  academyName,
  showAbout = true,
  showFaq = true,
}: MobileNavigationProps) {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Courses", href: "/#courses" },
    ...(showAbout
      ? [{ label: "About", href: "/#about" }]
      : []),
    ...(showFaq
      ? [{ label: "FAQs", href: "/#faq" }]
      : []),
    ...(signedIn
      ? [
        { label: "My learning", href: "/learn" },
        { label: "Announcements", href: "/news" },
        { label: "My account", href: "/account" },
      ]
      : []),
  ];

  return (
    <div className="lg:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Open navigation"
          >
            <Menu className="size-6" />
          </Button>
        </SheetTrigger>

        <SheetContent
          side="right"
          className="w-[85vw] max-w-sm bg-card"
        >
          <SheetHeader className="border-b border-border pb-5">
            <SheetTitle className="text-left text-xl font-bold">
              {academyName}
            </SheetTitle>
          </SheetHeader>

          <nav
            aria-label="Mobile navigation"
            className="flex flex-col gap-2 px-5 py-6"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-3 text-base font-medium
                text-foreground/90 transition-colors hover:bg-muted
                hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {!signedIn && (
            <div className="flex flex-col gap-3 px-5">
              <Button variant="outline" asChild>
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                >
                  Log in
                </Link>
              </Button>

              {signupsOpen && (
                <Button
                  asChild
                  className="bg-primary text-primary-foreground hover:bg-primary"
                >
                  <Link
                    href="/signup"
                    onClick={() => setOpen(false)}
                  >
                    Sign up
                    <ArrowUpRight className="size-4" />
                  </Link>
                </Button>
              )}
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}