"use client";

import {
  useCallback,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";

interface UseDocumentViewerOptions {
  totalPages: number;
  initialPage?: number;
  initialZoom?: number;
}

const MIN_ZOOM = 50;
const MAX_ZOOM = 200;
const ZOOM_STEP = 25;

function clampZoom(value: number) {
  return Math.max(
    MIN_ZOOM,
    Math.min(MAX_ZOOM, value)
  );
}

function clampPage(
  value: number,
  totalPages: number
) {
  return Math.max(
    1,
    Math.min(Math.trunc(value), Math.max(1, totalPages))
  );
}

export function useDocumentViewer({
  totalPages,
  initialPage = 1,
  initialZoom = 100,
}: UseDocumentViewerOptions) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const [page, setPage] = useState(() =>
    clampPage(initialPage, totalPages)
  );

  const [zoom, setZoom] = useState(() =>
    clampZoom(initialZoom)
  );

  const currentPage = clampPage(page, totalPages);

  const canGoNext =
    totalPages > 0 && currentPage < totalPages;

  const canGoPrevious = currentPage > 1;

  const canZoomIn = zoom < MAX_ZOOM;

  const canZoomOut = zoom > MIN_ZOOM;

  const goToPage = useCallback(
    (nextPage: number) => {
      if (
        !Number.isInteger(nextPage) ||
        nextPage < 1 ||
        nextPage > totalPages
      ) {
        return;
      }

      setPage(nextPage);

      scrollRef.current?.scrollTo({
        top: 0,
        left: 0,
        behavior: "auto",
      });
    },
    [totalPages]
  );

  const nextPage = useCallback(() => {
    goToPage(currentPage + 1);
  }, [currentPage, goToPage]);

  const previousPage = useCallback(() => {
    goToPage(currentPage - 1);
  }, [currentPage, goToPage]);

  const zoomIn = useCallback(() => {
    setZoom((value) =>
      clampZoom(value + ZOOM_STEP)
    );
  }, []);

  const zoomOut = useCallback(() => {
    setZoom((value) =>
      clampZoom(value - ZOOM_STEP)
    );
  }, []);

  const resetZoom = useCallback(() => {
    setZoom(100);

    scrollRef.current?.scrollTo({
      left: 0,
      behavior: "auto",
    });
  }, []);

  const resetViewer = useCallback(() => {
    setPage(clampPage(initialPage, totalPages));
    setZoom(clampZoom(initialZoom));

    scrollRef.current?.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });
  }, [initialPage, initialZoom, totalPages]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (
        event.target !== event.currentTarget ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey
      ) {
        return;
      }

      switch (event.key) {
        case "ArrowLeft":
          event.preventDefault();
          previousPage();
          break;

        case "ArrowRight":
          event.preventDefault();
          nextPage();
          break;

        case "Home":
          event.preventDefault();
          goToPage(1);
          break;

        case "End":
          event.preventDefault();
          goToPage(totalPages);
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
    },
    [
      previousPage,
      nextPage,
      goToPage,
      totalPages,
      zoomIn,
      zoomOut,
      resetZoom,
    ]
  );

  return {
    scrollRef,

    currentPage,
    totalPages,
    zoom,

    canGoNext,
    canGoPrevious,
    canZoomIn,
    canZoomOut,

    goToPage,
    nextPage,
    previousPage,

    zoomIn,
    zoomOut,
    resetZoom,

    resetViewer,
    handleKeyDown,
  };
}

export default useDocumentViewer;