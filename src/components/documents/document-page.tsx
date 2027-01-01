"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

export interface DocumentPageSize {
  width: number;
  height: number;
}

interface DocumentPageProps {
  fileId: string;
  pageNumber: number;
  size: DocumentPageSize;
  priority?: boolean;
}

export default function DocumentPage({
  fileId,
  pageNumber,
  size,
  priority = false,
}: DocumentPageProps) {
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);

  const src =
    `/files/${encodeURIComponent(fileId)}/${pageNumber}`;

  function handleRetry() {
    setError(false);
    setRetry((value) => value + 1);
  }

  if (error) {
    return (
      <div
        role="alert"
        className="flex min-h-72 flex-col items-center
        justify-center gap-4 bg-white px-6 text-center"
      >
        <p className="text-sm font-medium text-slate-800">
          Unable to load page {pageNumber}
        </p>

        <p className="max-w-sm text-sm leading-6 text-slate-500">
          Check your connection or wait a few minutes
          before trying again.
        </p>

        <Button
          type="button"
          variant="outline"
          onClick={handleRetry}
        >
          Try again
        </Button>
      </div>
    );
  }

  return (
    <figure
      aria-label={`Document page ${pageNumber}`}
      className="w-full overflow-hidden bg-white
      shadow-[0_1px_5px_rgba(15,23,42,0.08)]"
    >
      {/* Personalized watermarked images must use a native img. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        key={`${fileId}-${pageNumber}-${retry}`}
        src={src}
        width={size.width}
        height={size.height}
        alt={`Document page ${pageNumber}`}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
        onError={() => setError(true)}
        className="block h-auto w-full select-none"
      />
    </figure>
  );
}