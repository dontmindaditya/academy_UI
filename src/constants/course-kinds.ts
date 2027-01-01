import {
    BookOpen,
    FileCode2,
    Wrench,
} from "lucide-react";

export const COURSE_KINDS = [
    {
        value: "course",
        label: "Course",
        plural: "Courses",
        description:
            "A structured collection of sections and lessons.",
        icon: BookOpen,
    },
    {
        value: "script",
        label: "Script",
        plural: "Scripts",
        description:
            "A script with supporting instructions and resources.",
        icon: FileCode2,
    },
    {
        value: "tool",
        label: "Tool",
        plural: "Tools",
        description:
            "A practical tool with instructions and resources.",
        icon: Wrench,
    },
] as const;

export type CourseKind =
    (typeof COURSE_KINDS)[number]["value"];

export const COURSE_KIND_LABELS: Record<
    CourseKind,
    string
> = {
    course: "Course",
    script: "Script",
    tool: "Tool",
};

export const COURSE_KIND_COLORS: Record<
    CourseKind,
    string
> = {
    course: "bg-muted text-foreground",
    script: "bg-muted text-foreground",
    tool: "bg-muted text-foreground",
};

export function isCourseKind(
    value: string
): value is CourseKind {
    return COURSE_KINDS.some(
        (kind) => kind.value === value
    );
}

export function getCourseKindLabel(
    kind: CourseKind
): string {
    return COURSE_KIND_LABELS[kind];
}

export function getCourseKindIcon(
    kind: CourseKind
) {
    return (
        COURSE_KINDS.find(
            (item) => item.value === kind
        )?.icon ?? BookOpen
    );
}