"use client";

import QuizOptions from "./quiz-options";

export interface QuizQuestionData {
  id: string;
  prompt: string;
  options: string[];
  many: boolean;
}

interface QuizQuestionProps {
  question: QuizQuestionData;
  selected: number[];
  disabled?: boolean;
  onAnswerChange: (selected: number[]) => void;
}

export default function QuizQuestion({
  question,
  selected,
  disabled = false,
  onAnswerChange,
}: QuizQuestionProps) {
  return (
    <fieldset
      disabled={disabled}
      className="min-w-0 space-y-6"
    >
      <legend
        className="w-full whitespace-pre-line
        break-words text-xl font-semibold
        leading-8 tracking-tight text-foreground
        sm:text-2xl sm:leading-9
        [overflow-wrap:anywhere]"
      >
        {question.prompt}
      </legend>

      <p className="text-sm text-muted-foreground">
        {question.many
          ? "Select all answers that apply."
          : "Select one answer."}
      </p>

      <QuizOptions
        questionId={question.id}
        options={question.options}
        many={question.many}
        selected={selected}
        disabled={disabled}
        onChange={onAnswerChange}
      />
    </fieldset>
  );
}