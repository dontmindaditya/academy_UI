"use client";

import { useId } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  isValidBrandColor,
} from "@/constants/branding";

interface ColorPickerProps {
  name: "primaryColor" | "shellColor";
  label: string;
  value: string;
  description?: string;
  disabled?: boolean;
  onChange: (value: string) => void;
}

const presetColors = [
  "#09090B",
  "#09090B",
  "#09090B",
  "#F4F4F5",
  "#F4F4F5",
  "#F4F4F5",
  "#0F172A",
  "#475569",
  "#F8FAFC",
  "#FFFFFF",
];

export default function ColorPicker({
  name,
  label,
  value,
  description,
  disabled = false,
  onChange,
}: ColorPickerProps) {
  const id = useId();

  const valid = isValidBrandColor(value);

  return (
    <div className="space-y-3">
      <div>
        <Label htmlFor={id}>
          {label}
        </Label>

        {description && (
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            {description}
          </p>
        )}
      </div>

      <div className="flex items-center gap-3">
        <input
          type="color"
          aria-label={`Choose ${label}`}
          value={valid ? value : "#09090B"}
          disabled={disabled}
          onChange={(event) =>
            onChange(event.target.value.toUpperCase())
          }
          className="size-11 shrink-0 cursor-pointer
          rounded-md border border-border
          bg-card p-1"
        />

        <Input
          id={id}
          name={name}
          value={value}
          onChange={(event) =>
            onChange(event.target.value.toUpperCase())
          }
          placeholder="#09090B"
          pattern="#[0-9a-fA-F]{6}"
          maxLength={7}
          required
          disabled={disabled}
          aria-invalid={!valid}
          className="h-11 max-w-44 font-mono
          uppercase shadow-none"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {presetColors.map((color) => (
          <button
            key={color}
            type="button"
            disabled={disabled}
            title={color}
            aria-label={`Select ${color}`}
            aria-pressed={
              value.toUpperCase() === color
            }
            onClick={() => onChange(color)}
            style={{ backgroundColor: color }}
            className={`size-7 rounded-md border
            border-border ${value.toUpperCase() === color
                ? "ring-2 ring-slate-700 ring-offset-2"
                : ""
              }`}
          />
        ))}
      </div>

      {!valid && (
        <p role="alert" className="text-xs text-red-700">
          Enter a valid six-digit HEX colour.
        </p>
      )}
    </div>
  );
}