"use client"

import { useState } from "react"

import ActionForm from "@/components/shared/action-form"

import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

import type { FormAction } from "@/types/action-result"

interface StaffReplyFormProps {
  questionId: string
  action: FormAction
}

export default function StaffReplyForm({
  questionId,
  action,
}: StaffReplyFormProps) {
  const [body, setBody] = useState("")

  const submitReply: FormAction = async (previous, data) => {
    const message = body.trim()

    if (!message) {
      return { error: "Write a reply before submitting." }
    }

    if (message.length > 3000) {
      return { error: "Replies cannot exceed 3,000 characters." }
    }

    data.set("body", message)

    const result = await action(previous, data)

    if (result && "ok" in result) {
      setBody("")
    }

    return result
  }

  return (
    <ActionForm
      action={submitReply}
      submit="Send reply"
      pendingText="Sending..."
      disabled={!body.trim()}
      className="space-y-3"
      buttonClassName="bg-primary text-primary-foreground hover:bg-primary"
    >
      <div className="space-y-2">
        <Label
          htmlFor={`reply-${questionId}`}
          className="text-sm font-medium text-foreground"
        >
          Your reply
        </Label>

        <Textarea
          id={`reply-${questionId}`}
          name="body"
          value={body}
          onChange={(event) => setBody(event.target.value)}
          placeholder="Write a helpful answer..."
          rows={5}
          minLength={1}
          maxLength={3000}
          className="min-h-32 resize-y bg-card leading-6"
          required
        />

        <div className="flex flex-wrap justify-between gap-2 text-xs text-muted-foreground">
          <span>Visible to participants in this discussion.</span>

          <span>{body.length.toLocaleString()}/3,000</span>
        </div>
      </div>
    </ActionForm>
  )
}