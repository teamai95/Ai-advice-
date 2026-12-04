"use client";

import { useCallback, useRef } from "react";

/** Scroll-snap carousel controls: scroll by one card width plus the gap. */
export function useCarousel(gap: number) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = useCallback(
    (dir: 1 | -1) => {
      const el = ref.current;
      const first = el?.firstElementChild as HTMLElement | null;
      if (!el || !first) return;
      el.scrollBy({ left: dir * (first.offsetWidth + gap), behavior: "smooth" });
    },
    [gap],
  );
  const prev = useCallback(() => scroll(-1), [scroll]);
  const next = useCallback(() => scroll(1), [scroll]);
  return { ref, prev, next };
}
