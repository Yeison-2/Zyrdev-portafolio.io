import { createElement } from "react";
import "img-auto-parallax/define";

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
  const reduce =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const canSway =
    !reduce &&
    typeof window !== "undefined" &&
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
      {!reduce &&
        createElement("img-auto-parallax", {
          src,
          alt: "",
          "aria-hidden": "true",
          width: "460",
          height: "460",
          model: "fastdepth",
          strength: "0.04",
          trigger: "hover gyro",
          idle: canSway ? "sway" : "none",
          "focus-blur": "0.1",
          loading: "eager",
          ...(depth ? { "src-depth": depth } : {}),
        })}
    </div>
  );
}
