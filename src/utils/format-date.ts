import {
    formatDate,
    formatDateTime,
} from "@/lib/utils";

export {
    formatDate,
    formatDateTime,
};

export default formatDate;

export type DateInput =
    | string
    | number
    | Date;

export function parseDate(
    value: DateInput
): Date | null {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return null;
    }

    return date;
}

export function formatLongDate(
    value: DateInput,
    locale = "en-GB"
): string {
    const date = parseDate(value);

    if (!date) return "—";

    return new Intl.DateTimeFormat(locale, {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
    }).format(date);
}

export function formatShortDate(
    value: DateInput,
    locale = "en-GB"
): string {
    const date = parseDate(value);

    if (!date) return "—";

    return new Intl.DateTimeFormat(locale, {
        day: "2-digit",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
    }).format(date);
}

export function formatTime(
    value: DateInput,
    locale = "en-GB",
    timeZone = "UTC"
): string {
    const date = parseDate(value);

    if (!date) return "—";

    return new Intl.DateTimeFormat(locale, {
        hour: "2-digit",
        minute: "2-digit",
        timeZone,
    }).format(date);
}

export function formatRelativeTime(
    value: DateInput,
    now: DateInput = new Date(),
    locale = "en"
): string {
    const date = parseDate(value);
    const currentDate = parseDate(now);

    if (!date || !currentDate) {
        return "—";
    }

    const difference =
        (date.getTime() - currentDate.getTime()) / 1000;

    const absoluteDifference = Math.abs(difference);

    if (absoluteDifference < 10) {
        return "Just now";
    }

    const formatter = new Intl.RelativeTimeFormat(
        locale,
        {
            numeric: "auto",
        }
    );

    const intervals: {
        unit: Intl.RelativeTimeFormatUnit;
        seconds: number;
    }[] = [
            {
                unit: "year",
                seconds: 31536000,
            },
            {
                unit: "month",
                seconds: 2592000,
            },
            {
                unit: "week",
                seconds: 604800,
            },
            {
                unit: "day",
                seconds: 86400,
            },
            {
                unit: "hour",
                seconds: 3600,
            },
            {
                unit: "minute",
                seconds: 60,
            },
            {
                unit: "second",
                seconds: 1,
            },
        ];

    for (const interval of intervals) {
        if (absoluteDifference >= interval.seconds) {
            return formatter.format(
                Math.trunc(
                    difference / interval.seconds
                ),
                interval.unit
            );
        }
    }

    return "Just now";
}

export function formatDateInput(
    value: DateInput
): string {
    const date = parseDate(value);

    if (!date) return "";

    return date.toISOString().slice(0, 10);
}

export function formatMonthYear(
    value: DateInput,
    locale = "en-GB"
): string {
    const date = parseDate(value);

    if (!date) return "—";

    return new Intl.DateTimeFormat(locale, {
        month: "long",
        year: "numeric",
        timeZone: "UTC",
    }).format(date);
}

export function isToday(
    value: DateInput,
    now: DateInput = new Date()
): boolean {
    const date = parseDate(value);
    const current = parseDate(now);

    if (!date || !current) return false;

    return (
        date.toISOString().slice(0, 10) ===
        current.toISOString().slice(0, 10)
    );
}

export function isExpired(
    value: DateInput | null | undefined,
    now: DateInput = new Date()
): boolean {
    if (value == null || value === "") {
        return false;
    }

    const date = parseDate(value);
    const current = parseDate(now);

    if (!date || !current) return false;

    return date.getTime() <= current.getTime();
}

export function formatAccessExpiry(
    value: DateInput | null | undefined
): string {
    if (value == null || value === "") {
        return "No expiry";
    }

    return formatLongDate(value);
}