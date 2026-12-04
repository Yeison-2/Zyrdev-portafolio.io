import { principles, site, skills } from "@/data/content";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-16 border-b border-ink bg-paper py-14 md:scroll-mt-20 md:py-20"
      aria-labelledby="about-title"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <SectionHeading
          index="03 / Sobre mí"
          title="El café primero, el código después."
          note="Empecé en Zetaquira, con agroindustria, y llegué a sistemas por la misma razón: hacer que las cosas funcionen mejor."
          id="about-title"
        />

        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <p className="about-quote max-w-[26ch] font-serif text-[clamp(2rem,4vw,3.4rem)] italic leading-[1.02]">
              “Los requisitos se levantan en la finca, no en la oficina.”
            </p>
            <div className="about-copy mt-8 grid max-w-[62ch] gap-5 text-[1rem] leading-relaxed text-muted-foreground">
              <p>
                Soy Yeison Stiven Romero Salinas, <strong className="text-ink">Zyrdev</strong>.
                Soy de Zetaquira y estudio Ingeniería de Sistemas en Tunja. Antes de escribir la
                primera línea de código, hablo con quien va a usar el sistema: para SAFC
                trabajé con caficultores de Zetaquira y de ahí salió una app para registrar
                la recolección, administrar empleados y calcular pagos. Después vienen el
                modelo de datos, los roles y las pruebas.
              </p>
              <p>
                Esa misma forma de trabajar está en el servidor del SIEPS, que quedó con
                manual, respaldos y una ISO que lo instala sola, y en la plataforma de
                solicitudes, con roles, auditoría y pruebas. Me interesa el backend tanto como
                la app: entender el dato, el permiso y la persona que está al otro lado.
              </p>
              <p>
                Terminé octavo semestre de Ingeniería de Sistemas en la Fundación
                Universitaria Juan de Castellanos; el noveno, el último, empieza en 2027-1.
                Me gradúo por semillero de investigación y busco un puesto junior donde
                pueda aportar en backend, Android o infraestructura, y seguir aprendiendo
                con un equipo.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center border border-ink px-4 py-2 font-mono text-[0.66rem] uppercase tracking-[0.12em] transition-colors hover:bg-ink hover:text-paper"
              >
                GitHub
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center border border-ink px-4 py-2 font-mono text-[0.66rem] uppercase tracking-[0.12em] transition-colors hover:bg-ink hover:text-paper"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex min-h-11 items-center border border-ink bg-flame px-4 py-2 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                Escríbeme
              </a>
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="about-plate relative mx-auto max-w-[22rem] md:ml-auto md:mr-0">
              <div className="absolute -left-3 -top-3 h-full w-full border border-ink bg-flame" aria-hidden="true" />
              <div className="relative border border-ink bg-paper p-2">
                <img
                  src={site.mascot}
                  alt="Avatar Androidify de Zyrdev"
                  className="aspect-square w-full object-cover"
                  width={1200}
                  height={1200}
                  loading="lazy"
                />
              </div>
              <span className="absolute -bottom-3 left-3 border border-ink bg-paper px-2 py-1 font-mono text-[0.66rem] uppercase tracking-[0.14em]">
                Alter ego
              </span>
            </div>
            <p className="mt-8 max-w-[28ch] font-mono text-[0.68rem] uppercase leading-relaxed tracking-[0.12em] text-muted-foreground md:ml-auto md:text-right">
              Café → sistemas → servidor. La ruta no fue recta, pero sí coherente.
            </p>
          </div>
        </div>

        <div className="mt-14 border-t border-ink pt-8">
          <div className="flex items-baseline justify-between gap-4">
            <span className="mono-label text-flame-ink">Herramientas</span>
            <span className="mono-label text-muted-foreground">Lo que uso, no lo que admiro</span>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((group) => (
              <div key={group.label} className="border-t border-ink pt-3">
                <h3 className="font-display text-[1.1rem] tracking-[-0.02em]">
                  {group.label}
                </h3>
                <p className="mt-2 font-mono text-[0.68rem] uppercase leading-relaxed tracking-[0.06em] text-muted-foreground">
                  {group.items.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-ink pt-8 md:grid-cols-3 md:gap-6">
          {principles.map((item) => (
            <article key={item.n}>
              <span className="mono-label text-flame-ink">{item.n}</span>
              <h3 className="mt-2 font-display text-[1.35rem] tracking-[-0.03em]">
                {item.title}
              </h3>
              <p className="mt-2 max-w-[38ch] text-[0.94rem] leading-relaxed text-muted-foreground">
                {item.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
