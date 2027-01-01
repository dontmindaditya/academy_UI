"use client"

import { useId, useRef, useState } from "react"
import { Plus, Info } from "lucide-react"

import ActionForm from "@/components/shared/action-form"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

import OptionEditor from "./option-editor"

import type { StaffQuizQuestion } from "@/types/quiz"
import type { FormAction } from "@/types/action-result"

interface QuestionEditorProps {
  question?: StaffQuizQuestion
  action: FormAction
  onCancel?: () => void
  onSaved?: () => void
}

interface EditableOption {
  id: number
  value: string
  correct: boolean
}

const MIN_OPTIONS = 2
const MAX_OPTIONS = 6

function createOptions(
  question?: StaffQuizQuestion
): EditableOption[] {
  if (question) {
    return question.options.map((value, index) => ({
      id: index,
      value,
      correct: question.correct.includes(index),
    }))
  }

  return [
    {
      id: 0,
      value: "",
      correct: false,
    },
    {
      id: 1,
      value: "",
      correct: false,
    },
  ]
}

export default function QuestionEditor({
  question,
  action,
  onCancel,
  onSaved,
}: QuestionEditorProps) {
  const editorId = useId()

  const [prompt, setPrompt] = useState(question?.prompt ?? "")

  const [explanation, setExplanation] = useState(
    question?.explanation ?? ""
  )

  const [options, setOptions] = useState<EditableOption[]>(
    () => createOptions(question)
  )

  const nextId = useRef(options.length)

  function addOption() {
    if (options.length >= MAX_OPTIONS) return

    const option: EditableOption = {
      id: nextId.current++,
      value: "",
      correct: false,
    }

    setOptions((current) => [...current, option])
  }

  function updateOption(
    id: number,
    changes: Partial<Pick<EditableOption, "value" | "correct">>
  ) {
    setOptions((current) =>
      current.map((option) =>
        option.id === id
          ? { ...option, ...changes }
          : option
      )
    )
  }

  function removeOption(id: number) {
    setOptions((current) =>
      current.length > MIN_OPTIONS
        ? current.filter((option) => option.id !== id)
        : current
    )
  }

  const correctCount = options.filter(
    (option) => option.correct
  ).length

  const allOptionsFilled = options.every(
    (option) => option.value.trim().length > 0
  )

  const valid =
    prompt.trim().length > 0 &&
    options.length >= MIN_OPTIONS &&
    options.length <= MAX_OPTIONS &&
    allOptionsFilled &&
    correctCount > 0

  const saveQuestion: FormAction = async (previous, data) => {
    if (!valid) {
      return {
        error:
          "Enter a question, at least two options and one correct answer.",
      }
    }

    data.set("prompt", prompt.trim())
    data.set("explanation", explanation.trim())

    for (let index = 0; index < MAX_OPTIONS; index++) {
      data.delete(`option-${index}`)
      data.delete(`right-${index}`)
    }

    options.forEach((option, index) => {
      data.set(`option-${index}`, option.value.trim())

      if (option.correct) {
        data.set(`right-${index}`, "on")
      }
    })

    const result = await action(previous, data)

    if (result && "ok" in result) {
      if (!question) {
        setPrompt("")
        setExplanation("")
        setOptions(createOptions())
      }

      onSaved?.()
    }

    return result
  }

  return (
    <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
      <div className="mb-6">
        <h3 className="font-semibold text-foreground">
          {question ? "Edit question" : "Add question"}
        </h3>

        <p className="mt-1 text-sm text-muted-foreground">
          Create a question with one or multiple correct answers.
        </p>
      </div>

      <ActionForm
        action={saveQuestion}
        submit={question ? "Save question" : "Add question"}
        pendingText="Saving question..."
        disabled={!valid}
        className="space-y-6"
      >
        <div className="space-y-2">
          <Label htmlFor={`${editorId}-prompt`}>Question</Label>

          <Textarea
            id={`${editorId}-prompt`}
            name="prompt"
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            placeholder="Enter your question"
            rows={4}
            minLength={1}
            maxLength={500}
            className="resize-y leading-6"
            required
          />

          <p className="text-right text-xs text-muted-foreground">
            {prompt.length}/500
          </p>
        </div>

        <fieldset className="space-y-4">
          <legend className="text-sm font-medium text-foreground">
            Answer options
          </legend>

          {options.map((option, index) => (
            <OptionEditor
              key={option.id}
              editorId={editorId}
              index={index}
              value={option.value}
              correct={option.correct}
              canRemove={options.length > MIN_OPTIONS}
              onChange={(value) =>
                updateOption(option.id, { value })
              }
              onCorrectChange={(correct) =>
                updateOption(option.id, { correct })
              }
              onRemove={() => removeOption(option.id)}
            />
          ))}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={addOption}
              disabled={options.length >= MAX_OPTIONS}
            >
              <Plus className="size-4" />
              Add option
            </Button>

            <p className="text-xs text-muted-foreground">
              {options.length}/{MAX_OPTIONS} options
            </p>
          </div>
        </fieldset>

        <div className="flex gap-3 rounded-lg bg-muted p-4">
          <Info className="mt-0.5 size-4 shrink-0 text-foreground" />

          <p className="text-sm leading-6 text-muted-foreground">
            {correctCount === 0
              ? "Select at least one correct answer."
              : correctCount === 1
                ? "This question has one correct answer."
                : `This question has ${correctCount} correct answers.`}
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor={`${editorId}-explanation`}>
            Answer explanation
          </Label>

          <Textarea
            id={`${editorId}-explanation`}
            name="explanation"
            value={explanation}
            onChange={(event) =>
              setExplanation(event.target.value)
            }
            placeholder="Explain why the selected answer is correct."
            rows={4}
            maxLength={1000}
            className="resize-y leading-6"
          />

          <div className="flex justify-between gap-3 text-xs text-muted-foreground">
            <span>Optional</span>
            <span>{explanation.length}/1,000</span>
          </div>
        </div>

        {onCancel && (
          <Button
            type="button"
            variant="ghost"
            onClick={onCancel}
          >
            Cancel
          </Button>
        )}
      </ActionForm>
    </div>
  )
}