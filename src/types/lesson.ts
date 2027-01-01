import type {
    LessonQuiz,
} from "./quiz";

import type {
    DiscussionQuestion,
} from "./discussion";

import type {
    DocumentFile,
    VideoStatus,
} from "./media";

import type {
    CourseCertificateState,
} from "./certificate";

export interface Lesson {
    id: string;
    title: string;
    body: string;

    seconds?: number | null;
}

export interface LessonSummary {
    id: string;
    title: string;
    seconds?: number | null;
}

export interface LessonSection {
    id: string;
    title: string;
    lessons: LessonSummary[];
}

export interface LessonCourse {
    id: string;
    slug: string;
    title: string;
}

export interface LessonNavigation {
    previousLesson: LessonSummary | null;
    nextLesson: LessonSummary | null;
}

export interface LessonPageData {
    lesson: Lesson;

    course: LessonCourse;

    parts: LessonSection[];

    completedLessonIds: string[];

    videoStatus: VideoStatus;

    coverId?: string | null;

    files: DocumentFile[];

    quiz: LessonQuiz | null;

    questions: DiscussionQuestion[];

    certificate: CourseCertificateState;
}

export interface ManagedLesson
    extends Lesson {
    published: boolean;

    sectionId: string;
    courseId: string;

    videoStatus: VideoStatus;
}

export interface CreateLessonInput {
    title: string;
}

export interface SaveLessonInput {
    title: string;
    body: string;
    published?: boolean;
}

export interface LessonCompletion {
    lessonId: string;
    done: boolean;
}

export interface LastLesson {
    id: string;
    title: string;

    courseSlug: string;
    courseTitle: string;
}

export interface LearningDay {
    day: string;
    seconds: number;
    lessons: number;
}