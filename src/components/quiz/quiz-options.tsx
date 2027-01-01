"use client";

interface QuizOptionsProps {
  questionId: string;
  options: string[];
  many: boolean;
  selected: number[];
  disabled?: boolean;
  onChange: (selected: number[]) => void;
}

export default function QuizOptions({
  questionId,
  options,
  many,
  selected,
  disabled = false,
  onChange,
}: QuizOptionsProps) {
  function handleSelect(index: number) {
    if (disabled) return;

    if (!many) {
      onChange([index]);
      return;
    }

    const nextSelected = selected.includes(index)
      ? selected.filter((value) => value !== index)
      : [...selected, index];

    onChange(
      nextSelected.sort((a, b) => a - b)
    );
  }

  return (
    <div className="space-y-3">
      {options.map((option, index) => {
        const checked = selected.includes(index);

        const inputId = `quiz-${questionId}-${index}`;

        return (
          <label
            key={inputId}
            htmlFor={inputId}
            className={`flex items-start gap-4
            rounded-lg border px-4 py-4
            sm:px-5 ${disabled
                ? "cursor-default"
                : "cursor-pointer"
              } ${checked
                ? "border-border bg-muted"
                : "border-border bg-card hover:bg-muted/50"
              }`}
          >
            <input
              id={inputId}
              type={many ? "checkbox" : "radio"}
              name={`question-${questionId}`}
              value={index}
              checked={checked}
              disabled={disabled}
              onChange={() => handleSelect(index)}
              className="mt-1 size-4 shrink-0
              cursor-pointer accent-[#09090B]
              focus-visible:outline-2
              focus-visible:outline-offset-3
              focus-visible:outline-[#09090B]"
            />

            <span
              aria-hidden="true"
              className={`shrink-0 text-sm font-medium ${checked
                  ? "text-foreground"
                  : "text-muted-foreground"
                }`}
            >
              {String.fromCharCode(65 + index)}.
            </span>

            <span
              className={`min-w-0 break-words
              text-sm leading-6 sm:text-base
              [overflow-wrap:anywhere] ${checked
                  ? "font-medium text-foreground"
                  : "text-foreground/90"
                }`}
            >
              {option}
            </span>
          </label>
        );
      })}
    </div>
  );
}