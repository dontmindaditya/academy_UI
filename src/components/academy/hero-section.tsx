import Link from "next/link";
import Image from "next/image";

import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";

import FeaturedCourse, {
  type FeaturedCourseData,
} from "./featured-course";

interface HeroSectionProps {
  academyName: string;
  heroTitle?: string | null;
  heroBody?: string | null;
  heroImageId?: string | null;
  featuredCourse?: FeaturedCourseData | null;
}

export default function HeroSection({
  academyName,
  heroTitle,
  heroBody,
  heroImageId,
  featuredCourse,
}: HeroSectionProps) {
  const hasMedia = Boolean(featuredCourse || heroImageId);

  return (
    <section
      className="mx-auto max-w-[1440px] px-5 py-8
      md:px-8 md:py-12 lg:px-12"
    >
      <div
        className={`grid items-center gap-10 ${hasMedia
          ? "lg:grid-cols-[0.85fr_1.15fr]"
          : "grid-cols-1"
          }`}
      >
        <div className="max-w-2xl space-y-7">
          <p
            className="text-xs font-semibold uppercase
            tracking-[0.25em] text-foreground/90"
          >
            {academyName}
          </p>

          <h1
            className="text-balance text-5xl font-bold
            leading-[1.02] tracking-[-0.055em]
            text-foreground sm:text-6xl xl:text-7xl"
          >
            {heroTitle || "Sharpen your practice."}
          </h1>

          <p
            className="max-w-xl whitespace-pre-line text-base
            leading-relaxed text-muted-foreground sm:text-lg lg:text-xl"
          >
            {heroBody ||
              "Explore in-depth courses and develop practical skills at your own pace."}
          </p>

          <Button
            asChild
            size="lg"
            className="h-13 rounded-md bg-primary px-7
            text-base font-semibold text-primary-foreground
            transition-colors hover:bg-primary"
          >
            <Link href="#courses">
              Explore courses
              <ArrowUpRight className="size-5" />
            </Link>
          </Button>
        </div>

        {featuredCourse ? (
          <FeaturedCourse
            course={featuredCourse}
            heroImageId={heroImageId}
          />
        ) : heroImageId ? (
          <div className="relative aspect-video overflow-hidden rounded-lg">
            <Image
              src={`/brand/${encodeURIComponent(heroImageId)}`}
              alt={academyName}
              fill
              priority
              unoptimized
              className="object-cover"
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}