"use client";

import {
  useRef,
  useState,
  useTransition,
} from "react";

import { useRouter } from "next/navigation";

import {
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import QuizQuestion, {
  type QuizQuestionData,
} from "./quiz-question";

import QuizProgress from "./quiz-progress";
import QuizSubmit from "./quiz-submit";

import QuizResult, {
  type QuizScore,
} from "./quiz-result";

import QuizReview, {
  type QuizReviewAnswers,
} from "./quiz-review";

export type StudentAnswers = Record<
  string,
  number[]
>;

export interface LessonQuiz {
  passPercent: number;

  questions: QuizQuestionData[];

  passed: {
    score: number;
    total: number;
  } | null;

  answers: QuizReviewAnswers | null;
}

export type QuizSubmissionResult =
  | {
    score: number;
    total: number;
    passed: boolean;
    wrong: string[];
    answers: QuizReviewAnswers | null;
  }
  | {
    error: string;
  };

interface QuizContainerProps {
  lessonId: string;
  quiz: LessonQuiz;

  answerQuizAction: (
    lessonId: string,
    answers: StudentAnswers
  ) => Promise<QuizSubmissionResult>;
}

function QuizSession({
  lessonId,
  quiz,
  answerQuizAction,
}: QuizContainerProps) {
  const router = useRouter();

  const headingRef = useRef<HTMLDivElement>(null);

  const submitting = useRef(false);

  const [questionIndex, setQuestionIndex] =
    useState(0);

  const [answers, setAnswers] =
    useState<StudentAnswers>({});

  const [pending, startTransition] = useTransition();

  const [error, setError] = useState("");

  const [reviewing, setReviewing] =
    useState(false);

  const [result, setResult] =
    useState<QuizScore | null>(
      quiz.passed
        ? {
          score: quiz.passed.score,
          total: quiz.passed.total,
          passed: true,
        }
        : null
    );

  const [reviewAnswers, setReviewAnswers] =
    useState<QuizReviewAnswers | null>(
      quiz.passed ? quiz.answers : null
    );

  const questions = quiz.questions;

  const total = questions.length;

  const currentQuestion = questions[questionIndex];

  const answeredCount = questions.filter(
    (question) =>
      (answers[question.id]?.length ?? 0) > 0
  ).length;

  function updateAnswer(
    questionId: string,
    selected: number[]
  ) {
    if (pending || result) return;

    setAnswers((previous) => ({
      ...previous,
      [questionId]: selected,
    }));

    setError("");
  }

  function changeQuestion(index: number) {
    if (
      pending ||
      index < 0 ||
      index >= total
    ) {
      return;
    }

    setQuestionIndex(index);

    headingRef.current?.focus({
      preventScroll: true,
    });
  }

  function submitQuiz() {
    if (
      submitting.current ||
      pending ||
      result ||
      answeredCount === 0
    ) {
      return;
    }

    submitting.current = true;

    setError("");

    const payload: StudentAnswers = {};

    for (const question of questions) {
      payload[question.id] = [
        ...(answers[question.id] ?? []),
      ];
    }

    startTransition(async () => {
      try {
        const response = await answerQuizAction(
          lessonId,
          payload
        );

        if ("error" in response) {
          setError(response.error);
          return;
        }

        setResult({
          score: response.score,
          total: response.total,
          passed: response.passed,
        });

        setReviewAnswers(
          response.passed
            ? response.answers
            : null
        );

        if (response.passed) {
          router.refresh();
        }
      } catch {
        setError(
          "Unable to submit your quiz. Please check your connection."
        );
      } finally {
        submitting.current = false;
      }
    });
  }

  function retryQuiz() {
    if (result?.passed) return;

    setAnswers({});
    setQuestionIndex(0);
    setReviewAnswers(null);
    setResult(null);
    setReviewing(false);
    setError("");
  }

  if (total === 0) {
    return (
      <div
        className="rounded-lg border
        border-border bg-muted/50
        px-6 py-12 text-center"
      >
        <h3 className="font-medium text-foreground">
          Quiz unavailable
        </h3>

        <p className="mt-2 text-sm text-muted-foreground">
          There are no questions available for this lesson.
        </p>
      </div>
    );
  }

  if (
    reviewing &&
    result?.passed &&
    reviewAnswers
  ) {
    return (
      <QuizReview
        questions={questions}
        submittedAnswers={answers}
        answers={reviewAnswers}
        passed={result.passed}
        onBack={() => setReviewing(false)}
      />
    );
  }

  if (result) {
    return (
      <QuizResult
        result={result}
        passPercent={quiz.passPercent}
        canReview={
          result.passed &&
          reviewAnswers !== null &&
          Object.keys(reviewAnswers).length > 0
        }
        onRetry={retryQuiz}
        onReview={() => setReviewing(true)}
      />
    );
  }

  return (
    <section
      aria-labelledby="lesson-quiz-title"
      className="space-y-7"
    >
      <header>
        <div
          className="flex flex-wrap items-start
          justify-between gap-4"
        >
          <div>
            <h2
              id="lesson-quiz-title"
              className="text-2xl font-semibold
              tracking-tight text-foreground"
            >
              Lesson quiz
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              {total}{" "}
              {total === 1 ? "question" : "questions"}

              {" · "}

              {quiz.passPercent}% required to pass
            </p>
          </div>
        </div>
      </header>

      <QuizProgress
        current={questionIndex + 1}
        total={total}
        answered={answeredCount}
      />

      <nav
        aria-label="Quiz questions"
        className="flex flex-wrap gap-2"
      >
        {questions.map((question, index) => {
          const answered =
            (answers[question.id]?.length ?? 0) > 0;

          const current = index === questionIndex;

          return (
            <button
              key={question.id}
              type="button"
              disabled={pending}
              aria-current={current ? "step" : undefined}
              aria-label={`Question ${index + 1}, ${answered ? "answered" : "unanswered"
                }`}
              onClick={() => changeQuestion(index)}
              className={`flex size-10 items-center
              justify-center rounded-md border
              text-sm font-medium
              focus-visible:outline-2
              focus-visible:outline-offset-2
              focus-visible:outline-[#09090B] ${current
                  ? "border-border bg-primary text-primary-foreground"
                  : answered
                    ? "border-border bg-muted text-foreground"
                    : "border-border bg-card text-muted-foreground hover:bg-muted/50"
                }`}
            >
              {index + 1}
            </button>
          );
        })}
      </nav>

      <div
        ref={headingRef}
        tabIndex={-1}
        className="rounded-xl border border-border
        bg-card p-5 outline-none md:p-8"
      >
        <QuizQuestion
          key={currentQuestion.id}
          question={currentQuestion}
          selected={answers[currentQuestion.id] ?? []}
          disabled={pending}
          onAnswerChange={(selected) =>
            updateAnswer(
              currentQuestion.id,
              selected
            )
          }
        />
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-lg bg-red-50
          p-4 text-sm leading-6 text-red-700"
        >
          {error}
        </p>
      )}

      <div
        className="flex flex-wrap items-center
        justify-between gap-3"
      >
        <Button
          type="button"
          variant="outline"
          disabled={questionIndex === 0 || pending}
          onClick={() =>
            changeQuestion(questionIndex - 1)
          }
          className="h-11 px-5 shadow-none"
        >
          <ArrowLeft className="size-4" />
          Previous
        </Button>

        {questionIndex < total - 1 ? (
          <Button
            type="button"
            disabled={pending}
            onClick={() =>
              changeQuestion(questionIndex + 1)
            }
            className="h-11 bg-primary text-primary-foreground shadow-none
            hover:bg-primary"
          >
            Next question
            <ArrowRight className="size-4" />
          </Button>
        ) : (
          <QuizSubmit
            answered={answeredCount}
            total={total}
            pending={pending}
            onSubmit={submitQuiz}
          />
        )}
      </div>

      <p className="text-xs leading-5 text-muted-foreground">
        You can attempt this quiz up to 10 times per hour.
      </p>
    </section>
  );
}

export default function QuizContainer(
  props: QuizContainerProps
) {
  return (
    <QuizSession
      key={props.lessonId}
      {...props}
    />
  );
}