import type { Metadata } from "next"

import Link from "next/link"

import {
  ArrowRight,
  FileCode2,
  Plus,
  Wrench,
  Layers3,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import PageHeader from "@/components/shared/page-header"
import EmptyState from "@/components/shared/empty-state"
import StatusBadge from "@/components/shared/status-badge"

import { requireAcademy } from "@/lib/auth"
import { getAcademyCourses } from "@/lib/courses"

import { createCourse } from "../courses/actions"

import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Scripts and tools",
  description: "Manage educational scripts and learning tools.",
}

interface ToolsPageProps {
  params: Promise<{
    slug: string
  }>

  searchParams: Promise<{
    kind?: string
    create?: string
    error?: string
  }>
}

const filters = [
  {
    label: "All content",
    value: "all",
  },
  {
    label: "Scripts",
    value: "script",
  },
  {
    label: "Tools",
    value: "tool",
  },
] as const

export default async function ToolsPage({
  params,
  searchParams,
}: ToolsPageProps) {
  const { slug } = await params

  const { academy } = await requireAcademy(slug, "content")

  const query = await searchParams

  const kind =
    query.kind === "script" || query.kind === "tool"
      ? query.kind
      : "all"

  const creating = query.create === "1"

  const basePath = `/a/${encodeURIComponent(slug)}/tools`

  const data = await getAcademyCourses(academy.id)

  const tools = data.filter(
    (item) => item.kind === "script" || item.kind === "tool"
  )

  const visibleTools = tools.filter(
    (item) => kind === "all" || item.kind === kind
  )

  async function createTool(formData: FormData) {
    "use server"

    const { redirect } = await import("next/navigation")

    const selectedKind = formData.get("kind")

    if (
      selectedKind !== "script" &&
      selectedKind !== "tool"
    ) {
      redirect(`${basePath}?create=1&error=invalid`)
    }

    const result = await createCourse(
      slug,
      null,
      formData
    )

    if (result && "error" in result) {
      redirect(`${basePath}?create=1&error=failed`)
    }
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8">
      <PageHeader
        title="Scripts and tools"
        description="Create and manage additional learning resources for your students."
        actions={
          <Button
            asChild
            className="bg-primary text-primary-foreground hover:bg-primary"
          >
            <Link
              href={
                creating
                  ? basePath
                  : `${basePath}?create=1`
              }
            >
              {!creating && <Plus className="size-4" />}

              {creating ? "Cancel" : "Create content"}
            </Link>
          </Button>
        }
      />

      {creating && (
        <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
          <h2 className="font-semibold text-foreground">
            Create a script or tool
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Choose a content type and provide a descriptive title.
          </p>

          <form action={createTool} className="mt-6 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="tool-title">Title</Label>

              <Input
                id="tool-title"
                name="title"
                minLength={2}
                maxLength={120}
                placeholder="Enter resource title"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="tool-kind">Content type</Label>

              <select
                id="tool-kind"
                name="kind"
                defaultValue={kind === "tool" ? "tool" : "script"}
                className="h-11 w-full rounded-md border border-border bg-card px-3 text-sm outline-none focus:border-border focus:ring-2 focus:ring-ring"
              >
                <option value="script">Script</option>
                <option value="tool">Tool</option>
              </select>
            </div>

            {query.error && (
              <p
                role="alert"
                className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
              >
                Unable to create this resource. Check your input
                and try again.
              </p>
            )}

            <Button
              type="submit"
              className="bg-primary text-primary-foreground hover:bg-primary"
            >
              Create resource

              <ArrowRight className="size-4" />
            </Button>
          </form>
        </section>
      )}

      <div className="flex flex-wrap items-center gap-2">
        {filters.map((filter) => (
          <Link
            key={filter.value}
            href={
              filter.value === "all"
                ? basePath
                : `${basePath}?kind=${filter.value}`
            }
            aria-current={
              kind === filter.value ? "page" : undefined
            }
            className={cn(
              "rounded-lg px-4 py-2.5 text-sm font-medium",
              kind === filter.value
                ? "bg-muted text-foreground"
                : "text-muted-foreground hover:bg-muted"
            )}
          >
            {filter.label}
          </Link>
        ))}
      </div>

      {visibleTools.length === 0 ? (
        <div className="rounded-xl border border-border bg-card">
          <EmptyState
            icon={Layers3}
            title="No resources found"
            description="Create a script or learning tool to get started."
          />
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {visibleTools.map((item) => {
            const Icon =
              item.kind === "script" ? FileCode2 : Wrench

            return (
              <article
                key={item.id}
                className="flex min-w-0 flex-col rounded-xl border border-border bg-card p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <div
                    className={cn(
                      "rounded-lg p-3",
                      item.kind === "script"
                        ? "bg-muted text-foreground"
                        : "bg-muted text-foreground"
                    )}
                  >
                    <Icon className="size-5" />
                  </div>

                  <StatusBadge status={item.status} />
                </div>

                <p className="mt-5 text-xs font-medium capitalize text-muted-foreground">
                  {item.kind}
                </p>

                <h2 className="mt-2 break-words text-base font-semibold text-foreground">
                  {item.title}
                </h2>

                {item.summary && (
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">
                    {item.summary}
                  </p>
                )}

                <div className="mt-auto pt-6">
                  <Button
                    asChild
                    variant="outline"
                    className="w-full justify-between"
                  >
                    <Link
                      href={`${basePath}/${encodeURIComponent(item.id)}`}
                    >
                      Manage {item.kind}

                      <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}