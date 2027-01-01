import Image from "next/image";
import Link from "next/link";

interface AcademyLogoProps {
  name?: string;
  logoId?: string | null;
  className?: string;
}

export default function AcademyLogo({
  name = "ScholarOak Academy",
  logoId,
  className = "",
}: AcademyLogoProps) {
  return (
    <Link
      href="/"
      aria-label={`${name} homepage`}
      className={`inline-flex items-center gap-3 ${className}`}
    >
      {logoId ? (
        <Image
          src={`/brand/${encodeURIComponent(logoId)}`}
          alt={name}
          width={200}
          height={60}
          className="h-10 w-auto object-contain md:h-12"
          unoptimized
        />
      ) : (
        <span className="text-xl font-bold tracking-tight text-foreground md:text-2xl">
          {name}
        </span>
      )}
    </Link>
  );
}