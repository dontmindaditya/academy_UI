import Image from "next/image";

interface AboutSectionProps {
  title?: string | null;
  body?: string | null;
  imageId?: string | null;
}

export default function AboutSection({
  title,
  body,
  imageId,
}: AboutSectionProps) {
  if (!body) return null;

  return (
    <section
      id="about"
      className="scroll-mt-20 bg-background"
    >
      <div
        className="mx-auto max-w-[1440px] px-5 py-16
        md:px-8 md:py-24 lg:px-12"
      >
        <div
          className={`grid items-center gap-12 ${imageId ? "lg:grid-cols-2" : "grid-cols-1"
            }`}
        >
          {imageId && (
            <div
              className="relative aspect-[4/3] overflow-hidden
              rounded-xl bg-slate-200"
            >
              <Image
                src={`/brand/${encodeURIComponent(imageId)}`}
                alt={title || "About the academy"}
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          )}

          <div className="max-w-2xl space-y-6">
            <p
              className="text-xs font-semibold uppercase
              tracking-[0.22em] text-foreground"
            >
              About us
            </p>

            <h2
              className="text-3xl font-bold leading-tight
              tracking-tight text-foreground md:text-5xl"
            >
              {title || "About the academy"}
            </h2>

            <p
              className="whitespace-pre-line text-base
              leading-8 text-muted-foreground md:text-lg"
            >
              {body}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}