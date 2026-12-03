import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/data/content";

const nav = [
  { n: "01", label: "Trabajo", href: "#work" },
  { n: "02", label: "Trayectoria", href: "#trajectory" },
  { n: "03", label: "Sobre mí", href: "#about" },
  { n: "04", label: "Contacto", href: "#contact" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ids = nav.map((item) => item.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));
    const hero = document.getElementById("top");
    const observed = hero ? [hero, ...sections] : sections;
    if (observed.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (!visible[0]) return;
        const id = visible[0].target.id;
        setActive(id === "top" ? "" : id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.2, 0.5, 0.8] },
    );

    observed.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const main = document.getElementById("contenido");
    if (open) main?.setAttribute("inert", "");
    else main?.removeAttribute("inert");
    return () => {
      document.body.style.overflow = "";
      main?.removeAttribute("inert");
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const menu = menuRef.current;
    const focusables = menu?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled])',
    );
    const raf = window.requestAnimationFrame(() => {
      focusables?.[0]?.focus();
    });

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      window.cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-ink bg-paper">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:h-20 md:px-10">
        <a href="#top" className="group flex items-baseline gap-3" aria-label="Zyrdev, ir al inicio">
          <span className="font-display text-[1.35rem] tracking-[-0.06em] md:text-[1.6rem]">
            ZYRDEV
          </span>
          <span className="mono-label hidden text-muted-foreground sm:inline">
            Portafolio / 2026
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Navegación principal">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={active === item.href.slice(1) ? "location" : undefined}
              className="nav-link group flex items-baseline gap-1.5 text-sm font-medium text-ink"
            >
              <span className="nav-index mono-label text-[0.66rem] text-muted-foreground transition-colors group-hover:text-flame-ink">
                {item.n}
              </span>
              <span className="link-underline">{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-flame" aria-hidden="true" />
            <span className="mono-label text-[0.66rem]">{site.availability}</span>
          </span>
          <a
            href={`mailto:${site.email}`}
            className="cta-wipe border border-ink bg-ink px-4 py-2.5 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-paper transition-colors hover:border-flame hover:text-ink"
          >
            <span className="relative z-10">Hablemos</span>
          </a>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="flex h-11 w-11 items-center justify-center border border-ink md:hidden"
          aria-expanded={open}
          aria-controls={open ? "mobile-menu" : undefined}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
        >
          {open ? <X size={20} className="menu-icon" /> : <Menu size={20} className="menu-icon" />}
        </button>
      </div>

      <div className="scroll-progress" aria-hidden="true" />

      {open && (
        <div
          id="mobile-menu"
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menú de navegación"
          className="menu-panel fixed inset-0 top-16 z-40 flex flex-col justify-between bg-paper px-5 pb-8 pt-10 md:hidden"
        >
          <nav className="flex flex-col" aria-label="Navegación móvil">
            {nav.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="menu-link flex items-baseline gap-4 border-b border-ink/25 py-5"
                style={{ animationDelay: `${90 + index * 45}ms` }}
              >
                <span className="mono-label text-muted-foreground">{item.n}</span>
                <span className="font-display text-4xl tracking-[-0.04em]">
                  {item.label}
                </span>
              </a>
            ))}
          </nav>
          <div className="menu-foot space-y-3">
            <p className="mono-label text-muted-foreground">{site.location}</p>
            <a
              href={`mailto:${site.email}`}
              className="flex min-h-12 items-center justify-center border border-ink bg-ink px-4 py-3 font-mono text-xs uppercase tracking-[0.12em] text-paper"
            >
              {site.email}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
