import { useEffect } from "react";

export function useSpatialPointer() {
  useEffect(() => {
    const desktop = matchMedia("(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const field = document.querySelector<HTMLElement>(".spatial-field");
    let surface: HTMLElement | null = null;
    let frame = 0;
    let pending: PointerEvent;

    const reset = () => {
      surface?.removeAttribute("data-spatial-active");
      surface = null;
      field?.style.removeProperty("--field-x");
      field?.style.removeProperty("--field-y");
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const update = () => {
      frame = 0;
      const { target, clientX, clientY } = pending;
      const next = target instanceof Element
        ? target.closest<HTMLElement>(".spatial-panel, .spatial-card")
        : null;
      if (surface !== next) surface?.removeAttribute("data-spatial-active");
      surface = next;
      if (surface) {
        const bounds = surface.getBoundingClientRect();
        const x = Math.min(1, Math.max(0, (clientX - bounds.left) / bounds.width));
        const y = Math.min(1, Math.max(0, (clientY - bounds.top) / bounds.height));
        surface.style.setProperty("--tilt-x", `${(0.5 - y) * 5}deg`);
        surface.style.setProperty("--tilt-y", `${(x - 0.5) * 6}deg`);
        surface.style.setProperty("--light-x", `${(x - 0.5) * bounds.width}px`);
        surface.style.setProperty("--light-y", `${(y - 0.5) * bounds.height}px`);
        surface.setAttribute("data-spatial-active", "");
      }
      field?.style.setProperty("--field-x", `${(clientX / innerWidth - 0.5) * 16}px`);
      field?.style.setProperty("--field-y", `${(clientY / innerHeight - 0.5) * 12}px`);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pending = event;
      if (!frame) frame = requestAnimationFrame(update);
    };
    const sync = () => {
      window.removeEventListener("pointermove", move);
      reset();
      if (desktop.matches) window.addEventListener("pointermove", move, { passive: true });
    };
    sync();
    desktop.addEventListener("change", sync);
    document.documentElement.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("blur", reset);
      document.documentElement.removeEventListener("pointerleave", reset);
      desktop.removeEventListener("change", sync);
      reset();
    };
  }, []);
}
