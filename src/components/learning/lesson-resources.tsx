"use client";

import { useState } from "react";

import {
  FileText,
  ChevronDown,
  Paperclip,
} from "lucide-react";

import DocumentViewer, {
  type DocumentFile,
} from "@/components/documents/document-viewer";

import FileDownloadButton, {
  type DownloadAction,
} from "@/components/documents/file-download-button";

interface LessonResourcesProps {
  files: DocumentFile[];
  downloadAction: DownloadAction;
}

export default function LessonResources({
  files,
  downloadAction,
}: LessonResourcesProps) {
  const [selectedFileId, setSelectedFileId] =
    useState<string | null>(null);

  function toggleFile(fileId: string) {
    setSelectedFileId((current) =>
      current === fileId ? null : fileId
    );
  }

  if (files.length === 0) {
    return (
      <div
        className="flex flex-col items-center
        justify-center rounded-lg bg-muted/50
        px-5 py-12 text-center"
      >
        <Paperclip
          aria-hidden="true"
          className="mb-4 size-8 text-muted-foreground"
        />

        <h3 className="font-medium text-foreground">
          No resources available
        </h3>

        <p className="mt-2 text-sm text-muted-foreground">
          There are no attachments for this lesson.
        </p>
      </div>
    );
  }

  return (
    <section className="space-y-6">
      <div>
        <h2
          className="text-2xl font-semibold
          tracking-tight text-foreground"
        >
          Lesson resources
        </h2>

        <p className="mt-2 text-sm text-muted-foreground">
          {files.length}{" "}
          {files.length === 1
            ? "attachment"
            : "attachments"}
        </p>
      </div>

      <div className="space-y-3">
        {files.map((file) => {
          const expanded = selectedFileId === file.id;
          const previewAvailable = file.pages.length > 0;

          return (
            <div
              key={file.id}
              className="overflow-hidden rounded-lg
              border border-border bg-card"
            >
              <div
                className="flex flex-wrap items-center
                justify-between gap-4 p-4"
              >
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <div
                    className="flex size-10 shrink-0
                    items-center justify-center
                    rounded-md bg-muted"
                  >
                    <FileText
                      className="size-5 text-foreground"
                    />
                  </div>

                  <div className="min-w-0">
                    <h3
                      className="break-words text-sm
                      font-medium text-foreground
                      [overflow-wrap:anywhere]"
                    >
                      {file.name}
                    </h3>

                    {previewAvailable && (
                      <p className="mt-1 text-xs text-muted-foreground">
                        {file.pages.length}{" "}
                        {file.pages.length === 1
                          ? "page"
                          : "pages"}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {previewAvailable && (
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={`document-${file.id}`}
                      onClick={() => toggleFile(file.id)}
                      className="inline-flex items-center
                      gap-2 text-sm font-medium
                      text-foreground hover:underline"
                    >
                      {expanded ? "Close" : "Preview"}

                      <ChevronDown
                        className={`size-4 ${expanded ? "rotate-180" : ""
                          }`}
                      />
                    </button>
                  )}

                  {!expanded && file.downloadAllowed && (
                    <FileDownloadButton
                      fileId={file.id}
                      downloadAction={downloadAction}
                      allowed={file.downloadAllowed}
                      compact
                    />
                  )}

                  {!previewAvailable &&
                    !file.downloadAllowed && (
                      <span className="text-xs text-muted-foreground">
                        Preview unavailable
                      </span>
                    )}
                </div>
              </div>

              {expanded && previewAvailable && (
                <div
                  id={`document-${file.id}`}
                  className="border-t border-border"
                >
                  <DocumentViewer
                    file={file}
                    downloadAction={downloadAction}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}