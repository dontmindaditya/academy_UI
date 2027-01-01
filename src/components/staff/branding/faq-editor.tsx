"use client";

import {
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import { MAX_FAQ_ITEMS } from "@/constants/branding";

import type { FAQItem } from "@/types/branding";

interface FAQEditorProps {
  items: FAQItem[];
  disabled?: boolean;
  onChange: (items: FAQItem[]) => void;
}

export default function FAQEditor({
  items,
  disabled = false,
  onChange,
}: FAQEditorProps) {
  function addItem() {
    if (items.length >= MAX_FAQ_ITEMS) return;

    onChange([
      ...items,
      {
        question: "",
        answer: "",
      },
    ]);
  }

  function updateItem(
    index: number,
    field: keyof FAQItem,
    value: string
  ) {
    onChange(
      items.map((item, itemIndex) =>
        itemIndex === index
          ? {
            ...item,
            [field]: value,
          }
          : item
      )
    );
  }

  function removeItem(index: number) {
    onChange(
      items.filter(
        (_, itemIndex) => itemIndex !== index
      )
    );
  }

  function moveItem(
    index: number,
    direction: 1 | -1
  ) {
    const target = index + direction;

    if (target < 0 || target >= items.length) {
      return;
    }

    const reordered = [...items];

    [reordered[index], reordered[target]] = [
      reordered[target],
      reordered[index],
    ];

    onChange(reordered);
  }

  return (
    <section className="space-y-5">
      <header
        className="flex flex-wrap items-center
        justify-between gap-4"
      >
        <div>
          <h3 className="font-semibold text-foreground">
            Frequently asked questions
          </h3>

          <p className="mt-1 text-sm text-muted-foreground">
            {items.length} of {MAX_FAQ_ITEMS} questions
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          disabled={
            disabled || items.length >= MAX_FAQ_ITEMS
          }
          onClick={addItem}
          className="shadow-none"
        >
          <Plus className="size-4" />
          Add question
        </Button>
      </header>

      {items.length === 0 && (
        <div
          className="rounded-lg border border-dashed
          border-input bg-muted/50
          px-5 py-10 text-center"
        >
          <p className="text-sm text-muted-foreground">
            Add questions students frequently ask
            before enrolling.
          </p>
        </div>
      )}

      <div className="space-y-4">
        {items.map((item, index) => (
          <div
            key={index}
            className="space-y-4 rounded-lg border
            border-border bg-card p-5"
          >
            <div className="flex items-center justify-between gap-3">
              <h4 className="text-sm font-semibold text-foreground">
                Question {index + 1}
              </h4>

              <div className="flex items-center gap-1">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  disabled={disabled || index === 0}
                  onClick={() => moveItem(index, -1)}
                  aria-label="Move question up"
                  className="size-8"
                >
                  <ArrowUp className="size-4" />
                </Button>

                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  disabled={
                    disabled || index === items.length - 1
                  }
                  onClick={() => moveItem(index, 1)}
                  aria-label="Move question down"
                  className="size-8"
                >
                  <ArrowDown className="size-4" />
                </Button>

                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  disabled={disabled}
                  onClick={() => removeItem(index)}
                  aria-label={`Remove question ${index + 1}`}
                  className="size-8 text-muted-foreground
                  hover:bg-red-50 hover:text-red-700"
                >
                  <Trash2 className="size-4" />
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor={`faq-question-${index}`}>
                Question
              </Label>

              <Input
                id={`faq-question-${index}`}
                name="faqQuestion"
                value={item.question}
                onChange={(event) =>
                  updateItem(
                    index,
                    "question",
                    event.target.value
                  )
                }
                placeholder="Enter a question"
                required
                readOnly={disabled}
                className="h-11 shadow-none"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor={`faq-answer-${index}`}>
                Answer
              </Label>

              <Textarea
                id={`faq-answer-${index}`}
                name="faqAnswer"
                value={item.answer}
                onChange={(event) =>
                  updateItem(
                    index,
                    "answer",
                    event.target.value
                  )
                }
                placeholder="Write an answer"
                required
                readOnly={disabled}
                rows={4}
                className="resize-y shadow-none"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}