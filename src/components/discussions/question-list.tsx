import { MessageSquare } from "lucide-react";

import QuestionCard, {
  type DiscussionQuestion,
} from "./question-card";

import QuestionForm, {
  type DiscussionAction,
} from "./question-form";

interface QuestionListProps {
  questions: DiscussionQuestion[];
  askQuestionAction: DiscussionAction;
}

export default function QuestionList({
  questions,
  askQuestionAction,
}: QuestionListProps) {
  return (
    <section
      id="discussions"
      aria-labelledby="discussion-title"
      className="space-y-8"
    >
      <div>
        <div className="flex items-center gap-3">
          <h2
            id="discussion-title"
            className="text-2xl font-semibold
            tracking-tight text-foreground"
          >
            Questions & answers
          </h2>

          <span
            className="rounded-md bg-muted
            px-2.5 py-1 text-xs font-medium
            text-muted-foreground"
          >
            {questions.length}
          </span>
        </div>

        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Ask a question about this lesson or join
          an existing discussion.
        </p>
      </div>

      <QuestionForm
        askQuestionAction={askQuestionAction}
      />

      {questions.length === 0 ? (
        <div
          className="flex flex-col items-center
          justify-center rounded-lg bg-muted/50
          px-5 py-12 text-center"
        >
          <MessageSquare
            aria-hidden="true"
            className="mb-4 size-8 text-muted-foreground"
          />

          <h3 className="font-medium text-foreground">
            No questions yet
          </h3>

          <p className="mt-2 text-sm text-muted-foreground">
            Be the first to ask a question about this lesson.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-border border-t border-border">
          {questions.map((question) => (
            <QuestionCard
              key={question.id}
              question={question}
            />
          ))}
        </div>
      )}
    </section>
  );
}