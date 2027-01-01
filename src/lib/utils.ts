import {
    clsx,
    type ClassValue,
} from "clsx";

import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function clamp(
    value: number,
    min: number,
    max: number
): number {
    return Math.min(
        Math.max(value, min),
        max
    );
}

export function getInitials(
    name: string
): string {
    return (
        name
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map((word) => word.charAt(0))
            .join("")
            .toUpperCase() || "?"
    );
}

export function capitalize(
    value: string
): string {
    if (!value) return "";

    return (
        value.charAt(0).toUpperCase() +
        value.slice(1)
    );
}

export function formatLabel(
    value: string
): string {
    return value
        .trim()
        .replace(/[_-]+/g, " ")
        .replace(/\b\w/g, (character) =>
            character.toUpperCase()
        );
}

export function truncateText(
    value: string,
    maxLength = 100
): string {
    if (maxLength <= 0) return "";

    if (value.length <= maxLength) {
        return value;
    }

    return `${value.slice(0, maxLength).trimEnd()}…`;
}

export function calculateProgress(
    completed: number,
    total: number
): number {
    if (
        !Number.isFinite(completed) ||
        !Number.isFinite(total) ||
        total <= 0
    ) {
        return 0;
    }

    return clamp(
        Math.floor((completed / total) * 100),
        0,
        100
    );
}

export function formatDuration(
    seconds: number
): string {
    if (!Number.isFinite(seconds) || seconds <= 0) {
        return "0 min";
    }

    const totalMinutes = Math.ceil(seconds / 60);

    const hours = Math.floor(totalMinutes / 60);

    const minutes = totalMinutes % 60;

    if (hours === 0) {
        return `${minutes} min`;
    }

    if (minutes === 0) {
        return `${hours}h`;
    }

    return `${hours}h ${minutes}m`;
}

export function formatVideoTime(
    seconds: number
): string {
    if (!Number.isFinite(seconds) || seconds < 0) {
        return "0:00";
    }

    const total = Math.floor(seconds);

    const hours = Math.floor(total / 3600);

    const minutes = Math.floor(
        (total % 3600) / 60
    );

    const remainingSeconds = String(
        total % 60
    ).padStart(2, "0");

    if (hours > 0) {
        return `${hours}:${String(minutes).padStart(
            2,
            "0"
        )}:${remainingSeconds}`;
    }

    return `${minutes}:${remainingSeconds}`;
}

export function formatFileSize(
    bytes: number
): string {
    if (!Number.isFinite(bytes) || bytes <= 0) {
        return "0 B";
    }

    const units = [
        "B",
        "KB",
        "MB",
        "GB",
        "TB",
    ];

    const index = Math.min(
        Math.max(
            0,
            Math.floor(
                Math.log(bytes) / Math.log(1024)
            )
        ),
        units.length - 1
    );

    const size = bytes / Math.pow(1024, index);

    return `${Number(size.toFixed(2))} ${units[index]}`;
}

export function formatDate(
    value: string | Date,
    locale = "en-GB"
): string {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return "Unavailable";
    }

    return new Intl.DateTimeFormat(locale, {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
    }).format(date);
}

export function formatDateTime(
    value: string | Date,
    locale = "en-GB"
): string {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return "Unavailable";
    }

    return new Intl.DateTimeFormat(locale, {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "UTC",
        timeZoneName: "short",
    }).format(date);
}

export function formatCurrency(
    amountCents: number,
    currency: string,
    locale = "en-IN"
): string {
    const amount = amountCents / 100;

    try {
        return new Intl.NumberFormat(locale, {
            style: "currency",
            currency: currency.toUpperCase(),
        }).format(amount);
    } catch {
        return `${currency.toUpperCase()} ${amount.toFixed(2)}`;
    }
}

export function safeNextPath(
    next: string | null | undefined,
    fallback = "/learn"
): string {
    if (
        !next ||
        !next.startsWith("/") ||
        next.startsWith("//") ||
        next.includes("\\")
    ) {
        return fallback;
    }

    try {
        const base = new URL("https://academy.invalid");

        const target = new URL(next, base);

        if (
            target.origin !== base.origin ||
            target.pathname.startsWith("//") ||
            target.pathname.startsWith("/api/")
        ) {
            return fallback;
        }

        return `${target.pathname}${target.search}${target.hash}`;
    } catch {
        return fallback;
    }
}

export function normalizeCertificateCode(
    code: string
): string {
    return code
        .trim()
        .replaceAll("-", "")
        .toUpperCase();
}

export function isValidCertificateCode(
    code: string
): boolean {
    return /^[A-Z2-9]{12}$/.test(
        normalizeCertificateCode(code)
    );
}

export function getBrandImageUrl(
    id: string
): string {
    return `/brand/${encodeURIComponent(id)}`;
}

export function getCourseCoverUrl(
    id: string
): string {
    return `/cover/${encodeURIComponent(id)}`;
}

export function getCourseUrl(
    slug: string
): string {
    return `/courses/${encodeURIComponent(slug)}`;
}

export function getLessonUrl(
    courseSlug: string,
    lessonId: string
): string {
    return `/learn/${encodeURIComponent(
        courseSlug
    )}/${encodeURIComponent(lessonId)}`;
}