"use client";

import {
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  RotateCcw,
  FileText,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import DocumentPagination from "./document-pagination";

import FileDownloadButton, {
  type DownloadAction,
} from "./file-download-button";

interface DocumentToolbarProps {
  fileId: string;
  fileName: string;

  currentPage: number;
  totalPages: number;

  zoom: number;
  fullscreen: boolean;

  downloadAllowed: boolean;
  downloadAction: DownloadAction;

  onPageChange: (page: number) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetZoom: () => void;
  onToggleFullscreen: () => void;
}

export default function DocumentToolbar({
  fileId,
  fileName,
  currentPage,
  totalPages,
  zoom,
  fullscreen,
  downloadAllowed,
  downloadAction,
  onPageChange,
  onZoomIn,
  onZoomOut,
  onResetZoom,
  onToggleFullscreen,
}: DocumentToolbarProps) {
  return (
    <div
      className="flex flex-wrap items-center
      justify-between gap-3 border-b border-border
      bg-card px-3 py-3 sm:px-5"
    >
      <div
        className="flex w-full min-w-0 items-center
        gap-2 lg:w-auto lg:flex-1"
      >
        <FileText
          aria-hidden="true"
          className="size-5 shrink-0 text-foreground"
        />

        <h3
          title={fileName}
          className="truncate text-sm font-medium text-foreground"
        >
          {fileName}
        </h3>
      </div>

      <DocumentPagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />

      <div className="flex flex-wrap items-center gap-1">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Zoom out"
          disabled={zoom <= 50}
          onClick={onZoomOut}
          className="size-9 text-muted-foreground"
        >
          <ZoomOut className="size-4" />
        </Button>

        <span
          aria-live="polite"
          className="min-w-12 text-center text-xs
          font-medium tabular-nums text-foreground/90"
        >
          {zoom}%
        </span>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Zoom in"
          disabled={zoom >= 200}
          onClick={onZoomIn}
          className="size-9 text-muted-foreground"
        >
          <ZoomIn className="size-4" />
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Reset zoom"
          onClick={onResetZoom}
          disabled={zoom === 100}
          className="size-9 text-muted-foreground"
        >
          <RotateCcw className="size-4" />
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={
            fullscreen
              ? "Exit fullscreen"
              : "Enter fullscreen"
          }
          onClick={onToggleFullscreen}
          className="size-9 text-muted-foreground"
        >
          {fullscreen ? (
            <Minimize2 className="size-4" />
          ) : (
            <Maximize2 className="size-4" />
          )}
        </Button>

        <FileDownloadButton
          fileId={fileId}
          allowed={downloadAllowed}
          downloadAction={downloadAction}
          compact
        />
      </div>
    </div>
  );
}