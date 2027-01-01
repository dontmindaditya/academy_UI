export const COURSE_LEVELS = [
    {
        value: "all",
        label: "All levels",
        description:
            "Suitable for learners of any experience level.",
    },
    {
        value: "beginner",
        label: "Beginner",
        description:
            "Suitable for learners starting from the basics.",
    },
    {
        value: "intermediate",
        label: "Intermediate",
        description:
            "Suitable for learners with some prior knowledge.",
    },
    {
        value: "advanced",
        label: "Advanced",
        description:
            "Suitable for experienced learners.",
    },
] as const;

export type CourseLevel =
    (typeof COURSE_LEVELS)[number]["value"];

export const COURSE_LEVEL_LABELS: Record<
    CourseLevel,
    string
> = {
    all: "All levels",
    beginner: "Beginner",
    intermediate: "Intermediate",
    advanced: "Advanced",
};

export const COURSE_LEVEL_COLORS: Record<
    CourseLevel,
    string
> = {
    all: "bg-muted text-foreground/90",
    beginner: "bg-muted text-foreground",
    intermediate: "bg-muted text-foreground",
    advanced: "bg-muted text-foreground",
};

export function isCourseLevel(
    value: string
): value is CourseLevel {
    return COURSE_LEVELS.some(
        (level) => level.value === value
    );
}

export function getCourseLevelLabel(
    level: CourseLevel
): string {
    return COURSE_LEVEL_LABELS[level];
}