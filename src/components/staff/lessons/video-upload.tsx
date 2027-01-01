"use client"

import { useRef, useState } from "react"
import { Film, RefreshCw, Trash2, UploadCloud } from "lucide-react"

import { useVideoUpload } from "@/hooks/use-video-upload"

import ConfirmDialog from "@/components/shared/confirm-dialog"
import { Button } from "@/components/ui/button"

import UploadProgress from "./upload-progress"
import VideoStatus from "./video-status"

import { cn } from "@/lib/utils"

import type { ActionResult } from "@/types/action-result"

type VideoUploadOptions = Parameters<typeof useVideoUpload>[0]

interface VideoUploadProps {
  slug: string
  lessonId: string

  initialStatus?: VideoUploadOptions["initialStatus"]

  startUploadAction: VideoUploadOptions["startUploadAction"]
  checkVideoAction: VideoUploadOptions["checkVideoAction"]

  removeAction: () => Promise<ActionResult | void>

  canManage: boolean
}

export default function VideoUpload({
  slug,
  lessonId,
  initialStatus,
  startUploadAction,
  checkVideoAction,
  removeAction,
  canManage,
}: VideoUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const [dragging, setDragging] = useState(false)
  const [localError, setLocalError] = useState("")

  const {
    fileName,
    fileSize,
    uploadedBytes,
    progress,
    error,
    status,
    checking,
    isStarting,
    isUploading,
    isProcessing,
    isCancelled,
    isReady,
    uploadVideo,
    cancelUpload,
    resetUpload,
    refreshStatus,
  } = useVideoUpload({
    slug,
    lessonId,
    initialStatus,
    startUploadAction,
    checkVideoAction,
  })

  const busy = isStarting || isUploading

  const canUpload =
    canManage &&
    !busy &&
    !isProcessing &&
    !isReady &&
    status !== "uploading"

  async function handleVideo(file?: File) {
    if (!file || !canUpload) return

    setLocalError("")

    if (file.size === 0) {
      setLocalError("The selected video is empty.")
      return
    }

    if (!file.type.startsWith("video/")) {
      setLocalError("Please select a valid video file.")
      return
    }

    try {
      await uploadVideo(file)
    } catch {
      setLocalError("Unable to upload the video.")
    } finally {
      if (inputRef.current) {
        inputRef.current.value = ""
      }
    }
  }

  async function removeVideo() {
    const result = await removeAction()

    if (!result || "ok" in result) {
      resetUpload()
      await refreshStatus()
    }

    return result
  }

  return (
    <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <h2 className="font-semibold text-foreground">
            Lesson video
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Upload and manage the video for this lesson.
          </p>
        </div>

        <Film className="size-5 shrink-0 text-muted-foreground" />
      </div>

      <div className="space-y-4">
        <VideoStatus
          status={status ?? null}
          checking={checking}
        />

        <input
          ref={inputRef}
          type="file"
          accept="video/*"
          disabled={!canUpload}
          className="hidden"
          onChange={(event) =>
            void handleVideo(event.target.files?.[0])
          }
        />

        {canUpload && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            onDragOver={(event) => {
              event.preventDefault()
              setDragging(true)
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(event) => {
              event.preventDefault()
              setDragging(false)

              if (event.dataTransfer.files.length !== 1) {
                setLocalError("Upload one video at a time.")
                return
              }

              void handleVideo(event.dataTransfer.files[0])
            }}
            className={cn(
              "flex min-h-48 w-full flex-col items-center justify-center rounded-xl border border-dashed px-5 py-8",
              dragging
                ? "border-border bg-muted"
                : "border-input bg-muted/50 hover:bg-muted/50"
            )}
          >
            <UploadCloud
              className="size-8 text-foreground"
              strokeWidth={1.5}
            />

            <span className="mt-4 text-sm font-medium text-foreground">
              Upload lesson video
            </span>

            <span className="mt-1 text-xs text-muted-foreground">
              Choose a video or drag it here
            </span>
          </button>
        )}

        {busy && (
          <UploadProgress
            fileName={fileName || "Preparing video"}
            progress={progress}
            uploadedBytes={uploadedBytes}
            totalBytes={fileSize ?? undefined}
            onCancel={isUploading ? cancelUpload : undefined}
          />
        )}

        {isProcessing && (
          <p className="text-xs leading-5 text-muted-foreground">
            Processing continues on the server. The video status
            will refresh automatically.
          </p>
        )}

        {isCancelled && (
          <p className="text-sm text-muted-foreground">
            Video upload cancelled.
          </p>
        )}

        {(error || localError) && (
          <p
            role="alert"
            className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
          >
            {localError || error}
          </p>
        )}

        {status && !busy && (
          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="button"
              variant="outline"
              disabled={checking}
              onClick={() => void refreshStatus()}
            >
              <RefreshCw
                className={cn(
                  "size-4",
                  checking && "animate-spin"
                )}
              />

              Refresh status
            </Button>

            {canManage && (
              <ConfirmDialog
                title="Remove lesson video?"
                description="This will remove the current video from the lesson. Students will lose access to it."
                confirmText="Remove video"
                pendingText="Removing..."
                destructive
                confirmAction={removeVideo}
                trigger={
                  <Button
                    variant="ghost"
                    className="text-red-600 hover:bg-red-50 hover:text-red-700"
                  >
                    <Trash2 className="size-4" />
                    Remove video
                  </Button>
                }
              />
            )}
          </div>
        )}
      </div>
    </section>
  )
}