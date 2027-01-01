"use client"

import Link from "next/link"

import {
  Check,
  ChevronsUpDown,
  GraduationCap,
  Plus,
} from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface AcademyOption {
  id: string
  name: string
  slug: string
}

interface AcademySwitcherProps {
  currentAcademy: AcademyOption
  academies: AcademyOption[]
  singleAcademy?: boolean
  createHref?: string
  onNavigate?: () => void
}

export default function AcademySwitcher({
  currentAcademy,
  academies,
  singleAcademy = false,
  createHref,
  onNavigate,
}: AcademySwitcherProps) {
  const academyIdentity = (
    <>
      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <GraduationCap className="size-5" />
      </div>

      <div className="min-w-0 flex-1 text-left">
        <p className="truncate text-sm font-semibold text-foreground">
          {currentAcademy.name}
        </p>

        <p className="mt-0.5 text-xs text-muted-foreground">
          Staff workspace
        </p>
      </div>
    </>
  )

  if (singleAcademy) {
    return (
      <div className="flex w-full items-center gap-3 px-2 py-2">
        {academyIdentity}
      </div>
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Switch academy"
          className="flex w-full items-center gap-3 rounded-lg p-2 outline-none hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring"
        >
          {academyIdentity}

          <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="start"
        sideOffset={8}
        className="w-64 rounded-lg border-border p-1.5"
      >
        <DropdownMenuLabel className="text-xs font-medium text-muted-foreground">
          Your academies
        </DropdownMenuLabel>

        <div className="max-h-64 overflow-y-auto">
          {academies.map((academy) => (
            <DropdownMenuItem key={academy.id} asChild>
              <Link
                href={`/a/${encodeURIComponent(academy.slug)}`}
                onClick={onNavigate}
                className="flex cursor-pointer items-center gap-3 py-2.5"
              >
                <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-sm font-semibold text-foreground">
                  {academy.name.trim().charAt(0).toUpperCase()}
                </div>

                <span className="min-w-0 flex-1 truncate">
                  {academy.name}
                </span>

                {academy.id === currentAcademy.id && (
                  <Check className="size-4 text-foreground" />
                )}
              </Link>
            </DropdownMenuItem>
          ))}
        </div>

        {createHref && (
          <>
            <DropdownMenuSeparator />

            <DropdownMenuItem asChild>
              <Link
                href={createHref}
                onClick={onNavigate}
                className="cursor-pointer gap-2 py-2.5"
              >
                <Plus className="size-4" />
                Create academy
              </Link>
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}