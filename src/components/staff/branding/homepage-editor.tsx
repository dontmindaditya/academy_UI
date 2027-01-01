"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import type {
  AcademyBranding,
} from "@/types/branding";

type HomepageField =
  | "tagline"
  | "heroTitle"
  | "heroBody"
  | "aboutTitle"
  | "aboutBody"
  | "loginMessage"
  | "footerText";

interface HomepageEditorProps {
  branding: AcademyBranding;

  disabled?: boolean;

  onChange: (
    field: HomepageField,
    value: string
  ) => void;
}

const fields: {
  name: HomepageField;
  label: string;
  placeholder: string;
  multiline: boolean;
  rows?: number;
}[] = [
    {
      name: "tagline",
      label: "Tagline",
      placeholder: "A short introduction to your academy",
      multiline: false,
    },
    {
      name: "heroTitle",
      label: "Hero heading",
      placeholder: "Sharpen your practice.",
      multiline: false,
    },
    {
      name: "heroBody",
      label: "Hero description",
      placeholder: "Introduce your academy and its courses.",
      multiline: true,
      rows: 4,
    },
    {
      name: "aboutTitle",
      label: "About section heading",
      placeholder: "About the academy",
      multiline: false,
    },
    {
      name: "aboutBody",
      label: "About section description",
      placeholder: "Tell students about your academy.",
      multiline: true,
      rows: 6,
    },
    {
      name: "loginMessage",
      label: "Login page message",
      placeholder: "Welcome back to your academy.",
      multiline: true,
      rows: 3,
    },
    {
      name: "footerText",
      label: "Footer description",
      placeholder: "A short description for the website footer.",
      multiline: true,
      rows: 3,
    },
  ];

export default function HomepageEditor({
  branding,
  disabled = false,
  onChange,
}: HomepageEditorProps) {
  return (
    <section className="space-y-6">
      <div>
        <h3 className="font-semibold text-foreground">
          Website content
        </h3>

        <p className="mt-1 text-sm text-muted-foreground">
          Edit the text students see throughout your website.
        </p>
      </div>

      {fields.map((field) => (
        <div key={field.name} className="space-y-2">
          <Label htmlFor={`branding-${field.name}`}>
            {field.label}
          </Label>

          {field.multiline ? (
            <Textarea
              id={`branding-${field.name}`}
              name={field.name}
              value={branding[field.name]}
              placeholder={field.placeholder}
              rows={field.rows}
              readOnly={disabled}
              onChange={(event) =>
                onChange(
                  field.name,
                  event.target.value
                )
              }
              className="resize-y border-border
              leading-6 shadow-none"
            />
          ) : (
            <Input
              id={`branding-${field.name}`}
              name={field.name}
              value={branding[field.name]}
              placeholder={field.placeholder}
              readOnly={disabled}
              onChange={(event) =>
                onChange(
                  field.name,
                  event.target.value
                )
              }
              className="h-11 border-border shadow-none"
            />
          )}
        </div>
      ))}
    </section>
  );
}