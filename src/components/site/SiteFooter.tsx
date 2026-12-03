import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { site } from "@/data/content";

export default function SiteFooter() {
  const year = new Date().getFullYear();
  const [motionOn, setMotionOn] = useState(true);

  useEffect(() => {
    const sync = () => {
      setMotionOn(document.documentElement.dataset.motion !== "off");
    };
    sync();
    window.addEventListener("motionchange", sync);
    return () => window.removeEventListener("motionchange", sync);
  }, []);

  const toggleMotion = () => {
    const next = !motionOn;
    setMotionOn(next);
    document.documentElement.dataset.motion = next ? "on" : "off";
    try {
      window.localStorage.setItem("zyrdev-motion", next ? "on" : "off");
    } catch {
      // Sin almacenamiento, el control sigue funcionando en esta sesión.
    }
    window.dispatchEvent(new Event("motionchange"));
  };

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
            <button
              type="button"
              onClick={toggleMotion}
              className="mt-4 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-muted-foreground underline decoration-ink/30 underline-offset-4 transition-colors hover:text-ink"
            >
              {motionOn ? "Pausar movimiento" : "Reanudar movimiento"}
            </button>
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
                rel="me noopener noreferrer"
                className="link-underline w-fit text-[0.9rem] text-muted-foreground hover:text-ink"
              >
                GitHub
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="me noopener noreferrer"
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
            Tipografías: Archivo Black, Instrument Serif, Public Sans, IBM Plex Mono
            (OFL). Avatar: Androidify. Foto: Yeison Romero. Android es una marca de
            Google LLC.
          </p>
        </div>

        <div className="mt-4 border-t border-ink/20 pt-3">
          <p className="max-w-[90ch] font-mono text-[0.6rem] uppercase leading-relaxed tracking-[0.08em] text-muted-foreground">
            Privacidad: sin cookies ni analítica. Tu preferencia de movimiento se
            guarda en este navegador. El correo se usa solo para responderte.
            Alojamiento: Netlify.{" "}
            <a
              href="/privacidad"
              className="underline decoration-1 underline-offset-4 hover:text-ink"
            >
              Aviso de privacidad
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
