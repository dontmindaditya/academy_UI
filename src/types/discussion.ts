import type {
    Role,
} from "@/lib/permissions";

import type {
    ActionResult,
    FormAction,
} from "./action-result";

export type DiscussionKind =
    | "question"
    | "reply";

export interface DiscussionAuthor {
    id: string;
    name: string;
    role: Role;
}

export interface DiscussionReply {
    id: string;
    body: string;
    at: string;
    author: DiscussionAuthor;
}

export interface DiscussionQuestion {
    id: string;
    body: string;
    at: string;

    author: DiscussionAuthor;

    replies: DiscussionReply[];
}

export type DiscussionAction = FormAction;

export type DiscussionResult = ActionResult;

export type DeletePostAction = () => Promise<
    ActionResult | void
>;

export interface ReplyWithActions
    extends DiscussionReply {
    deleteAction?: DeletePostAction;
}

export interface QuestionWithActions {
    id: string;
    body: string;
    at: string;

    author: DiscussionAuthor;

    replies: ReplyWithActions[];

    answerQuestionAction: DiscussionAction;

    deleteAction?: DeletePostAction;
}

export interface StaffQuestion
    extends DiscussionQuestion {
    courseTitle?: string;
    lessonTitle?: string;
    answered?: boolean;
}

export interface DiscussionFormData {
    body: string;
}

export interface DiscussionSearchParams {
    view?: "all";
    page?: string;
}