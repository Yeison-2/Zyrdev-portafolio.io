import { useEffect, useRef } from "react";

/**
 * Parallax mínimo para bloques decorativos. No toca texto de lectura.
 * Respeta prefers-reduced-motion y se detiene al desmontar.
 */
export function useParallax<T extends HTMLElement>(speed = 0.06, max = 48) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const offset = Math.min(window.scrollY * speed, max);
        element.style.transform = `translate3d(0, ${offset}px, 0)`;
      });
    };

    window.addEventListener("scroll", update, { passive: true });
    update();

    return () => {
      window.removeEventListener("scroll", update);
      cancelAnimationFrame(frame);
    };
  }, [speed, max]);

  return ref;
}
