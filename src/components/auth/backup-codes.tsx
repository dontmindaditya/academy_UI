"use client";

import { useState } from "react";

import {
  Check,
  Copy,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

interface BackupCodesProps {
  codes: string[];
  onContinue: () => void;
}

export default function BackupCodes({
  codes,
  onContinue,
}: BackupCodesProps) {
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  async function copyCodes() {
    try {
      await navigator.clipboard.writeText(
        codes.join("\n")
      );

      setCopied(true);
      setError("");
    } catch {
      setError("Select and copy the codes manually.");
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2
          className="text-2xl font-semibold
          tracking-tight text-foreground"
        >
          Save your backup codes
        </h2>

        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          Store these codes somewhere secure. Each code
          can be used once if you lose access to your
          authenticator app.
        </p>

        <p className="mt-2 text-sm font-medium text-foreground">
          These codes are shown only once.
        </p>
      </div>

      <div
        className="grid grid-cols-1 gap-3 rounded-lg
        border border-border bg-muted/50
        p-5 sm:grid-cols-2"
      >
        {codes.map((code, index) => (
          <code
            key={index}
            className="select-all break-all font-mono
            text-sm tracking-wide text-foreground"
          >
            {code}
          </code>
        ))}
      </div>

      <Button
        type="button"
        variant="outline"
        onClick={copyCodes}
        className="h-10 gap-2"
      >
        {copied ? (
          <Check className="size-4" />
        ) : (
          <Copy className="size-4" />
        )}

        {copied ? "Copied" : "Copy codes"}
      </Button>

      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}

      <div className="flex items-start gap-3">
        <Checkbox
          id="backup-codes-saved"
          checked={saved}
          onCheckedChange={(checked) =>
            setSaved(checked === true)
          }
          className="mt-1 data-[state=checked]:bg-primary"
        />

        <label
          htmlFor="backup-codes-saved"
          className="cursor-pointer text-sm
          leading-6 text-foreground/90"
        >
          I have saved my backup codes in a secure place.
        </label>
      </div>

      <Button
        type="button"
        disabled={!saved}
        onClick={onContinue}
        className="h-11 w-full bg-primary text-primary-foreground hover:bg-primary"
      >
        Continue
      </Button>
    </div>
  );
}