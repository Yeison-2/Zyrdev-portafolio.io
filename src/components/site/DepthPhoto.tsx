import { createElement, useEffect } from "react";

type DepthPhotoProps = {
  src?: string;
  alt: string;
  className?: string;
  depth?: string;
};

/**
 * La foto real con profundidad estimada en el dispositivo.
 * Si WebGPU/WebGL no está disponible, el WebComponent se queda como una imagen plana.
 * La imagen de respaldo garantiza que el hueco nunca quede vacío.
 */
export default function DepthPhoto({
  src = "/yeison.png",
  alt,
  className = "",
  depth,
}: DepthPhotoProps) {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let alive = true;
    const load = () => {
      if (!alive) return;
      import("img-auto-parallax/define").catch(() => {
        // El fallback <img> sigue visible; no hay nada más que hacer.
      });
    };

    const idleWindow = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof idleWindow.requestIdleCallback === "function") {
      const id = idleWindow.requestIdleCallback(load, { timeout: 1800 });
      return () => {
        alive = false;
        idleWindow.cancelIdleCallback?.(id);
      };
    }

    const timer = window.setTimeout(load, 1000);
    return () => {
      alive = false;
      window.clearTimeout(timer);
    };
  }, []);

  const canSway =
    typeof window !== "undefined" &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  return (
    <div className={`depth-frame ${className}`}>
      <img
        src={src}
        alt={alt}
        className="depth-fallback"
        width={460}
        height={460}
        loading="eager"
        decoding="async"
      />
      {createElement("img-auto-parallax", {
        src,
        alt: "",
        "aria-hidden": "true",
        width: "460",
        height: "460",
        model: "fastdepth",
        strength: "0.04",
        trigger: "hover gyro scroll",
        idle: canSway ? "sway" : "none",
        "focus-blur": "0.1",
        loading: "eager",
        ...(depth ? { "src-depth": depth } : {}),
      })}
    </div>
  );
}
