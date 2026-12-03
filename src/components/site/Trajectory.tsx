import { certifications, education, experience } from "@/data/content";
import SectionHeading from "./SectionHeading";

export default function Trajectory() {
  return (
    <section
      id="trajectory"
      className="scroll-mt-16 border-b border-ink bg-paper-2 py-14 md:scroll-mt-20 md:py-20"
      aria-labelledby="trajectory-title"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <SectionHeading
          index="02 / Trayectoria"
          title="De la agroindustria al servidor."
          note="Lo que he hecho, dónde lo hice y qué quedó funcionando. Sin cargos inflados ni fechas decorativas."
          id="trajectory-title"
        />

        <div className="mt-10 grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
          <div className="trajectory-col md:col-span-7">
            <span className="mono-label text-flame-ink">Experiencia</span>
            <div className="mt-4 border-t border-ink">
              {experience.map((item) => (
                <article
                  key={`${item.period}-${item.role}`}
                  className="grid grid-cols-1 gap-2 border-b border-ink py-5 sm:grid-cols-[8.5rem_1fr] sm:gap-5"
                >
                  <span className="mono-label pt-1 text-muted-foreground">
                    {item.period}
                  </span>
                  <div>
                    <h3 className="font-display text-[1.35rem] leading-tight tracking-[-0.02em] md:text-[1.55rem]">
                      {item.role}
                    </h3>
                    <p className="mt-1 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-flame-ink">
                      {item.org}
                    </p>
                    <p className="mt-3 max-w-[52ch] text-[0.95rem] leading-relaxed text-muted-foreground">
                      {item.detail}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="trajectory-col md:col-span-5">
            <span className="mono-label text-flame-ink">Educación</span>
            <div className="mt-4 border-t border-ink">
              {education.map((item) => (
                <article
                  key={`${item.period}-${item.title}`}
                  className="border-b border-ink py-5"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-[1.15rem] leading-tight tracking-[-0.02em]">
                      {item.title}
                    </h3>
                    <span className="mono-label shrink-0 text-muted-foreground">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[0.66rem] uppercase tracking-[0.08em] text-muted-foreground">
                    {item.org}
                  </p>
                  {item.detail && (
                    <p className="mt-2 text-[0.9rem] leading-relaxed text-muted-foreground">
                      {item.detail}
                    </p>
                  )}
                </article>
              ))}
            </div>

            <div className="mt-8">
              <span className="mono-label text-flame-ink">Certificaciones</span>
              <ul className="mt-4 border-t border-ink">
                {certifications.map((item) => (
                  <li
                    key={`${item.year}-${item.title}`}
                    className="grid grid-cols-[3rem_1fr] gap-4 border-b border-ink py-3"
                  >
                    <span className="mono-label text-muted-foreground">{item.year}</span>
                    <span>
                      <span className="block text-[0.9rem] font-semibold leading-snug">
                        {item.title}
                      </span>
                      <span className="mt-0.5 block font-mono text-[0.62rem] uppercase tracking-[0.08em] text-muted-foreground">
                        {item.org}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
