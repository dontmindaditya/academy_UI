export interface QuizQuestionData {
    id: string;
    prompt: string;
    options: string[];
    many: boolean;
}

export type StudentAnswers = Record<
    string,
    number[]
>;

export interface QuizPassedResult {
    score: number;
    total: number;
}

export interface QuizReviewAnswer {
    correct: number[];
    explanation?: string | null;
}

export type QuizReviewAnswers = Record<
    string,
    QuizReviewAnswer
>;

export interface QuizScore {
    score: number;
    total: number;
    passed: boolean;
}

interface BaseLessonQuiz {
    passPercent: number;
    questions: QuizQuestionData[];
}

export type LessonQuiz = BaseLessonQuiz &
    (
        | {
            passed: null;
            answers: null;
        }
        | {
            passed: QuizPassedResult;
            answers: QuizReviewAnswers | null;
        }
    );

export type QuizSubmissionResult =
    | {
        score: number;
        total: number;
        passed: true;
        wrong: string[];
        answers: QuizReviewAnswers | null;
    }
    | {
        score: number;
        total: number;
        passed: false;
        wrong: string[];
        answers: null;
    }
    | {
        error: string;
    };

export type AnswerQuizAction = (
    lessonId: string,
    answers: StudentAnswers
) => Promise<QuizSubmissionResult>;

export interface StaffQuizQuestion {
    id: string;

    prompt: string;
    options: string[];

    correct: number[];

    explanation: string;
}

export interface StaffQuiz {
    passPercent: number;
    questions: StaffQuizQuestion[];
}

export interface SaveQuizQuestionInput {
    prompt: string;
    options: string[];
    correct: number[];
    explanation: string;
}

export interface SavePassMarkInput {
    pass: number;
}

export interface QuizAttempt {
    lesson: string;
    score: number;
    total: number;
    passed: boolean;
    at: string;
}

export type QuizView =
    | "questions"
    | "result"
    | "review";