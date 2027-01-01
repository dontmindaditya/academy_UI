import { calculateProgress } from "@/lib/utils";

export { calculateProgress };

export default calculateProgress;

export interface ProgressDetails {
    completed: number;
    total: number;
    remaining: number;
    percentage: number;
    isCompleted: boolean;
    isStarted: boolean;
}

export function getProgressDetails(
    completed: number,
    total: number
): ProgressDetails {
    const safeTotal = Number.isFinite(total)
        ? Math.max(0, Math.floor(total))
        : 0;

    const safeCompleted = Number.isFinite(completed)
        ? Math.min(
            Math.max(0, Math.floor(completed)),
            safeTotal
        )
        : 0;

    return {
        completed: safeCompleted,

        total: safeTotal,

        remaining: Math.max(
            0,
            safeTotal - safeCompleted
        ),

        percentage: calculateProgress(
            safeCompleted,
            safeTotal
        ),

        isCompleted:
            safeTotal > 0 &&
            safeCompleted === safeTotal,

        isStarted: safeCompleted > 0,
    };
}

export function getRemainingLessons(
    completed: number,
    total: number
): number {
    return getProgressDetails(
        completed,
        total
    ).remaining;
}

export function getProgressLabel(
    completed: number,
    total: number
): string {
    const progress = getProgressDetails(
        completed,
        total
    );

    if (progress.isCompleted) {
        return "Completed";
    }

    if (!progress.isStarted) {
        return "Not started";
    }

    return "In progress";
}

export function calculateVideoProgress(
    currentTime: number,
    duration: number
): number {
    return calculateProgress(
        currentTime,
        duration
    );
}

export function calculateQuizPercentage(
    score: number,
    total: number
): number {
    if (
        !Number.isFinite(score) ||
        !Number.isFinite(total) ||
        total <= 0
    ) {
        return 0;
    }

    return Math.min(
        100,
        Math.max(
            0,
            Math.round((score / total) * 100)
        )
    );
}