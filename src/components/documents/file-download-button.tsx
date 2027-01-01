"use client";

import { useState } from "react";

import { Download } from "lucide-react";

import { Button } from "@/components/ui/button";

export type DownloadAction = (
  fileId: string
) => Promise<
  | { path: string }
  | { error: string }
>;

interface FileDownloadButtonProps {
  fileId: string;
  downloadAction: DownloadAction;
  allowed: boolean;
  compact?: boolean;
}

export default function FileDownloadButton({
  fileId,
  downloadAction,
  allowed,
  compact = false,
}: FileDownloadButtonProps) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  if (!allowed) return null;

  async function handleDownload() {
    if (pending) return;

    setPending(true);
    setError("");

    try {
      const result = await downloadAction(fileId);

      if ("error" in result) {
        setError(result.error);
        return;
      }

      const url = new URL(
        result.path,
        window.location.origin
      );

      const expectedPath =
        `/files/${encodeURIComponent(fileId)}/download`;

      if (
        url.origin !== window.location.origin ||
        url.pathname !== expectedPath ||
        !url.searchParams.has("key")
      ) {
        setError("The download link is invalid.");
        return;
      }

      // The backend issues a single-use link.
      // Open it directly without a preliminary request.
      const link = document.createElement("a");

      link.href = url.href;
      link.rel = "noreferrer";

      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch {
      setError(
        "Unable to start the download. Please try again."
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="space-y-2">
      <Button
        type="button"
        variant="outline"
        disabled={pending}
        onClick={handleDownload}
        aria-label={
          pending ? "Preparing download" : "Download file"
        }
        className={`border-border bg-card shadow-none
        hover:bg-muted/50 ${compact ? "size-9 p-0" : "h-10 px-4"
          }`}
      >
        <Download className="size-4" />

        {!compact && (
          <span>
            {pending ? "Preparing..." : "Download"}
          </span>
        )}
      </Button>

      {error && (
        <p
          role="alert"
          className="max-w-64 text-xs leading-5 text-red-700"
        >
          {error}
        </p>
      )}
    </div>
  );
}