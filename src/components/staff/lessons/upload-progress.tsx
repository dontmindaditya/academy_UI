import { FileUp, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

import { formatFileSize } from "@/lib/utils"

interface UploadProgressProps {
  fileName: string
  progress: number
  uploadedBytes?: number
  totalBytes?: number
  onCancel?: () => void
}

export default function UploadProgress({
  fileName,
  progress,
  uploadedBytes,
  totalBytes,
  onCancel,
}: UploadProgressProps) {
  const percentage = Number.isFinite(progress)
    ? Math.min(100, Math.max(0, Math.round(progress)))
    : 0

  return (
    <div className="space-y-3 rounded-lg border border-border bg-card p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="shrink-0 rounded-lg bg-muted p-2">
            <FileUp className="size-5 text-foreground" />
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-foreground">
              {fileName}
            </p>

            {typeof uploadedBytes === "number" &&
              typeof totalBytes === "number" && (
                <p className="mt-1 text-xs text-muted-foreground">
                  {formatFileSize(uploadedBytes)} of{" "}
                  {formatFileSize(totalBytes)}
                </p>
              )}
          </div>
        </div>

        {onCancel && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Cancel upload"
            onClick={onCancel}
            className="size-8 shrink-0 text-muted-foreground hover:text-red-600"
          >
            <X className="size-4" />
          </Button>
        )}
      </div>

      <div className="flex items-center gap-3">
        <Progress
          value={percentage}
          aria-label="Upload progress"
          className="h-1.5 flex-1 bg-muted [&>div]:bg-primary"
        />

        <span className="min-w-10 text-right text-xs font-medium tabular-nums text-muted-foreground">
          {percentage}%
        </span>
      </div>
    </div>
  )
}