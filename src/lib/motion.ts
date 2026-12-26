const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia(REDUCED_MOTION).matches
  );
}

/**
 * Expands a dialog out of the element that opened it, so the interface keeps
 * its spatial story: the card does not vanish, it becomes the dialog.
 * Falls back to no animation when motion is reduced or the API is missing.
 */
export function expandFrom(
  dialog: HTMLDialogElement,
  origin: HTMLElement | null | undefined,
) {
  if (!origin || prefersReducedMotion() || typeof dialog.animate !== "function") {
    return;
  }

  const from = origin.getBoundingClientRect();
  const to = dialog.getBoundingClientRect();

  if (!from.width || !from.height || !to.width || !to.height) return;

  const scaleX = from.width / to.width;
  const scaleY = from.height / to.height;
  const dx = from.left + from.width / 2 - (to.left + to.width / 2);
  const dy = from.top + from.height / 2 - (to.top + to.height / 2);

  dialog.animate(
    [
      {
        opacity: 0.35,
        transform: `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px) scale(${scaleX.toFixed(4)}, ${scaleY.toFixed(4)})`,
      },
      {
        opacity: 1,
        transform: "translate(0, 0) scale(1, 1)",
      },
    ],
    {
      duration: 380,
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
    },
  );
}
