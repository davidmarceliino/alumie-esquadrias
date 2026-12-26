"use client";

import { useEffect } from "react";

const WHATSAPP_LINK = 'a[href*="wa.me"]';

/**
 * One delegated listener for the whole page:
 * - a single confirmation pulse on every WhatsApp CTA;
 * - the arrow blurs while the pulse travels, then sharpens again.
 * Cheap by design: no per-button state, no observers, no timers left behind.
 */
export function MotionBridge() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const cleanups = new Set<() => void>();

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || reduce.matches) return;

      const target = event.target;
      if (!(target instanceof Element)) return;

      const link = target.closest<HTMLAnchorElement>(WHATSAPP_LINK);
      if (!link || link.dataset.confirming === "true") return;

      const anchor: HTMLAnchorElement = link;
      const rect = anchor.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      anchor.dataset.confirming = "true";
      anchor.classList.add("is-confirming");

      const ring = document.createElement("span");
      ring.className = "confirm-ring";
      ring.setAttribute("aria-hidden", "true");
      ring.style.left = `${rect.left + rect.width / 2}px`;
      ring.style.top = `${rect.top + rect.height / 2}px`;
      ring.style.width = `${Math.max(rect.width, rect.height)}px`;
      ring.style.height = `${Math.max(rect.width, rect.height)}px`;
      document.body.appendChild(ring);

      const animation = ring.animate(
        [
          { transform: "translate(-50%, -50%) scale(0.55)", opacity: 0.85 },
          { transform: "translate(-50%, -50%) scale(1.45)", opacity: 0 },
        ],
        { duration: 400, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
      );

      const removeRing = () => ring.remove();
      animation.addEventListener("finish", removeRing);

      const reset = window.setTimeout(() => {
        anchor.classList.remove("is-confirming");
        delete anchor.dataset.confirming;
        cleanups.delete(resetCleanup);
      }, 440);

      function resetCleanup() {
        window.clearTimeout(reset);
        anchor.classList.remove("is-confirming");
        delete anchor.dataset.confirming;
        ring.remove();
      }

      cleanups.add(resetCleanup);
    };

    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      for (const cleanup of cleanups) cleanup();
      cleanups.clear();
    };
  }, []);

  return null;
}
