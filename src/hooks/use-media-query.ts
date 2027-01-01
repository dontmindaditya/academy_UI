"use client";

import {
  useCallback,
  useSyncExternalStore,
} from "react";

export function useMediaQuery(
  query: string,
  serverValue = false
): boolean {
  const subscribe = useCallback(
    (callback: () => void) => {
      const media = window.matchMedia(query);

      media.addEventListener("change", callback);

      return () => {
        media.removeEventListener(
          "change",
          callback
        );
      };
    },
    [query]
  );

  const getSnapshot = useCallback(() => {
    return window.matchMedia(query).matches;
  }, [query]);

  const getServerSnapshot = useCallback(() => {
    return serverValue;
  }, [serverValue]);

  return useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );
}

export function useIsMobile() {
  return useMediaQuery("(max-width: 767px)");
}

export function useIsTablet() {
  return useMediaQuery(
    "(min-width: 768px) and (max-width: 1023px)"
  );
}

export function useIsDesktop() {
  return useMediaQuery("(min-width: 1024px)");
}

export function useReducedMotion() {
  return useMediaQuery(
    "(prefers-reduced-motion: reduce)"
  );
}

export default useMediaQuery;