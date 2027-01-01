"use client";

import { useState, type FormEvent } from "react";

import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface DocumentPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function DocumentPagination({
  currentPage,
  totalPages,
  onPageChange,
}: DocumentPaginationProps) {
  const [draft, setDraft] = useState<string | null>(
    null
  );

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const page = Number(draft ?? currentPage);

    if (
      Number.isInteger(page) &&
      page >= 1 &&
      page <= totalPages
    ) {
      onPageChange(page);
    }

    setDraft(null);
  }

  return (
    <nav
      aria-label="Document pagination"
      className="flex items-center gap-1"
    >
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label="Previous page"
        disabled={currentPage <= 1}
        onClick={() => {
          setDraft(null);
          onPageChange(currentPage - 1);
        }}
        className="size-9 text-muted-foreground"
      >
        <ChevronLeft className="size-4" />
      </Button>

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2"
      >
        <Input
          type="text"
          inputMode="numeric"
          aria-label="Go to page"
          value={draft ?? String(currentPage)}
          onChange={(event) =>
            setDraft(
              event.target.value.replace(/\D/g, "").slice(0, 3)
            )
          }
          onBlur={() => setDraft(null)}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setDraft(null);
              event.currentTarget.blur();
            }
          }}
          className="h-8 w-12 rounded-md border-border
          bg-card px-1 text-center text-sm shadow-none"
        />

        <span className="whitespace-nowrap text-sm text-muted-foreground">
          / {totalPages}
        </span>
      </form>

      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label="Next page"
        disabled={currentPage >= totalPages}
        onClick={() => {
          setDraft(null);
          onPageChange(currentPage + 1);
        }}
        className="size-9 text-muted-foreground"
      >
        <ChevronRight className="size-4" />
      </Button>
    </nav>
  );
}