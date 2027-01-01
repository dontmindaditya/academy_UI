export type ActionSuccess = {
    ok: string;
};

export type ActionError = {
    error: string;
};

export type ActionResult =
    | ActionSuccess
    | ActionError;

export type ActionState = ActionResult | null;

export type FormAction = (
    previous: ActionState,
    formData: FormData
) => Promise<ActionResult>;

export type RedirectFormAction = (
    previous: ActionState,
    formData: FormData
) => Promise<ActionError | void>;

export type CallAction<
    TArgs extends unknown[] = [],
    TResult = ActionResult,
> = (
    ...args: TArgs
) => Promise<TResult>;

export type RedirectAction<
    TArgs extends unknown[] = [],
> = (
    ...args: TArgs
) => Promise<ActionError | void>;

export type VoidAction<
    TArgs extends unknown[] = [],
> = (
    ...args: TArgs
) => Promise<void>;

export type ActionResponse<T> =
    | T
    | ActionError;

export interface Pagination {
    page: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
}

export interface CursorPagination {
    before?: string | null;
    nextCursor?: string | null;
}

export interface PaginatedResult<T> {
    items: T[];
    page: number;
    hasNextPage: boolean;
    total?: number;
}

export interface CursorResult<T> {
    items: T[];
    nextCursor?: string | null;
}

export function isActionError(
    result: unknown
): result is ActionError {
    return (
        typeof result === "object" &&
        result !== null &&
        "error" in result &&
        typeof result.error === "string"
    );
}

export function isActionSuccess(
    result: unknown
): result is ActionSuccess {
    return (
        typeof result === "object" &&
        result !== null &&
        "ok" in result &&
        typeof result.ok === "string"
    );
}