import Link from "next/link";
import { ArrowUpRight, UserRound } from "lucide-react";

import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/shared/theme-toggle";

import AcademyLogo from "./academy-logo";
import MobileNavigation from "./mobile-navigation";

interface AcademyHeaderProps {
  academyName: string;
  logoId?: string | null;
  signedIn: boolean;
  signupsOpen: boolean;
  showAbout?: boolean;
  showFaq?: boolean;
}

export default function AcademyHeader({
  academyName,
  logoId,
  signedIn,
  signupsOpen,
  showAbout = true,
  showFaq = true,
}: AcademyHeaderProps) {
  const navigation = [
    { label: "Courses", href: "/#courses" },
    ...(showAbout
      ? [{ label: "About", href: "/#about" }]
      : []),
    ...(showFaq
      ? [{ label: "FAQs", href: "/#faq" }]
      : []),
  ];

  return (
    <header
      className="sticky top-0 z-50 w-full border-b border-border
      bg-background/90 backdrop-blur-md"
    >
      <div
        className="mx-auto flex h-16 max-w-[1280px] items-center
        justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        <AcademyLogo
          name={academyName}
          logoId={logoId}
        />

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 lg:flex"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground
              transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />

          {signedIn ? (
            <>
              <Link
                href="/account"
                className="flex items-center gap-2 rounded-md px-3 py-2 text-sm
                font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                <UserRound className="size-4" />
                Account
              </Link>

              <Button
                asChild
                className="h-9 rounded-md bg-primary px-4
                text-primary-foreground hover:bg-primary/90"
              >
                <Link href="/learn">
                  My learning
                  <ArrowUpRight className="size-4" />
                </Link>
              </Button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground
                transition-colors hover:bg-accent hover:text-foreground"
              >
                Log in
              </Link>

              {signupsOpen && (
                <Button
                  asChild
                  className="h-9 rounded-md bg-primary px-4
                  text-primary-foreground hover:bg-primary/90"
                >
                  <Link href="/signup">
                    Get started
                    <ArrowUpRight className="size-4" />
                  </Link>
                </Button>
              )}
            </>
          )}
        </div>

        <MobileNavigation
          academyName={academyName}
          signedIn={signedIn}
          signupsOpen={signupsOpen}
          showAbout={showAbout}
          showFaq={showFaq}
        />
      </div>
    </header>
  );
}