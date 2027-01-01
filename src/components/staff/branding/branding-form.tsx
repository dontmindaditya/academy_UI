"use client";

import {
  useActionState,
  useState,
} from "react";

import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

import ColorPicker from "./color-picker";
import FontSelector from "./font-selector";
import CornerSelector from "./corner-selector";
import HomepageEditor from "./homepage-editor";
import FAQEditor from "./faq-editor";
import BrandPreview from "./brand-preview";
import ImageUpload from "./image-upload";

import {
  BRAND_IMAGE_KINDS,
  MAX_FAQ_ITEMS,
  isValidBrandColor,
} from "@/constants/branding";

import type {
  AcademyBranding,
  AcademyImages,
  BrandImageKind,
} from "@/types/branding";

import type {
  ActionResult,
  FormAction,
} from "@/types/action-result";

interface BrandingFormProps {
  slug: string;

  academyName: string;

  initialBranding: AcademyBranding;

  images: AcademyImages;

  saveBrandingAction: FormAction;

  uploadImageAction: FormAction;

  removeImageAction: (
    kind: BrandImageKind
  ) => Promise<ActionResult | void>;
}

export default function BrandingForm({
  slug,
  academyName,
  initialBranding,
  images,
  saveBrandingAction,
  uploadImageAction,
  removeImageAction,
}: BrandingFormProps) {
  const router = useRouter();

  const [branding, setBranding] =
    useState<AcademyBranding>(() => ({
      ...initialBranding,

      faq: initialBranding.faq.map((item) => ({
        ...item,
      })),
    }));

  const [savedBranding, setSavedBranding] =
    useState<AcademyBranding>(initialBranding);

  const [state, formAction, pending] = useActionState(
    async (
      previous: ActionResult | null,
      formData: FormData
    ): Promise<ActionResult> => {
      if (
        !isValidBrandColor(branding.primaryColor) ||
        !isValidBrandColor(branding.shellColor)
      ) {
        return {
          error: "Enter valid HEX colours.",
        };
      }

      if (branding.faq.length > MAX_FAQ_ITEMS) {
        return {
          error: "You can add up to eight FAQs.",
        };
      }

      const incompleteFAQ = branding.faq.some(
        (item) =>
          !item.question.trim() ||
          !item.answer.trim()
      );

      if (incompleteFAQ) {
        return {
          error:
            "Complete every FAQ question and answer before saving.",
        };
      }

      try {
        const result = await saveBrandingAction(
          previous,
          formData
        );

        if ("ok" in result) {
          setSavedBranding({
            ...branding,

            faq: branding.faq.map((item) => ({
              ...item,
            })),
          });

          router.refresh();
        }

        return result;
      } catch {
        return {
          error:
            "Unable to save your branding. Please try again.",
        };
      }
    },
    null
  );

  function updateBranding<
    Key extends keyof AcademyBranding,
  >(
    key: Key,
    value: AcademyBranding[Key]
  ) {
    setBranding((previous) => ({
      ...previous,
      [key]: value,
    }));
  }

  function discardChanges() {
    setBranding({
      ...savedBranding,

      faq: savedBranding.faq.map((item) => ({
        ...item,
      })),
    });
  }

  const hasChanges =
    JSON.stringify(branding) !==
    JSON.stringify(savedBranding);

  return (
    <div
      className="grid min-w-0 items-start gap-8
      xl:grid-cols-[minmax(0,1fr)_380px]"
    >
      <div className="min-w-0 space-y-6">
        {/* Image uploads use independent server actions. */}

        <section className="space-y-5">
          <div>
            <h2
              className="text-xl font-semibold
              tracking-tight text-foreground"
            >
              Brand assets
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              Manage the images displayed across your academy.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {BRAND_IMAGE_KINDS.map((kind) => (
              <ImageUpload
                key={kind}
                slug={slug}
                kind={kind}
                imageId={images[kind]}
                uploadAction={uploadImageAction}
                removeAction={removeImageAction}
              />
            ))}
          </div>
        </section>

        <form
          action={formAction}
          aria-busy={pending}
          className="space-y-6"
        >
          <section
            className="rounded-xl border
            border-border bg-card"
          >
            <header
              className="border-b border-border
              px-6 py-5"
            >
              <h2
                className="text-lg font-semibold
                tracking-tight text-foreground"
              >
                Appearance
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                Customize your academy colours and typography.
              </p>
            </header>

            <div className="space-y-8 p-5 md:p-6">
              <div className="grid gap-7 md:grid-cols-2">
                <ColorPicker
                  name="primaryColor"
                  label="Primary colour"
                  description="Buttons and interactive elements."
                  value={branding.primaryColor}
                  disabled={pending}
                  onChange={(value) =>
                    updateBranding(
                      "primaryColor",
                      value
                    )
                  }
                />

                <ColorPicker
                  name="shellColor"
                  label="Shell colour"
                  description="The main website background."
                  value={branding.shellColor}
                  disabled={pending}
                  onChange={(value) =>
                    updateBranding(
                      "shellColor",
                      value
                    )
                  }
                />
              </div>

              <div className="border-t border-border pt-6">
                <FontSelector
                  value={branding.font}
                  disabled={pending}
                  onChange={(value) =>
                    updateBranding("font", value)
                  }
                />
              </div>

              <div className="border-t border-border pt-6">
                <CornerSelector
                  value={branding.corners}
                  disabled={pending}
                  onChange={(value) =>
                    updateBranding("corners", value)
                  }
                />
              </div>
            </div>
          </section>

          <section
            className="rounded-xl border
            border-border bg-card p-5 md:p-6"
          >
            <HomepageEditor
              branding={branding}
              disabled={pending}
              onChange={updateBranding}
            />
          </section>

          <section
            className="rounded-xl border
            border-border bg-card p-5 md:p-6"
          >
            <FAQEditor
              items={branding.faq}
              disabled={pending}
              onChange={(items) =>
                updateBranding("faq", items)
              }
            />
          </section>

          <section
            className="rounded-xl border
            border-border bg-card"
          >
            <header
              className="border-b border-border
              px-6 py-5"
            >
              <h2
                className="text-lg font-semibold
                tracking-tight text-foreground"
              >
                Contact and email
              </h2>
            </header>

            <div className="space-y-6 p-5 md:p-6">
              <div className="space-y-2">
                <Label htmlFor="branding-support-email">
                  Support email
                </Label>

                <Input
                  id="branding-support-email"
                  name="supportEmail"
                  type="email"
                  autoComplete="email"
                  placeholder="support@example.com"
                  value={branding.supportEmail}
                  onChange={(event) =>
                    updateBranding(
                      "supportEmail",
                      event.target.value
                    )
                  }
                  readOnly={pending}
                  className="h-11 shadow-none"
                />

                <p className="text-xs leading-5 text-muted-foreground">
                  Students can use this address to contact
                  your academy.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="branding-sender-name">
                  Email sender name
                </Label>

                <Input
                  id="branding-sender-name"
                  name="emailSenderName"
                  value={branding.emailSenderName}
                  placeholder={academyName}
                  onChange={(event) =>
                    updateBranding(
                      "emailSenderName",
                      event.target.value
                    )
                  }
                  readOnly={pending}
                  className="h-11 shadow-none"
                />

                <p className="text-xs leading-5 text-muted-foreground">
                  The name students see when receiving emails.
                </p>
              </div>
            </div>
          </section>

          <section
            className="rounded-xl border
            border-border bg-card p-5 md:p-6"
          >
            <div className="flex items-center justify-between gap-6">
              <div>
                <Label htmlFor="platform-credit">
                  Show platform credit
                </Label>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Display the platform attribution
                  in your website footer.
                </p>
              </div>

              <Switch
                id="platform-credit"
                checked={branding.showPlatformCredit}
                disabled={pending}
                onCheckedChange={(checked) =>
                  updateBranding(
                    "showPlatformCredit",
                    checked
                  )
                }
                className="shrink-0 data-[state=checked]:bg-primary"
              />

              {branding.showPlatformCredit && (
                <input
                  type="hidden"
                  name="showPlatformCredit"
                  value="on"
                />
              )}
            </div>
          </section>

          <div
            className="sticky bottom-0 z-10
            rounded-xl border border-border
            bg-background/95 p-4 backdrop-blur-md"
          >
            {state && "error" in state && (
              <p
                role="alert"
                className="mb-4 text-sm text-red-700"
              >
                {state.error}
              </p>
            )}

            {state && "ok" in state && !hasChanges && (
              <p
                role="status"
                className="mb-4 text-sm text-foreground"
              >
                {state.ok}
              </p>
            )}

            <div
              className="flex flex-wrap items-center
              justify-between gap-4"
            >
              <p className="text-sm text-muted-foreground">
                {hasChanges
                  ? "You have unsaved changes."
                  : "No unsaved changes."}
              </p>

              <div className="flex flex-wrap gap-3">
                <Button
                  type="button"
                  variant="outline"
                  disabled={pending || !hasChanges}
                  onClick={discardChanges}
                  className="shadow-none"
                >
                  Discard
                </Button>

                <Button
                  type="submit"
                  disabled={
                    pending ||
                    !hasChanges ||
                    !isValidBrandColor(
                      branding.primaryColor
                    ) ||
                    !isValidBrandColor(
                      branding.shellColor
                    )
                  }
                  className="bg-primary px-6
                  text-primary-foreground
                  shadow-none hover:bg-primary/90"
                >
                  {pending
                    ? "Saving..."
                    : "Save changes"}
                </Button>
              </div>
            </div>
          </div>
        </form>
      </div>

      <div className="min-w-0 xl:sticky xl:top-6">
        <BrandPreview
          slug={slug}
          academyName={academyName}
          branding={branding}
          images={images}
        />
      </div>
    </div>
  );
}