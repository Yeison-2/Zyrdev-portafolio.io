import { createElement, useEffect, useState } from "react";
import "img-auto-parallax/define";

type DepthPhotoProps = {
  src?: string;
  alt: string;
  className?: string;
  depth?: string;
};

/**
 * La foto real con profundidad estimada en el dispositivo.
 * El componente se monta siempre; con reduced motion se apaga el idle,
 * pero se mantiene el nodo y el hover iniciado por el usuario.
 */
export default function DepthPhoto({
  src = "/yeison.png",
  alt,
  className = "",
  depth,
}: DepthPhotoProps) {
  const [reduce, setReduce] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduce(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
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
        trigger: "hover",
        idle: reduce ? "none" : "sway",
        "focus-blur": "0.05",
        loading: "eager",
        ...(depth ? { "src-depth": depth } : {}),
      })}
    </div>
  );
}
