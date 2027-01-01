"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";

import { FileText } from "lucide-react";

import DocumentPage, {
  type DocumentPageSize,
} from "./document-page";

import DocumentToolbar from "./document-toolbar";

import type {
  DownloadAction,
} from "./file-download-button";

export interface DocumentFile {
  id: string;
  name: string;
  pages: DocumentPageSize[];
  downloadAllowed: boolean;
}

interface DocumentViewerProps {
  file: DocumentFile;
  downloadAction: DownloadAction;
}

const zoomClasses: Record<number, string> = {
  50: "w-[50%]",
  75: "w-[75%]",
  100: "w-full",
  125: "w-[125%]",
  150: "w-[150%]",
  175: "w-[175%]",
  200: "w-[200%]",
};

function DocumentReader({
  file,
  downloadAction,
}: DocumentViewerProps) {
  const viewerRef = useRef<HTMLDivElement>(null);

  const scrollRef = useRef<HTMLDivElement>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(100);
  const [fullscreen, setFullscreen] = useState(false);
  const [error, setError] = useState("");

  const totalPages = file.pages.length;

  const pageSize = file.pages[currentPage - 1];

  useEffect(() => {
    function handleFullscreenChange() {
      setFullscreen(
        document.fullscreenElement === viewerRef.current
      );
    }

    document.addEventListener(
      "fullscreenchange",
      handleFullscreenChange
    );

    return () => {
      document.removeEventListener(
        "fullscreenchange",
        handleFullscreenChange
      );
    };
  }, []);

  function changePage(page: number) {
    if (
      !Number.isInteger(page) ||
      page < 1 ||
      page > totalPages
    ) {
      return;
    }

    setCurrentPage(page);

    scrollRef.current?.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }

  function zoomIn() {
    setZoom((value) => Math.min(200, value + 25));
  }

  function zoomOut() {
    setZoom((value) => Math.max(50, value - 25));
  }

  function resetZoom() {
    setZoom(100);

    scrollRef.current?.scrollTo({
      left: 0,
      behavior: "instant",
    });
  }

  async function toggleFullscreen() {
    const viewer = viewerRef.current;

    if (!viewer) return;

    setError("");

    try {
      if (document.fullscreenElement === viewer) {
        await document.exitFullscreen();
      } else {
        await viewer.requestFullscreen();
      }
    } catch {
      setError(
        "Fullscreen is unavailable in this browser."
      );
    }
  }

  function handleKeyDown(
    event: KeyboardEvent<HTMLDivElement>
  ) {
    if (
      event.target !== event.currentTarget ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey
    ) {
      return;
    }

    switch (event.key) {
      case "ArrowRight":
        event.preventDefault();
        changePage(currentPage + 1);
        break;

      case "ArrowLeft":
        event.preventDefault();
        changePage(currentPage - 1);
        break;

      case "Home":
        event.preventDefault();
        changePage(1);
        break;

      case "End":
        event.preventDefault();
        changePage(totalPages);
        break;

      case "+":
      case "=":
        event.preventDefault();
        zoomIn();
        break;

      case "-":
        event.preventDefault();
        zoomOut();
        break;

      case "0":
        event.preventDefault();
        resetZoom();
        break;
    }
  }

  if (!totalPages || !pageSize) {
    return (
      <div
        className="flex min-h-72 flex-col items-center
        justify-center rounded-xl border
        border-border bg-muted/50 px-5
        text-center"
      >
        <FileText
          aria-hidden="true"
          className="mb-4 size-9 text-muted-foreground"
        />

        <h3 className="font-medium text-foreground">
          Document unavailable
        </h3>

        <p className="mt-2 text-sm text-muted-foreground">
          This document has no available pages.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={viewerRef}
      className={`flex min-w-0 flex-col overflow-hidden
      bg-card ${fullscreen
          ? "h-dvh w-full"
          : "rounded-xl border border-border"
        }`}
    >
      <DocumentToolbar
        fileId={file.id}
        fileName={file.name}
        currentPage={currentPage}
        totalPages={totalPages}
        zoom={zoom}
        fullscreen={fullscreen}
        downloadAllowed={file.downloadAllowed}
        downloadAction={downloadAction}
        onPageChange={changePage}
        onZoomIn={zoomIn}
        onZoomOut={zoomOut}
        onResetZoom={resetZoom}
        onToggleFullscreen={toggleFullscreen}
      />

      {error && (
        <p
          role="alert"
          className="bg-red-50 px-5 py-3
          text-sm text-red-700"
        >
          {error}
        </p>
      )}

      <div
        ref={scrollRef}
        tabIndex={0}
        role="region"
        aria-label={`${file.name}, page ${currentPage} of ${totalPages}`}
        onKeyDown={handleKeyDown}
        className={`min-h-0 overflow-auto bg-[#F1F5F9]
        p-3 outline-none focus-visible:ring-2
        focus-visible:ring-inset
        focus-visible:ring-ring
        sm:p-6 ${fullscreen
            ? "flex-1"
            : "h-[60dvh] min-h-[320px] max-h-[900px]"
          }`}
      >
        <div
          className={`mx-auto ${zoomClasses[zoom] ?? "w-full"
            }`}
        >
          <DocumentPage
            key={`${file.id}-${currentPage}`}
            fileId={file.id}
            pageNumber={currentPage}
            size={pageSize}
            priority
          />
        </div>
      </div>

      <div
        className="flex flex-wrap items-center
        justify-between gap-3 border-t
        border-border bg-card px-5 py-3"
      >
        <p
          aria-live="polite"
          className="text-xs text-muted-foreground"
        >
          Page {currentPage} of {totalPages}
        </p>

        <p className="hidden text-xs text-muted-foreground sm:block">
          Use ← and → to navigate pages
        </p>
      </div>
    </div>
  );
}

export default function DocumentViewer({
  file,
  downloadAction,
}: DocumentViewerProps) {
  return (
    <DocumentReader
      key={file.id}
      file={file}
      downloadAction={downloadAction}
    />
  );
}