"use client"

import { Trash2 } from "lucide-react"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

import { cn } from "@/lib/utils"

interface OptionEditorProps {
  editorId: string
  index: number
  value: string
  correct: boolean
  canRemove: boolean
  disabled?: boolean

  onChange: (value: string) => void
  onCorrectChange: (correct: boolean) => void
  onRemove: () => void
}

export default function OptionEditor({
  editorId,
  index,
  value,
  correct,
  canRemove,
  disabled = false,
  onChange,
  onCorrectChange,
  onRemove,
}: OptionEditorProps) {
  const optionLetter = String.fromCharCode(65 + index)

  const inputId = `${editorId}-option-${index}`
  const checkboxId = `${editorId}-right-${index}`

  return (
    <div
      className={cn(
        "space-y-3 rounded-lg border p-4",
        correct
          ? "border-border bg-muted"
          : "border-border bg-card"
      )}
    >
      <div className="flex items-center gap-3">
        <span
          className={cn(
            "flex size-8 shrink-0 items-center justify-center rounded-md text-sm font-semibold",
            correct
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground"
          )}
        >
          {optionLetter}
        </span>

        <div className="min-w-0 flex-1">
          <Label htmlFor={inputId} className="sr-only">
            Option {optionLetter}
          </Label>

          <Input
            id={inputId}
            name={`option-${index}`}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder={`Enter option ${optionLetter}`}
            maxLength={300}
            disabled={disabled}
            className="bg-card"
            required
          />
        </div>

        {canRemove && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            disabled={disabled}
            aria-label={`Remove option ${optionLetter}`}
            onClick={onRemove}
            className="size-8 shrink-0 text-muted-foreground hover:bg-red-50 hover:text-red-600"
          >
            <Trash2 className="size-4" />
          </Button>
        )}
      </div>

      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Checkbox
            id={checkboxId}
            name={`right-${index}`}
            value="on"
            checked={correct}
            disabled={disabled}
            onCheckedChange={(checked) =>
              onCorrectChange(checked === true)
            }
            className="data-[state=checked]:border-border data-[state=checked]:bg-primary"
          />

          <Label
            htmlFor={checkboxId}
            className={cn(
              "cursor-pointer text-xs font-medium",
              correct ? "text-foreground" : "text-muted-foreground"
            )}
          >
            Correct answer
          </Label>
        </div>

        <span className="text-xs text-muted-foreground">
          {value.length}/300
        </span>
      </div>
    </div>
  )
}