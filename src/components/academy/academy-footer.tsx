import Link from "next/link";
import { Mail } from "lucide-react";

import AcademyLogo from "./academy-logo";

interface AcademyFooterProps {
  academyName: string;
  logoId?: string | null;
  footerText?: string | null;
  supportEmail?: string | null;
  signedIn: boolean;
  signupsOpen: boolean;
  showAbout?: boolean;
  showFaq?: boolean;
  showPlatformCredit?: boolean;
  platformName?: string;
}

export default function AcademyFooter({
  academyName,
  logoId,
  footerText,
  supportEmail,
  signedIn,
  signupsOpen,
  showAbout = true,
  showFaq = true,
  showPlatformCredit,
  platformName,
}: AcademyFooterProps) {
  const year = 2026;

  return (
    <footer className="border-t border-border bg-background">
      <div
        className="mx-auto max-w-[1440px] px-5
        py-12 md:px-8 lg:px-12"
      >
        <div
          className="grid gap-10 sm:grid-cols-2
          lg:grid-cols-[2fr_1fr_1fr_1fr]"
        >
          <div className="space-y-5">
            <AcademyLogo
              name={academyName}
              logoId={logoId}
            />

            {footerText && (
              <p
                className="max-w-sm whitespace-pre-line
                text-sm leading-6 text-muted-foreground"
              >
                {footerText}
              </p>
            )}

            {supportEmail && (
              <a
                href={`mailto:${supportEmail}`}
                className="inline-flex max-w-full items-center
                gap-2 break-all text-sm text-foreground"
              >
                <Mail className="size-4 shrink-0" />
                {supportEmail}
              </a>
            )}
          </div>

          <nav
            aria-label="Academy links"
            className="flex flex-col gap-4 text-sm text-muted-foreground"
          >
            <h3 className="font-semibold text-foreground">
              Academy
            </h3>

            <Link href="/#courses">Courses</Link>

            {showAbout && (
              <Link href="/#about">About us</Link>
            )}

            {showFaq && (
              <Link href="/#faq">FAQs</Link>
            )}
          </nav>

          <nav
            aria-label="Account links"
            className="flex flex-col gap-4 text-sm text-muted-foreground"
          >
            <h3 className="font-semibold text-foreground">
              Account
            </h3>

            {signedIn ? (
              <>
                <Link href="/learn">My learning</Link>
                <Link href="/account">My account</Link>
                <Link href="/news">Announcements</Link>
              </>
            ) : (
              <>
                <Link href="/login">Log in</Link>

                {signupsOpen && (
                  <Link href="/signup">Sign up</Link>
                )}

                <Link href="/forgot-password">
                  Forgot password
                </Link>
              </>
            )}
          </nav>

          <nav
            aria-label="Legal links"
            className="flex flex-col gap-4 text-sm text-muted-foreground"
          >
            <h3 className="font-semibold text-foreground">
              Legal
            </h3>

            <Link href="/terms">Terms of service</Link>
            <Link href="/privacy">Privacy policy</Link>
          </nav>
        </div>

        <div
          className="mt-12 flex flex-wrap justify-between
          gap-4 border-t border-border pt-6
          text-sm text-muted-foreground"
        >
          <p>
            © {year} {academyName}. All rights reserved.
          </p>

          {showPlatformCredit && platformName && (
            <p>Powered by {platformName}</p>
          )}
        </div>
      </div>
    </footer>
  );
}