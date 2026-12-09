import { useEffect, type RefObject } from "react";

/** Subtle section tints for pointer hover and keyboard focus. */
export function useStudioHover(rootRef: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const colors = ["copper", "cobalt", "sage"];
    const cleanups: (() => void)[] = [];
    const surfaces = Array.from(
      root.querySelectorAll<HTMLElement>("[data-hover-surface]"),
    );

    function attach(element: HTMLElement) {
      const choose = () => {
        const previous = element.dataset.hoverColor;
        const available = colors.filter((color) => color !== previous);
        element.dataset.hoverColor =
          available[Math.floor(Math.random() * available.length)];
      };
      const enter = (event: PointerEvent) => {
        if (!finePointer.matches || event.pointerType === "touch") return;
        choose();
        element.dataset.surfaceActive = "true";
      };
      const leave = () => {
        if (
          !element.matches(":focus-visible") &&
          !element.querySelector(":focus-visible")
        ) {
          delete element.dataset.surfaceActive;
        }
      };
      const focus = () => {
        choose();
        element.dataset.surfaceActive = "true";
      };
      const blur = (event: FocusEvent) => {
        if (
          !(event.relatedTarget instanceof Node) ||
          !element.contains(event.relatedTarget)
        ) {
          delete element.dataset.surfaceActive;
        }
      };
      element.addEventListener("pointerenter", enter);
      element.addEventListener("pointerleave", leave);
      element.addEventListener("focusin", focus);
      element.addEventListener("focusout", blur);
      cleanups.push(() => {
        element.removeEventListener("pointerenter", enter);
        element.removeEventListener("pointerleave", leave);
        element.removeEventListener("focusin", focus);
        element.removeEventListener("focusout", blur);
        delete element.dataset.surfaceActive;
        delete element.dataset.hoverColor;
      });
    }
    surfaces.forEach(attach);
    const resetPointerColor = () => {
      if (finePointer.matches) return;
      surfaces.forEach((element) => {
        delete element.dataset.surfaceActive;
      });
    };
    finePointer.addEventListener("change", resetPointerColor);
    cleanups.push(() =>
      finePointer.removeEventListener("change", resetPointerColor),
    );
    return () => cleanups.forEach((cleanup) => cleanup());
  }, [rootRef]);
}
