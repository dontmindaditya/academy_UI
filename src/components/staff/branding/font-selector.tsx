"use client";

import { Label } from "@/components/ui/label";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  BRAND_FONTS,
  type BrandFont,
} from "@/constants/branding";

interface FontSelectorProps {
  value: BrandFont;
  disabled?: boolean;
  onChange: (font: BrandFont) => void;
}

export default function FontSelector({
  value,
  disabled = false,
  onChange,
}: FontSelectorProps) {
  function handleChange(nextValue: string) {
    const font = BRAND_FONTS.find(
      (item) => item.value === nextValue
    );

    if (font) {
      onChange(font.value);
    }
  }

  return (
    <div className="space-y-3">
      <div>
        <Label htmlFor="academy-font">
          Website font
        </Label>

        <p className="mt-1 text-sm text-muted-foreground">
          Choose the typeface used across your academy.
        </p>
      </div>

      <Select
        value={value}
        disabled={disabled}
        onValueChange={(nextValue) => {
          if (nextValue !== null) handleChange(nextValue);
        }}
      >
        <SelectTrigger
          id="academy-font"
          className="h-11 w-full shadow-none"
        >
          <SelectValue placeholder="Select font" />
        </SelectTrigger>

        <SelectContent>
          {BRAND_FONTS.map((font) => (
            <SelectItem
              key={font.value}
              value={font.value}
            >
              {font.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <input
        type="hidden"
        name="font"
        value={value}
      />

      <div
        data-font={value}
        className="rounded-lg border border-border
        bg-muted/50 p-5"
      >
        <p
          className="font-display text-2xl
          font-semibold tracking-tight text-foreground"
        >
          Sharpen your practice.
        </p>

        <p className="mt-2 font-sans text-sm leading-6 text-muted-foreground">
          Explore courses and learn at your own pace.
        </p>
      </div>
    </div>
  );
}