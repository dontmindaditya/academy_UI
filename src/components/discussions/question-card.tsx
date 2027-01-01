import {
  Avatar,
  AvatarFallback,
} from "@/components/ui/avatar";

import ReplyForm from "./reply-form";

import ReplyList, {
  AuthorRole,
  getInitials,
  formatDiscussionDate,
  type DiscussionAuthor,
  type ReplyWithActions,
} from "./reply-list";

import DeletePostDialog, {
  type DeletePostAction,
} from "./delete-post-dialog";

import type {
  DiscussionAction,
} from "./question-form";

export interface DiscussionQuestion {
  id: string;
  body: string;
  at: string;
  author: DiscussionAuthor;
  replies: ReplyWithActions[];
  answerQuestionAction: DiscussionAction;
  deleteAction?: DeletePostAction;
}

interface QuestionCardProps {
  question: DiscussionQuestion;
}

export default function QuestionCard({
  question,
}: QuestionCardProps) {
  return (
    <article className="py-7">
      <div className="flex items-start gap-3 sm:gap-4">
        <Avatar className="size-10 shrink-0">
          <AvatarFallback
            className="bg-muted text-sm
            font-semibold text-foreground"
          >
            {getInitials(question.author.name)}
          </AvatarFallback>
        </Avatar>

        <div className="min-w-0 flex-1">
          <header className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3
                  className="break-words text-sm
                  font-semibold text-foreground"
                >
                  {question.author.name}
                </h3>

                <AuthorRole role={question.author.role} />
              </div>

              <time
                dateTime={question.at}
                className="mt-1 block text-xs text-muted-foreground"
              >
                {formatDiscussionDate(question.at)}
              </time>
            </div>

            {question.deleteAction && (
              <DeletePostDialog
                kind="question"
                deleteAction={question.deleteAction}
              />
            )}
          </header>

          <p
            className="mt-3 whitespace-pre-wrap
            break-words text-sm leading-7
            text-foreground/90 [overflow-wrap:anywhere]"
          >
            {question.body}
          </p>

          <div className="mt-4">
            <ReplyForm
              answerQuestionAction={
                question.answerQuestionAction
              }
            />
          </div>

          {question.replies.length > 0 && (
            <div className="mt-6">
              <p className="text-xs font-medium text-muted-foreground">
                {question.replies.length}{" "}
                {question.replies.length === 1
                  ? "reply"
                  : "replies"}
              </p>

              <ReplyList replies={question.replies} />
            </div>
          )}
        </div>
      </div>
    </article>
  );
}