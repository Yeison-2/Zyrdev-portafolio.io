import { ArrowUp } from "lucide-react";
import { site } from "@/data/content";

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-paper py-10" role="contentinfo">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#top" className="font-display text-[2rem] tracking-[-0.06em]">
              ZYRDEV
            </a>
            <p className="mt-2 max-w-[30ch] font-mono text-[0.64rem] uppercase leading-relaxed tracking-[0.1em] text-muted-foreground">
              {site.role} · {site.focus}
            </p>
            <p className="mt-3 max-w-[34ch] text-[0.9rem] leading-relaxed text-muted-foreground">
              {site.location}. Disponible para trabajo remoto o presencial en Tunja.
            </p>
          </div>

          <div className="md:col-span-3">
            <span className="mono-label text-muted-foreground">Índice</span>
            <nav className="mt-3 flex flex-col gap-1.5" aria-label="Navegación del pie">
              {[
                ["Trabajo", "#work"],
                ["Trayectoria", "#trajectory"],
                ["Sobre mí", "#about"],
                ["Contacto", "#contact"],
              ].map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  className="link-underline w-fit text-[0.9rem] text-muted-foreground hover:text-ink"
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>

          <div className="md:col-span-3">
            <span className="mono-label text-muted-foreground">Contacto</span>
            <div className="mt-3 flex flex-col gap-1.5">
              <a
                href={`mailto:${site.email}`}
                className="link-underline w-fit text-[0.9rem] text-muted-foreground hover:text-ink"
              >
                {site.email}
              </a>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline w-fit text-[0.9rem] text-muted-foreground hover:text-ink"
              >
                GitHub
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline w-fit text-[0.9rem] text-muted-foreground hover:text-ink"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div className="flex items-start md:col-span-1 md:justify-end">
            <a
              href="#top"
              className="group inline-flex h-11 w-11 items-center justify-center border border-ink transition-colors hover:bg-ink hover:text-paper"
              aria-label="Volver arriba"
            >
              <ArrowUp
                size={18}
                className="transition-transform group-hover:-translate-y-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-ink/30 pt-4 md:flex-row md:items-center">
          <p className="font-mono text-[0.66rem] uppercase tracking-[0.08em] text-muted-foreground">
            © {year} Yeison Stiven Romero Salinas · Zyrdev
          </p>
          <p className="max-w-[60ch] font-mono text-[0.66rem] uppercase leading-relaxed tracking-[0.08em] text-muted-foreground md:text-right">
            Tipografías: Archivo Black, Instrument Serif, Public Sans, IBM Plex Mono.
            Avatar: Androidify. Foto: Yeison Romero.
          </p>
        </div>
      </div>
    </footer>
  );
}
