import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";

import AcademyLogo from "@/components/academy/academy-logo";

interface AuthLayoutProps {
  children: ReactNode;
  academyName: string;
  logoId?: string | null;
  imageId?: string | null;
  loginMessage?: string | null;
}

export default function AuthLayout({
  children,
  academyName,
  logoId,
  imageId,
  loginMessage,
}: AuthLayoutProps) {
  return (
    <div className="min-h-dvh bg-card">
      <div
        className={`mx-auto grid min-h-dvh max-w-[1800px] ${imageId ? "lg:grid-cols-2" : "grid-cols-1"
          }`}
      >
        <div className="flex min-w-0 flex-col">
          <header className="px-6 py-7 md:px-12">
            <AcademyLogo
              name={academyName}
              logoId={logoId}
            />
          </header>

          <main
            className="flex flex-1 items-center justify-center
            px-6 py-12 md:px-12"
          >
            <div className="w-full max-w-[410px]">
              {children}
            </div>
          </main>

          <footer
            className="flex flex-wrap items-center justify-between
            gap-4 px-6 py-7 text-xs text-muted-foreground md:px-12"
          >
            <span>
              © 2026 {academyName}
            </span>

            <div className="flex gap-5">
              <Link
                href="/privacy"
                className="hover:text-foreground"
              >
                Privacy
              </Link>

              <Link
                href="/terms"
                className="hover:text-foreground"
              >
                Terms
              </Link>
            </div>
          </footer>
        </div>

        {imageId && (
          <aside className="hidden p-4 lg:block">
            <div
              className="relative h-full min-h-[600px]
              overflow-hidden rounded-xl bg-muted"
            >
              <Image
                src={`/brand/${encodeURIComponent(imageId)}`}
                alt=""
                fill
                priority
                unoptimized
                sizes="50vw"
                className="object-cover"
              />

              {loginMessage && (
                <div
                  className="absolute inset-x-0 bottom-0
                  bg-linear-to-t from-black/80 to-transparent
                  px-12 pb-14 pt-32"
                >
                  <p
                    className="max-w-lg whitespace-pre-line
                    text-3xl font-medium leading-tight
                    tracking-tight text-white"
                  >
                    {loginMessage}
                  </p>
                </div>
              )}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}