import {
  FileText,
  ExternalLink,
  Trash2,
  FolderOpen,
} from "lucide-react"

import { Button } from "@/components/ui/button"

import ConfirmDialog from "@/components/shared/confirm-dialog"
import StatusBadge from "@/components/shared/status-badge"

import DownloadSettings from "./download-settings"
import FileUpload from "./file-upload"

import { formatFileSize } from "@/lib/utils"

import type { StaffLessonFile } from "@/types/media"
import type { ActionResult } from "@/types/action-result"

interface FileManagerProps {
  slug: string
  lessonId: string
  files: StaffLessonFile[]
  canManage: boolean

  removeAction: (
    fileId: string
  ) => Promise<ActionResult | void>

  downloadAction: (
    fileId: string,
    enabled: boolean
  ) => Promise<ActionResult | void>
}

export default function FileManager({
  slug,
  lessonId,
  files,
  canManage,
  removeAction,
  downloadAction,
}: FileManagerProps) {
  const checking = files.some(
    (file) => file.status === "checking"
  )

  return (
    <section className="rounded-xl border border-border bg-card">
      <div className="border-b border-border p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-semibold text-foreground">
            Lesson resources
          </h2>

          <span className="rounded-md bg-muted px-2.5 py-1 text-xs text-muted-foreground">
            {files.length} {files.length === 1 ? "file" : "files"}
          </span>
        </div>

        <p className="mt-1 text-sm text-muted-foreground">
          Manage documents and supporting learning materials.
        </p>
      </div>

      <div className="space-y-5 p-5 sm:p-6">
        {canManage && (
          <FileUpload
            slug={slug}
            lessonId={lessonId}
            checking={checking}
          />
        )}

        {files.length === 0 ? (
          <div className="py-8 text-center">
            <FolderOpen
              className="mx-auto size-8 text-slate-300"
              strokeWidth={1.5}
            />

            <p className="mt-3 text-sm font-medium text-foreground/90">
              No resources attached
            </p>

            <p className="mt-1 text-xs text-muted-foreground">
              Uploaded lesson resources will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {files.map((file) => (
              <div
                key={file.id}
                className="space-y-4 rounded-lg border border-border p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-start gap-3">
                    <div className="shrink-0 rounded-lg bg-muted p-2.5">
                      <FileText className="size-5 text-foreground" />
                    </div>

                    <div className="min-w-0">
                      <p className="break-all text-sm font-medium text-foreground">
                        {file.name}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        {typeof file.size === "number" && (
                          <span className="text-xs text-muted-foreground">
                            {formatFileSize(file.size)}
                          </span>
                        )}

                        <StatusBadge status={file.status} />
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1">
                    {file.status === "ready" && (
                      <a
                        href={`/a/${encodeURIComponent(slug)}/files/${encodeURIComponent(file.id)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${file.name}`}
                        className="rounded-md p-2 text-muted-foreground hover:bg-muted"
                      >
                        <ExternalLink className="size-4" />
                      </a>
                    )}

                    {canManage && (
                      <ConfirmDialog
                        title="Remove resource?"
                        description={`Remove “${file.name}” from this lesson? Students will no longer have access through this lesson.`}
                        confirmText="Remove file"
                        pendingText="Removing..."
                        destructive
                        confirmAction={removeAction.bind(null, file.id)}
                        trigger={
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label={`Remove ${file.name}`}
                            className="size-8 text-muted-foreground hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 className="size-4" />
                          </Button>
                        }
                      />
                    )}
                  </div>
                </div>

                {file.status === "ready" && canManage && (
                  <div className="border-t border-border pt-4">
                    <DownloadSettings
                      fileId={file.id}
                      enabled={file.downloadAllowed}
                      action={downloadAction.bind(null, file.id)}
                    />
                  </div>
                )}

                {file.status === "checking" && (
                  <p className="text-xs text-muted-foreground">
                    This file is being checked before it becomes available.
                  </p>
                )}

                {file.status === "blocked" && (
                  <p className="text-xs text-red-600">
                    This file failed its security checks and is unavailable.
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}