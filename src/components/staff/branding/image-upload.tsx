"use client";

import Image from "next/image";

import {
  useActionState,
  useRef,
  useState,
} from "react";

import { useRouter } from "next/navigation";

import {
  ImagePlus,
  Trash2,
  Upload,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import ConfirmDialog from "@/components/shared/confirm-dialog";

import {
  IMAGE_ACCEPT,
  validateImage,
} from "@/constants/upload-limits";

import type {
  BrandImageKind,
} from "@/types/branding";

import type {
  ActionResult,
  FormAction,
} from "@/types/action-result";

interface ImageUploadProps {
  slug: string;

  kind: BrandImageKind;

  imageId?: string | null;

  uploadAction: FormAction;

  removeAction: (
    kind: BrandImageKind
  ) => Promise<ActionResult | void>;
}

const imageLabels: Record<BrandImageKind, string> = {
  logo: "Academy logo",
  icon: "Website icon",
  cover: "Homepage cover",
  about: "About section image",
};

const imageDescriptions: Record<
  BrandImageKind,
  string
> = {
  logo: "Displayed in your website header and footer.",
  icon: "Displayed in the browser tab.",
  cover: "Displayed in the homepage hero section.",
  about: "Displayed alongside your academy description.",
};

export default function ImageUpload({
  slug,
  kind,
  imageId,
  uploadAction,
  removeAction,
}: ImageUploadProps) {
  const router = useRouter();

  const inputRef = useRef<HTMLInputElement>(null);

  const [fileName, setFileName] = useState("");

  const [validationError, setValidationError] =
    useState("");

  const [state, formAction, pending] = useActionState(
    async (
      previous: ActionResult | null,
      formData: FormData
    ): Promise<ActionResult> => {
      const file = formData.get("file");

      if (!(file instanceof File)) {
        return {
          error: "Select an image to upload.",
        };
      }

      const error = validateImage(file);

      if (error) {
        return { error };
      }

      try {
        const result = await uploadAction(
          previous,
          formData
        );

        if ("ok" in result) {
          setFileName("");
          setValidationError("");

          if (inputRef.current) {
            inputRef.current.value = "";
          }

          router.refresh();
        } else {
          setFileName("");
        }

        return result;
      } catch {
        setFileName("");

        return {
          error: "Unable to upload this image.",
        };
      }
    },
    null
  );

  function handleSelect(file?: File) {
    setValidationError("");
    setFileName("");

    if (!file) return;

    const error = validateImage(file);

    if (error) {
      setValidationError(error);

      if (inputRef.current) {
        inputRef.current.value = "";
      }

      return;
    }

    setFileName(file.name);
  }

  const imageUrl = imageId
    ? `/a/${encodeURIComponent(slug)}/assets/${encodeURIComponent(
      imageId
    )}`
    : null;

  return (
    <section
      className="rounded-xl border border-border
      bg-card p-5"
    >
      <header>
        <h3 className="text-base font-semibold text-foreground">
          {imageLabels[kind]}
        </h3>

        <p className="mt-1 text-sm leading-6 text-muted-foreground">
          {imageDescriptions[kind]}
        </p>
      </header>

      <div
        className="relative mt-5 flex h-40
        items-center justify-center overflow-hidden
        rounded-lg border border-dashed
        border-input bg-muted/50"
      >
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={imageLabels[kind]}
            fill
            unoptimized
            sizes="(max-width: 768px) 100vw, 40vw"
            className={
              kind === "logo" || kind === "icon"
                ? "object-contain p-6"
                : "object-cover"
            }
          />
        ) : (
          <div className="text-center">
            <ImagePlus
              className="mx-auto size-8 text-muted-foreground"
            />

            <p className="mt-2 text-sm text-muted-foreground">
              No image uploaded
            </p>
          </div>
        )}
      </div>

      <form action={formAction} className="mt-5 space-y-4">
        <input
          type="hidden"
          name="kind"
          value={kind}
        />

        <input
          ref={inputRef}
          id={`image-${kind}`}
          name="file"
          type="file"
          accept={IMAGE_ACCEPT}
          disabled={pending}
          onChange={(event) =>
            handleSelect(event.target.files?.[0])
          }
          className="sr-only"
          aria-label={`Choose ${imageLabels[kind]}`}
        />

        <div className="flex flex-wrap items-center gap-3">
          <Button
            type="button"
            variant="outline"
            disabled={pending}
            onClick={() => inputRef.current?.click()}
            className="shadow-none"
          >
            <ImagePlus className="size-4" />
            Choose image
          </Button>

          {fileName && (
            <Button
              type="submit"
              disabled={pending}
              className="bg-primary text-primary-foreground
              shadow-none hover:bg-primary/90"
            >
              <Upload className="size-4" />

              {pending ? "Uploading..." : "Upload"}
            </Button>
          )}

          {imageId && (
            <ConfirmDialog
              title={`Remove ${imageLabels[kind].toLowerCase()}?`}
              description="This image will be removed from your academy."
              confirmText="Remove image"
              destructive
              confirmAction={removeAction.bind(
                null,
                kind
              )}
              trigger={
                <Button
                  type="button"
                  variant="ghost"
                  disabled={pending}
                  className="text-red-600
                  hover:bg-red-50 hover:text-red-700"
                >
                  <Trash2 className="size-4" />
                  Remove
                </Button>
              }
            />
          )}
        </div>

        {fileName && (
          <p className="break-all text-sm text-muted-foreground">
            {fileName}
          </p>
        )}

        <p className="text-xs text-muted-foreground">
          PNG, JPG or WebP · Under 4 MB
        </p>

        {validationError && (
          <p role="alert" className="text-sm text-red-700">
            {validationError}
          </p>
        )}

        {!validationError &&
          !fileName &&
          state &&
          "error" in state && (
            <p role="alert" className="text-sm text-red-700">
              {state.error}
            </p>
          )}

        {!fileName && state && "ok" in state && (
          <p role="status" className="text-sm text-foreground">
            {state.ok}
          </p>
        )}
      </form>
    </section>
  );
}