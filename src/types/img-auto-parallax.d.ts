import type { DetailedHTMLProps, HTMLAttributes } from "react";

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "img-auto-parallax": DetailedHTMLProps<
        HTMLAttributes<HTMLElement>,
        HTMLElement
      > & {
        src?: string;
        alt?: string;
        width?: string;
        height?: string;
        model?: string;
        strength?: string;
        trigger?: string;
        idle?: string;
        "focus-blur"?: string;
        "src-depth"?: string;
        loading?: string;
      };
    }
  }
}

export {};
