"use client"

import { useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { UploadCloud, FileCheck2 } from "lucide-react"

import { useFileUpload } from "@/hooks/use-file-upload"
import { cn } from "@/lib/utils"

import UploadProgress from "./upload-progress"

interface FileUploadProps {
  slug: string
  lessonId: string
  checking?: boolean
  accept?: string
}

export default function FileUpload({
  slug,
  lessonId,
  checking = false,
  accept,
}: FileUploadProps) {
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)

  const [dragging, setDragging] = useState(false)
  const [localError, setLocalError] = useState("")
  const [success, setSuccess] = useState(false)

  const {
    progress,
    error,
    fileName,
    isUploading,
    isChecking,
    uploadFile,
    cancelUpload,
    resetUpload,
  } = useFileUpload({
    slug,
    lessonId,
    checking,
  })

  async function handleUpload(file?: File) {
    if (!file || isUploading) return

    setLocalError("")
    setSuccess(false)
    resetUpload()

    if (file.size === 0) {
      setLocalError("Empty files cannot be uploaded.")
      return
    }

    try {
      const uploaded = await uploadFile(file)

      if (uploaded) {
        setSuccess(true)
        router.refresh()
      }
    } catch {
      setLocalError("Unable to upload this file.")
    } finally {
      if (inputRef.current) {
        inputRef.current.value = ""
      }
    }
  }

  return (
    <div className="space-y-4">
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        disabled={isUploading}
        className="hidden"
        onChange={(event) =>
          void handleUpload(event.target.files?.[0])
        }
      />

      <button
        type="button"
        disabled={isUploading}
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
            setLocalError("Upload one file at a time.")
            return
          }

          void handleUpload(event.dataTransfer.files[0])
        }}
        className={cn(
          "flex min-h-40 w-full flex-col items-center justify-center rounded-xl border border-dashed px-5 py-7 text-center",
          dragging
            ? "border-border bg-muted"
            : "border-input bg-muted/50 hover:bg-muted/50",
          isUploading && "cursor-not-allowed opacity-60"
        )}
      >
        <UploadCloud
          className="size-7 text-foreground"
          strokeWidth={1.6}
        />

        <span className="mt-3 text-sm font-medium text-foreground">
          Choose a file or drop it here
        </span>

        <span className="mt-1 text-xs text-muted-foreground">
          Upload a supporting document for this lesson.
        </span>
      </button>

      {isUploading && (
        <UploadProgress
          fileName={fileName || "Uploading file"}
          progress={progress}
          onCancel={cancelUpload}
        />
      )}

      {success && !isUploading && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-lg bg-muted p-3 text-sm text-foreground"
        >
          <FileCheck2 className="size-4" />
          File uploaded successfully.
        </div>
      )}

      {isChecking && (
        <p role="status" className="text-xs text-muted-foreground">
          Checking uploaded resources...
        </p>
      )}

      {(localError || error) && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
        >
          {localError || error}
        </p>
      )}
    </div>
  )
}