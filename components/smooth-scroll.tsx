"use client";

import Lenis from "lenis";
import { useEffect } from "react";

export function SmoothScroll() {
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;

    function sync() {
      if (media.matches) {
        lenis?.destroy();
        lenis = null;
        return;
      }
      if (!lenis) {
        lenis = new Lenis({
          autoRaf: true,
          smoothWheel: true,
          lerp: 0.085,
          anchors: true,
          allowNestedScroll: true,
        });
      }
    }

    sync();
    media.addEventListener("change", sync);
    return () => {
      media.removeEventListener("change", sync);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  return null;
}
