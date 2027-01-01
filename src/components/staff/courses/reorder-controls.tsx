"use client"

import { useState, useTransition } from "react"
import { useRouter, unstable_rethrow } from "next/navigation"
import { ChevronDown, ChevronUp, Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"

interface ReorderControlsProps {
  index: number
  total: number
  label: string
  action: (by: -1 | 1) => Promise<void>
}

export default function ReorderControls({
  index,
  total,
  label,
  action,
}: ReorderControlsProps) {
  const router = useRouter()

  const [pending, startTransition] = useTransition()
  const [error, setError] = useState("")

  function move(by: -1 | 1) {
    if (pending) return

    if (index + by < 0 || index + by >= total) return

    setError("")

    startTransition(async () => {
      try {
        await action(by)
        router.refresh()
      } catch (error) {
        unstable_rethrow(error)
        setError("Unable to reorder.")
      }
    })
  }

  if (total <= 1) return null

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="flex items-center gap-0.5">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="size-8 text-muted-foreground"
          aria-label={`Move ${label} up`}
          disabled={pending || index === 0}
          onClick={() => move(-1)}
        >
          {pending ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <ChevronUp className="size-4" />
          )}
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="size-8 text-muted-foreground"
          aria-label={`Move ${label} down`}
          disabled={pending || index === total - 1}
          onClick={() => move(1)}
        >
          <ChevronDown className="size-4" />
        </Button>
      </div>

      {error && (
        <span role="alert" className="text-xs text-red-600">
          {error}
        </span>
      )}
    </div>
  )
}