"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { ImagePlus, X } from "lucide-react"

import ActionForm from "@/components/shared/action-form"
import { Button } from "@/components/ui/button"

import {
  IMAGE_ACCEPT,
  validateImage,
} from "@/constants/upload-limits"

import type { FormAction } from "@/types/action-result"

interface CourseCoverUploadProps {
  cover?: string | null
  title: string
  action: FormAction
}

export default function CourseCoverUpload({
  cover,
  title,
  action,
}: CourseCoverUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [error, setError] = useState("")

  useEffect(() => {
    if (!file) return

    const url = URL.createObjectURL(file)

    setPreview(url)

    return () => URL.revokeObjectURL(url)
  }, [file])

  function handleFileChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const selected = event.target.files?.[0]

    if (!selected) return

    const validationError = validateImage(selected)

    if (validationError) {
      setError(validationError)
      event.target.value = ""
      setFile(null)
      setPreview(null)
      return
    }

    setError("")
    setFile(selected)
  }

  function clearSelection() {
    setFile(null)
    setPreview(null)
    setError("")

    if (inputRef.current) {
      inputRef.current.value = ""
    }
  }

  const uploadAction: FormAction = async (previous, data) => {
    if (!file) {
      return { error: "Select a cover image." }
    }

    data.set("file", file)

    const result = await action(previous, data)

    if (result && "ok" in result) {
      clearSelection()
    }

    return result
  }

  const image = preview ?? cover

  return (
    <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
      <h2 className="font-semibold text-foreground">
        Cover image
      </h2>

      <p className="mt-1 text-sm text-muted-foreground">
        This image appears in the course catalogue.
      </p>

      <ActionForm
        action={uploadAction}
        submit="Save cover"
        pendingText="Uploading..."
        disabled={!file}
        className="mt-5 space-y-4"
      >
        <div className="relative aspect-video overflow-hidden rounded-lg border border-border bg-muted/50">
          {image ? (
            <Image
              src={image}
              alt={`${title} course cover`}
              fill
              unoptimized
              className="object-cover"
            />
          ) : (
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted-foreground hover:bg-muted"
            >
              <ImagePlus className="size-7" />

              <span className="text-sm">
                Choose a cover image
              </span>
            </button>
          )}

          {file && (
            <button
              type="button"
              aria-label="Discard selected image"
              onClick={clearSelection}
              className="absolute right-3 top-3 rounded-full border bg-card p-1.5 text-foreground/90"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        <input
          ref={inputRef}
          type="file"
          name="file"
          accept={IMAGE_ACCEPT}
          onChange={handleFileChange}
          className="hidden"
        />

        <div className="flex flex-wrap items-center gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => inputRef.current?.click()}
          >
            <ImagePlus className="size-4" />
            {image ? "Change image" : "Select image"}
          </Button>

          <span className="break-all text-xs text-muted-foreground">
            {file?.name ?? "PNG, JPG or WebP · Under 4 MB"}
          </span>
        </div>

        <p className="text-xs text-muted-foreground">
          Recommended dimensions 1280 × 720 pixels.
        </p>

        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}
      </ActionForm>
    </section>
  )
}