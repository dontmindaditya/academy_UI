"use client";

import {
  CORNER_OPTIONS,
  type BrandCorners,
} from "@/constants/branding";

interface CornerSelectorProps {
  value: BrandCorners;
  disabled?: boolean;
  onChange: (value: BrandCorners) => void;
}

const cornerStyles: Record<BrandCorners, string> = {
  square: "rounded-none",
  soft: "rounded-lg",
  round: "rounded-2xl",
};

export default function CornerSelector({
  value,
  disabled = false,
  onChange,
}: CornerSelectorProps) {
  return (
    <fieldset className="space-y-4">
      <legend className="text-sm font-medium text-foreground">
        Corner style
      </legend>

      <p className="text-sm text-muted-foreground">
        Set the corner shape for buttons and cards.
      </p>

      <div className="grid grid-cols-3 gap-3">
        {CORNER_OPTIONS.map((option) => {
          const selected = option.value === value;

          return (
            <label
              key={option.value}
              className={`flex cursor-pointer flex-col
              items-center gap-4 rounded-lg border
              px-3 py-5 focus-within:ring-2
              focus-within:ring-ring ${selected
                  ? "border-border bg-muted"
                  : "border-border bg-card hover:bg-muted/50"
                }`}
            >
              <input
                type="radio"
                name="corners"
                value={option.value}
                checked={selected}
                disabled={disabled}
                onChange={() => onChange(option.value)}
                className="sr-only"
              />

              <span
                aria-hidden="true"
                className={`h-10 w-full max-w-20
                border-2 ${selected
                    ? "border-border"
                    : "border-input"
                  } ${cornerStyles[option.value]}`}
              />

              <span
                className={`text-sm font-medium ${selected
                    ? "text-foreground"
                    : "text-muted-foreground"
                  }`}
              >
                {option.label}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}