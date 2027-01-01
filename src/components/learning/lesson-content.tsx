import type { ReactNode } from "react";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

interface LessonContentProps {
  title: string;
  body?: string | null;
  sectionTitle?: string | null;

  videoPlayer?: ReactNode;
  resources?: ReactNode;
  quiz?: ReactNode;
  discussions?: ReactNode;

  completion?: ReactNode;
  courseCompletion?: ReactNode;
  navigation?: ReactNode;

  resourceCount?: number;
  questionCount?: number;
}

export default function LessonContent({
  title,
  body,
  sectionTitle,
  videoPlayer,
  resources,
  quiz,
  discussions,
  completion,
  courseCompletion,
  navigation,
  resourceCount = 0,
  questionCount = 0,
}: LessonContentProps) {
  return (
    <article className="min-w-0 flex-1">
      {videoPlayer && (
        <div
          className="overflow-hidden rounded-lg
          bg-slate-950"
        >
          {videoPlayer}
        </div>
      )}

      <div className="py-7">
        <div
          className="flex flex-col justify-between
          gap-5 xl:flex-row xl:items-center"
        >
          <div className="min-w-0">
            {sectionTitle && (
              <p
                className="mb-2 text-sm font-medium
                text-foreground"
              >
                {sectionTitle}
              </p>
            )}

            <h1
              className="break-words text-2xl
              font-bold leading-tight tracking-tight
              text-foreground md:text-3xl"
            >
              {title}
            </h1>
          </div>

          {completion && (
            <div className="shrink-0">
              {completion}
            </div>
          )}
        </div>
      </div>

      <Tabs defaultValue="overview">
        <div className="overflow-x-auto border-b border-border">
          <TabsList
            className="h-auto min-w-max justify-start
            gap-6 rounded-none bg-transparent p-0"
          >
            <TabsTrigger
              value="overview"
              className="rounded-none border-0
              border-b-2 border-transparent px-0 py-4
              text-sm text-muted-foreground shadow-none
              data-[state=active]:border-border
              data-[state=active]:bg-transparent
              data-[state=active]:text-foreground
              data-[state=active]:shadow-none"
            >
              Overview
            </TabsTrigger>

            {resources && (
              <TabsTrigger
                value="resources"
                className="rounded-none border-0
                border-b-2 border-transparent px-0 py-4
                text-sm text-muted-foreground shadow-none
                data-[state=active]:border-border
                data-[state=active]:bg-transparent
                data-[state=active]:text-foreground
                data-[state=active]:shadow-none"
              >
                Resources

                {resourceCount > 0 && (
                  <span className="ml-1 text-xs">
                    ({resourceCount})
                  </span>
                )}
              </TabsTrigger>
            )}

            {quiz && (
              <TabsTrigger
                value="quiz"
                className="rounded-none border-0
                border-b-2 border-transparent px-0 py-4
                text-sm text-muted-foreground shadow-none
                data-[state=active]:border-border
                data-[state=active]:bg-transparent
                data-[state=active]:text-foreground
                data-[state=active]:shadow-none"
              >
                Quiz
              </TabsTrigger>
            )}

            {discussions && (
              <TabsTrigger
                value="discussions"
                className="rounded-none border-0
                border-b-2 border-transparent px-0 py-4
                text-sm text-muted-foreground shadow-none
                data-[state=active]:border-border
                data-[state=active]:bg-transparent
                data-[state=active]:text-foreground
                data-[state=active]:shadow-none"
              >
                Q&A

                {questionCount > 0 && (
                  <span className="ml-1 text-xs">
                    ({questionCount})
                  </span>
                )}
              </TabsTrigger>
            )}
          </TabsList>
        </div>

        <TabsContent
          value="overview"
          className="mt-0 py-8"
        >
          {body?.trim() ? (
            <div
              className="max-w-3xl whitespace-pre-line
              break-words text-base leading-8
              text-foreground/90 [overflow-wrap:anywhere]"
            >
              {body}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              No additional lesson notes.
            </p>
          )}
        </TabsContent>

        {resources && (
          <TabsContent
            value="resources"
            className="mt-0 py-8"
          >
            {resources}
          </TabsContent>
        )}

        {quiz && (
          <TabsContent
            value="quiz"
            className="mt-0 py-8"
          >
            {quiz}
          </TabsContent>
        )}

        {discussions && (
          <TabsContent
            value="discussions"
            className="mt-0 py-8"
          >
            {discussions}
          </TabsContent>
        )}
      </Tabs>

      {courseCompletion && (
        <div className="mb-8">
          {courseCompletion}
        </div>
      )}

      {navigation}
    </article>
  );
}