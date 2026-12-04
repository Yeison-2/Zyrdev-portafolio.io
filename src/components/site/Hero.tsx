import { useEffect, useRef } from "react";
import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import { site } from "@/data/content";
import DepthPhoto from "./DepthPhoto";
import LiquidField from "./LiquidField";

export default function Hero() {
  const cueRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = cueRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        node.style.animationPlayState = entry.isIntersecting ? "running" : "paused";
      },
      { rootMargin: "80px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="top"
      className="relative border-b border-ink bg-paper"
      aria-labelledby="hero-title"
    >
      <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-[1440px] grid-cols-1 items-center gap-10 px-5 py-12 md:min-h-[calc(100svh-5rem)] md:grid-cols-12 md:gap-8 md:px-10 md:py-12">
        <div className="md:col-span-7">
          <div className="hero-meta flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-ink/25 pb-4">
            <span className="mono-label text-flame-ink">Yeison Stiven Romero Salinas</span>
            <span className="mono-label text-muted-foreground">Tunja, Boyacá</span>
            <span className="mono-label text-muted-foreground">A un semestre de graduarme</span>
          </div>

          <h1
            id="hero-title"
            className="mt-7 font-display text-[clamp(4.1rem,12.4vw,10.8rem)] uppercase leading-[0.8] tracking-[-0.065em]"
          >
            <span className="hero-line block">
              <span className="hero-line-inner block">Yeison</span>
            </span>
            <span className="hero-line block">
              <span className="hero-romero relative inline-block">
                <span className="hero-romero-block absolute inset-0 bg-flame" aria-hidden="true" />
                <span className="hero-line relative block">
                  <span className="hero-line-inner block px-2 pb-2 pt-1 text-ink">Romero</span>
                </span>
              </span>
            </span>
          </h1>

          <p className="hero-tagline mt-6 max-w-xl font-serif text-2xl italic leading-tight md:text-3xl">
            Código que aguanta el uso real.
          </p>

          <div className="hero-body mt-7 max-w-[42rem] space-y-4">
            <p className="font-mono text-[0.72rem] uppercase leading-relaxed tracking-[0.08em] text-ink">
              {site.role} · {site.focus}
            </p>
            <p className="max-w-xl text-[1.02rem] leading-relaxed text-muted-foreground md:text-[1.08rem]">
              {site.intro}
            </p>
          </div>

          <div className="hero-actions mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="cta-wipe group inline-flex min-h-12 items-center gap-3 border border-ink bg-ink px-5 py-3 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-paper transition-colors hover:border-flame hover:text-ink"
            >
              <span className="relative z-10 inline-flex items-center gap-3">
                Ver 4 proyectos
                <ArrowDownRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </a>
            <a
              href={`mailto:${site.email}`}
              className="group inline-flex min-h-12 items-center gap-3 border border-ink px-5 py-3 font-mono text-[0.7rem] uppercase tracking-[0.12em] transition-colors hover:bg-paper-2"
            >
              Escríbeme
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="hero-foot mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-ink/25 pt-4">
            <span className="flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.1em] text-muted-foreground">
              <MapPin size={13} aria-hidden="true" />
              {site.location}
            </span>
            <span className="font-mono text-[0.66rem] uppercase tracking-[0.1em] text-muted-foreground">
              {site.status}
            </span>
          </div>
        </div>

        <div className="relative md:col-span-5 md:pl-4">
          <div
            className="parallax-deco absolute -right-2 -top-2 h-full w-full border border-ink bg-flame md:-right-3 md:-top-3"
            aria-hidden="true"
          />
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-ink bg-paper-2">
            <div className="liquid-fallback absolute inset-0" aria-hidden="true" />
            <LiquidField />
            <div className="absolute inset-x-[14%] bottom-[8%] top-[12%] border border-ink bg-paper p-2 shadow-[10px_10px_0_0_rgba(17,16,14,0.16)]">
              <DepthPhoto
                alt="Yeison Stiven Romero Salinas, desarrollador de software"
                className="h-full w-full"
                depth="/yeison.depth.png"
              />
            </div>
            <span className="absolute left-3 top-3 border border-ink bg-paper px-2 py-1 font-mono text-[0.66rem] uppercase tracking-[0.14em]">
              Zyrdev / 2026
            </span>
            <span className="absolute bottom-3 right-3 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-ink [writing-mode:vertical-rl]">
              Android · Backend · Linux
            </span>
          </div>
        </div>
      </div>

      <div className="border-t border-ink">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-3 md:px-10">
          <span className="mono-label text-muted-foreground">Desliza para ver el trabajo</span>
          <span ref={cueRef} className="scroll-cue font-mono text-[0.65rem] uppercase tracking-[0.16em] text-flame-ink">
            ↓
          </span>
          <span className="mono-label text-muted-foreground">01 — 04</span>
        </div>
      </div>
    </section>
  );
}
