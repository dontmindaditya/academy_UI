"use client";

import {
  ArrowLeft,
  Check,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import type {
  QuizQuestionData,
} from "./quiz-question";

export interface QuizReviewAnswer {
  correct: number[];
  explanation?: string | null;
}

export type QuizReviewAnswers = Record<
  string,
  QuizReviewAnswer
>;

interface QuizReviewProps {
  questions: QuizQuestionData[];
  submittedAnswers: Record<string, number[]>;
  answers: QuizReviewAnswers;
  passed: boolean;
  onBack: () => void;
}

export default function QuizReview({
  questions,
  submittedAnswers,
  answers,
  passed,
  onBack,
}: QuizReviewProps) {
  if (!passed) return null;

  return (
    <section className="space-y-7">
      <div
        className="flex flex-wrap items-center
        justify-between gap-4"
      >
        <div>
          <h2
            className="text-2xl font-semibold
            tracking-tight text-foreground"
          >
            Review answers
          </h2>

          <p className="mt-2 text-sm text-muted-foreground">
            Review the correct answers and explanations.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={onBack}
        >
          <ArrowLeft className="size-4" />
          Back to results
        </Button>
      </div>

      <div className="divide-y divide-border">
        {questions.map((question, questionIndex) => {
          const review = answers[question.id];

          if (!review) return null;

          const selected =
            submittedAnswers[question.id] ?? [];

          return (
            <article
              key={question.id}
              className="space-y-5 py-7"
            >
              <div>
                <p className="text-xs font-medium text-muted-foreground">
                  Question {questionIndex + 1}
                </p>

                <h3
                  className="mt-2 whitespace-pre-line
                  break-words text-lg font-semibold
                  leading-7 text-foreground"
                >
                  {question.prompt}
                </h3>
              </div>

              <ul className="space-y-3">
                {question.options.map((option, index) => {
                  const correct =
                    review.correct.includes(index);

                  const chosen =
                    selected.includes(index);

                  const wrong = chosen && !correct;

                  return (
                    <li
                      key={index}
                      className={`flex items-start
                      justify-between gap-4 rounded-lg
                      border p-4 ${correct
                          ? "border-border bg-muted"
                          : wrong
                            ? "border-red-200 bg-red-50"
                            : "border-border bg-card"
                        }`}
                    >
                      <div className="min-w-0">
                        <div
                          className="flex items-start
                          gap-3 text-sm"
                        >
                          <span className="font-medium text-muted-foreground">
                            {String.fromCharCode(
                              65 + index
                            )}.
                          </span>

                          <span
                            className="break-words
                            leading-6 text-foreground
                            [overflow-wrap:anywhere]"
                          >
                            {option}
                          </span>
                        </div>

                        {(chosen || correct) && (
                          <p
                            className={`mt-2 text-xs
                            font-medium ${wrong
                                ? "text-red-700"
                                : "text-foreground"
                              }`}
                          >
                            {chosen && correct
                              ? "Your answer · Correct"
                              : correct
                                ? "Correct answer"
                                : "Your answer"}
                          </p>
                        )}
                      </div>

                      {correct && (
                        <Check
                          aria-label="Correct answer"
                          className="size-5 shrink-0
                          text-foreground"
                        />
                      )}

                      {wrong && (
                        <X
                          aria-label="Incorrect answer"
                          className="size-5 shrink-0
                          text-red-600"
                        />
                      )}
                    </li>
                  );
                })}
              </ul>

              {review.explanation && (
                <div className="rounded-lg bg-muted/50 p-5">
                  <p className="text-sm font-semibold text-foreground">
                    Explanation
                  </p>

                  <p
                    className="mt-2 whitespace-pre-line
                    break-words text-sm leading-7
                    text-muted-foreground"
                  >
                    {review.explanation}
                  </p>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}