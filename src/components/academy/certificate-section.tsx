import Link from "next/link";

import {
  Award,
  Download,
  BadgeCheck,
  ArrowUpRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";

interface CertificateSectionProps {
  enabled: boolean;
  signedIn: boolean;
}

export default function CertificateSection({
  enabled,
  signedIn,
}: CertificateSectionProps) {
  if (!enabled) return null;

  const features = [
    {
      icon: Award,
      title: "Course completion",
      description:
        "Earn a certificate after completing an eligible course.",
    },
    {
      icon: BadgeCheck,
      title: "Public verification",
      description:
        "Share your unique certificate verification link.",
    },
    {
      icon: Download,
      title: "Downloadable PDF",
      description:
        "Keep a digital copy of your certificate.",
    },
  ];

  return (
    <section
      className="mx-auto max-w-[1440px] px-5 py-16
      md:px-8 md:py-24 lg:px-12"
    >
      <div className="grid gap-12 lg:grid-cols-2">
        <div className="space-y-6">
          <p
            className="text-xs font-semibold uppercase
            tracking-[0.2em] text-foreground"
          >
            Certificates
          </p>

          <h2
            className="max-w-lg text-4xl font-bold
            tracking-tight text-foreground md:text-5xl"
          >
            Show what you've learned.
          </h2>

          <p className="max-w-lg leading-7 text-muted-foreground">
            Complete eligible courses and share your
            achievements with employers and colleagues.
          </p>

          <Button
            asChild
            className="bg-primary text-primary-foreground
            hover:bg-primary"
          >
            <Link href={signedIn ? "/account" : "/#courses"}>
              {signedIn
                ? "My certificates"
                : "Explore courses"}

              <ArrowUpRight className="size-4" />
            </Link>
          </Button>
        </div>

        <div className="divide-y divide-border">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="flex items-start gap-5 py-6"
              >
                <div
                  className="flex size-12 shrink-0 items-center
                  justify-center rounded-lg bg-muted"
                >
                  <Icon className="size-6 text-foreground" />
                </div>

                <div>
                  <h3 className="font-semibold text-foreground">
                    {feature.title}
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}