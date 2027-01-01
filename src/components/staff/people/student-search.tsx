"use client"

import {
  Suspense,
  useEffect,
  useState,
  useTransition,
} from "react"

import {
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation"

import { Loader2, Search, X } from "lucide-react"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

function StudentSearchContent() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const currentQuery = searchParams.get("q") ?? ""

  const [query, setQuery] = useState(currentQuery)
  const [pending, startTransition] = useTransition()

  useEffect(() => {
    setQuery(currentQuery)
  }, [currentQuery])

  function updateSearch(value: string) {
    const params = new URLSearchParams(searchParams.toString())

    const trimmed = value.trim()

    if (trimmed) {
      params.set("q", trimmed)
    } else {
      params.delete("q")
    }

    params.delete("page")
    params.delete("before")
    params.delete("cursor")

    const queryString = params.toString()

    startTransition(() => {
      router.replace(
        queryString ? `${pathname}?${queryString}` : pathname,
        { scroll: false }
      )
    })
  }

  return (
    <form
      role="search"
      onSubmit={(event) => {
        event.preventDefault()
        updateSearch(query)
      }}
      className="flex w-full flex-col gap-3 sm:max-w-xl sm:flex-row"
    >
      <div className="relative min-w-0 flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

        <Input
          type="text"
          name="q"
          aria-label="Search students"
          placeholder="Search by name or email"
          value={query}
          maxLength={254}
          autoComplete="off"
          onChange={(event) => {
            const value = event.target.value

            setQuery(value)

            if (!value && currentQuery) {
              updateSearch("")
            }
          }}
          className="h-10 bg-card pl-10 pr-10"
        />

        {query && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setQuery("")
              updateSearch("")
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-sm text-muted-foreground hover:text-foreground/90"
          >
            <X className="size-4" />
          </button>
        )}
      </div>

      <Button
        type="submit"
        disabled={pending}
        className="h-10 bg-primary px-5 text-primary-foreground hover:bg-primary"
      >
        {pending && (
          <Loader2 className="size-4 animate-spin" />
        )}

        Search
      </Button>
    </form>
  )
}

export default function StudentSearch() {
  return (
    <Suspense
      fallback={
        <div className="h-10 w-full max-w-xl rounded-md bg-muted" />
      }
    >
      <StudentSearchContent />
    </Suspense>
  )
}