"use client";

import { flushSync } from "react-dom";

export type ThemeChoice = "light" | "dark" | "system";

interface ViewTransitionLike {
  finished: Promise<void>;
  skipTransition: () => void;
}

type DocumentWithTransition = Document & {
  startViewTransition?: (callback: () => void) => ViewTransitionLike;
};

let activeTransition: ViewTransitionLike | null = null;

function resolveTargetTheme(choice: ThemeChoice): "light" | "dark" {
  if (choice === "light" || choice === "dark") {
    return choice;
  }
  if (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  ) {
    return "dark";
  }
  return "light";
}

function applyRootThemeClass(resolved: "light" | "dark") {
  const root = document.documentElement;
  root.classList.toggle("dark", resolved === "dark");
  root.style.colorScheme = resolved;
}

/**
 * Switches theme using the native View Transitions API with a global
 * bottom-to-top clip-path reveal (550ms, cubic-bezier(0.76, 0, 0.24, 1)).
 * Falls back immediately on unsupported browsers or prefers-reduced-motion.
 */
export function switchThemeWithTransition(
  choice: ThemeChoice,
  setTheme: (theme: string) => void
) {
  if (typeof document === "undefined" || typeof window === "undefined") {
    setTheme(choice);
    return;
  }

  const nextResolved = resolveTargetTheme(choice);
  const currentResolved: "light" | "dark" =
    document.documentElement.classList.contains("dark") ? "dark" : "light";

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const doc = document as DocumentWithTransition;

  // No visual change needed, reduced motion, or unsupported browser -> switch immediately.
  if (
    nextResolved === currentResolved ||
    reducedMotion ||
    typeof doc.startViewTransition !== "function"
  ) {
    setTheme(choice);
    return;
  }

  // Prevent overlapping animations during rapid toggles.
  if (activeTransition) {
    activeTransition.skipTransition();
    activeTransition = null;
  }

  const transition = doc.startViewTransition(() => {
    flushSync(() => {
      setTheme(choice);
      applyRootThemeClass(nextResolved);
    });
  });

  activeTransition = transition;
  transition.finished.finally(() => {
    if (activeTransition === transition) {
      activeTransition = null;
    }
  });
}
