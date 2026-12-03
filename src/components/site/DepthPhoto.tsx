import { createElement, useEffect, useState } from "react";

type DepthPhotoProps = {
  src?: string;
  alt: string;
  className?: string;
  depth?: string;
};

/**
 * La foto real con profundidad estimada en el dispositivo.
 * El movimiento se controla con data-motion en <html>, no con la preferencia
 * del sistema: así el hero no queda apagado por una configuración del navegador.
 */
export default function DepthPhoto({
  src = "/yeison.png",
  alt,
  className = "",
  depth,
}: DepthPhotoProps) {
  const [motionOn, setMotionOn] = useState(true);

  useEffect(() => {
    const sync = () => {
      setMotionOn(document.documentElement.dataset.motion !== "off");
    };
    sync();
    window.addEventListener("motionchange", sync);
    return () => window.removeEventListener("motionchange", sync);
  }, []);

  useEffect(() => {
    let alive = true;
    const load = () => {
      if (!alive) return;
      import("img-auto-parallax/define").catch(() => {
        // La foto de respaldo y su animación CSS siguen visibles.
      });
    };

    const idleWindow = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof idleWindow.requestIdleCallback === "function") {
      const id = idleWindow.requestIdleCallback(load, { timeout: 800 });
      return () => {
        alive = false;
        idleWindow.cancelIdleCallback?.(id);
      };
    }

    const timer = window.setTimeout(load, 350);
    return () => {
      alive = false;
      window.clearTimeout(timer);
    };
  }, []);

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
        strength: "0.07",
        trigger: motionOn ? "hover" : "none",
        idle: motionOn ? "sway" : "none",
        "focus-blur": "0.05",
        loading: "eager",
        ...(depth ? { "src-depth": depth } : {}),
      })}
    </div>
  );
}
