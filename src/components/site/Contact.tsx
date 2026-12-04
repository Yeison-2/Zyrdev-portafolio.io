import { useState } from "react";
import { ArrowUpRight, Check, Copy, Github, Linkedin, MapPin } from "lucide-react";
import { site } from "@/data/content";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 border-b border-ink bg-ink py-14 text-paper md:scroll-mt-20 md:py-20"
      aria-labelledby="contact-title"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="contact-head flex flex-col justify-between gap-5 border-b border-paper/25 pb-5 md:flex-row md:items-end">
          <div>
            <span className="mono-label text-flame">04 / Contacto</span>
            <h2
              id="contact-title"
              className="contact-title mt-2 max-w-[12ch] font-display text-[clamp(3rem,8vw,7.5rem)] leading-[0.84] tracking-[-0.06em]"
            >
              ¿Construimos algo?
            </h2>
          </div>
          <p className="contact-intro max-w-[32ch] font-mono text-[0.66rem] uppercase leading-relaxed tracking-[0.1em] text-paper/60 md:text-right">
            Busco un puesto junior en backend, Android o infraestructura.
          </p>
        </div>

        <div className="contact-body mt-10 grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <a
              href={`mailto:${site.email}`}
              className="contact-email group flex max-w-full items-center gap-3 border-b border-paper/40 pb-3 font-display text-[clamp(1.05rem,4.4vw,2.8rem)] leading-[1.05] tracking-[-0.06em] transition-colors hover:border-flame hover:text-flame"
            >
              <span className="break-words">
                {site.email.split("@")[0]}@<wbr />
                {site.email.split("@")[1]}
              </span>
              <ArrowUpRight
                size={28}
                className="shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex min-h-11 items-center gap-2 border border-paper/40 px-4 py-2 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-paper transition-colors hover:border-flame hover:text-flame"
              >
                {copied ? <Check size={14} className="check-pop" aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                {copied ? "Copiado" : "Copiar correo"}
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? "Correo copiado al portapapeles" : ""}
              </span>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex min-h-11 items-center gap-2 border border-flame bg-flame px-4 py-2 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-ink transition-colors hover:bg-paper"
              >
                Abrir correo
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>

            <p className="mt-8 max-w-[46ch] text-[1rem] leading-relaxed text-paper/70">
              ¿Tienes una vacante junior o un proyecto backend o Android? Cuéntame qué
              hay que construir, para quién y con qué stack. Te respondo con las preguntas
              que falten y una idea de cómo lo abordaría.
            </p>
          </div>

          <div className="md:col-span-5 md:pl-8">
            <div className="border-t border-paper/25 pt-4">
              <span className="mono-label text-paper/50">Dónde estoy</span>
              <p className="mt-2 flex items-center gap-2 text-[0.95rem]">
                <MapPin size={15} className="text-flame" aria-hidden="true" />
                {site.location}
              </p>
              <p className="mt-1 font-mono text-[0.66rem] uppercase tracking-[0.08em] text-paper/60">
                {site.availability} · {site.english}
              </p>
            </div>

            <div className="mt-6 border-t border-paper/25 pt-4">
              <span className="mono-label text-paper/50">Enlaces</span>
              <div className="mt-2 flex flex-col gap-2">
                <a
                  href={site.github}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="group flex min-h-11 items-center justify-between gap-4 border-b border-paper/20 py-2 text-[0.95rem] transition-colors hover:text-flame"
                >
                  <span className="flex items-center gap-2">
                    <Github size={15} aria-hidden="true" />
                    github.com/Yeison-2
                  </span>
                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="group flex min-h-11 items-center justify-between gap-4 border-b border-paper/20 py-2 text-[0.95rem] transition-colors hover:text-flame"
                >
                  <span className="flex items-center gap-2">
                    <Linkedin size={15} aria-hidden="true" />
                    linkedin.com/in/zyrdev
                  </span>
                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-flame" aria-hidden="true" />
              <span className="font-mono text-[0.64rem] uppercase tracking-[0.12em] text-paper/70">
                {site.status}
              </span>
            </div>
            <p className="mt-4 max-w-[40ch] font-mono text-[0.64rem] uppercase leading-relaxed tracking-[0.08em] text-paper/60">
              Referencias y certificados disponibles a solicitud.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
