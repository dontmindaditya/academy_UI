import {
    formatDuration,
    formatVideoTime,
} from "@/lib/utils";

export {
    formatDuration,
    formatVideoTime,
};

export default formatDuration;

export interface DurationDetails {
    hours: number;
    minutes: number;
    seconds: number;
    totalSeconds: number;
}

export function getDurationDetails(
    seconds: number
): DurationDetails {
    const totalSeconds = Number.isFinite(seconds)
        ? Math.max(0, Math.floor(seconds))
        : 0;

    return {
        hours: Math.floor(totalSeconds / 3600),

        minutes: Math.floor(
            (totalSeconds % 3600) / 60
        ),

        seconds: totalSeconds % 60,

        totalSeconds,
    };
}

export function formatFullDuration(
    seconds: number
): string {
    const duration = getDurationDetails(seconds);

    const parts: string[] = [];

    if (duration.hours > 0) {
        parts.push(
            `${duration.hours} ${duration.hours === 1 ? "hour" : "hours"
            }`
        );
    }

    if (duration.minutes > 0) {
        parts.push(
            `${duration.minutes} ${duration.minutes === 1 ? "minute" : "minutes"
            }`
        );
    }

    if (duration.seconds > 0) {
        parts.push(
            `${duration.seconds} ${duration.seconds === 1 ? "second" : "seconds"
            }`
        );
    }

    return parts.join(" ") || "0 seconds";
}

export function formatCompactDuration(
    seconds: number
): string {
    const duration = getDurationDetails(seconds);

    if (duration.hours > 0) {
        return duration.minutes > 0
            ? `${duration.hours}h ${duration.minutes}m`
            : `${duration.hours}h`;
    }

    if (duration.minutes > 0) {
        return duration.seconds > 0
            ? `${duration.minutes}m ${duration.seconds}s`
            : `${duration.minutes}m`;
    }

    return `${duration.seconds}s`;
}

export function formatLessonDuration(
    seconds: number
): string {
    const duration = getDurationDetails(seconds);

    const hours = String(
        duration.hours
    ).padStart(2, "0");

    const minutes = String(
        duration.minutes
    ).padStart(2, "0");

    const remainingSeconds = String(
        duration.seconds
    ).padStart(2, "0");

    if (duration.hours > 0) {
        return `${hours}:${minutes}:${remainingSeconds}`;
    }

    return `${minutes}:${remainingSeconds}`;
}

export function calculateTotalDuration(
    lessons: readonly {
        seconds?: number | null;
    }[]
): number {
    return lessons.reduce((total, lesson) => {
        const seconds = lesson.seconds ?? 0;

        if (
            !Number.isFinite(seconds) ||
            seconds < 0
        ) {
            return total;
        }

        return total + seconds;
    }, 0);
}

export function calculateRemainingDuration(
    totalSeconds: number,
    watchedSeconds: number
): number {
    if (
        !Number.isFinite(totalSeconds) ||
        !Number.isFinite(watchedSeconds)
    ) {
        return 0;
    }

    return Math.max(
        0,
        totalSeconds - Math.max(0, watchedSeconds)
    );
}