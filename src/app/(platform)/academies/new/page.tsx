import type { Metadata } from "next"

import Link from "next/link"
import { notFound } from "next/navigation"

import {
  ArrowLeft,
  GraduationCap,
  Globe2,
} from "lucide-react"

import ActionForm from "@/components/shared/action-form"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import { requireUser } from "@/lib/auth"

import { createAcademy } from "../actions"

// Server imports and component props in this batch assume
// matching backend helpers and previously created components.
// Preserve the original repository's authorization guards.

export const metadata: Metadata = {
  title: "Create academy",
  description: "Create a new academy workspace.",
}

export default async function NewAcademyPage() {
  await requireUser()

  if (process.env.SITE_HOST) {
    notFound()
  }

  return (
    <main className="min-h-dvh bg-background px-4 py-8 sm:py-14">
      <div className="mx-auto w-full max-w-2xl space-y-7">
        <Link
          href="/academies"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" />

          Back to academies
        </Link>

        <section className="overflow-hidden rounded-xl border border-border bg-card">
          <div className="border-b border-border p-6 sm:p-8">
            <div className="inline-flex rounded-xl bg-muted p-3">
              <GraduationCap
                className="size-7 text-foreground"
                strokeWidth={1.7}
              />
            </div>

            <h1 className="mt-5 text-2xl font-semibold tracking-tight text-foreground">
              Create your academy
            </h1>

            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Set up a workspace to manage your courses,
              students and learning materials.
            </p>
          </div>

          <div className="p-6 sm:p-8">
            <ActionForm
              action={createAcademy}
              submit="Create academy"
              pendingText="Creating academy..."
              className="space-y-6"
              buttonClassName="w-full bg-primary text-primary-foreground hover:bg-primary"
            >
              <div className="space-y-2">
                <Label htmlFor="academy-name">
                  Academy name
                </Label>

                <Input
                  id="academy-name"
                  name="name"
                  placeholder="ScholarOak Academy"
                  minLength={2}
                  maxLength={80}
                  autoComplete="organization"
                  className="h-11"
                  required
                />

                <p className="text-xs leading-5 text-muted-foreground">
                  This name will appear throughout your academy website.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="academy-slug">
                  Academy identifier
                </Label>

                <div className="flex overflow-hidden rounded-md border border-border focus-within:border-border focus-within:ring-2 focus-within:ring-ring">
                  <div className="flex items-center bg-muted/50 px-3">
                    <Globe2 className="size-4 text-muted-foreground" />
                  </div>

                  <input
                    id="academy-slug"
                    name="slug"
                    placeholder="scholaroak"
                    minLength={3}
                    maxLength={63}
                    pattern="[a-z0-9]+(-[a-z0-9]+)*"
                    title="Use lowercase letters, numbers and hyphens"
                    autoComplete="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    required
                    className="h-11 min-w-0 flex-1 bg-card px-3 text-sm outline-none"
                  />
                </div>

                <p className="text-xs leading-5 text-muted-foreground">
                  Use lowercase letters, numbers and hyphens.
                  Choose a unique identifier for your academy.
                </p>
              </div>

              <div className="rounded-lg bg-muted p-4">
                <p className="text-sm font-medium text-foreground">
                  Your academy workspace
                </p>

                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  After creating your academy, you can configure
                  branding, invite staff and publish courses.
                </p>
              </div>
            </ActionForm>
          </div>
        </section>
      </div>
    </main>
  )
}