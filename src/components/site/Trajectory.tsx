import { certifications, education, experience } from "@/data/content";
import SectionHeading from "./SectionHeading";

export default function Trajectory() {
  return (
    <section
      id="trajectory"
      className="trajectory-section scroll-mt-16 border-b border-ink bg-paper-2 py-14 md:scroll-mt-20 md:py-20"
      aria-labelledby="trajectory-title"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <SectionHeading
          index="02 / Trayectoria"
          title="De la agroindustria al servidor."
          note="Lo que he hecho, dónde lo hice y qué quedó funcionando."
          id="trajectory-title"
        />

        <div className="mt-10 grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <h3 className="trajectory-label mono-label text-flame-ink">Experiencia</h3>
            <div className="trajectory-list mt-4">
              {experience.map((item) => (
                <article
                  key={`${item.period}-${item.role}`}
                  className="trajectory-row grid grid-cols-1 gap-2 border-b border-ink py-5 sm:grid-cols-[8.5rem_1fr] sm:gap-5"
                >
                  <time className="trajectory-date mono-label pt-1 text-[0.7rem] text-muted-foreground">
                    {item.period}
                  </time>
                  <div>
                    <h4 className="font-display text-[1.35rem] leading-tight tracking-[-0.02em] md:text-[1.55rem]">
                      {item.role}
                    </h4>
                    <p className="mt-1 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-flame-ink">
                      {item.org}
                    </p>
                    <p className="mt-3 max-w-[52ch] text-pretty text-[0.95rem] leading-relaxed text-muted-foreground">
                      {item.detail}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="md:col-span-5">
            <h3 className="trajectory-label mono-label text-flame-ink">Educación</h3>
            <div className="trajectory-list mt-4">
              {education.map((item, index) => {
                const isDegree = index === 0;

                return (
                  <article
                    key={`${item.period}-${item.title}`}
                    className="trajectory-row border-b border-ink py-5"
                  >
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                      <time className="trajectory-date mono-label shrink-0 text-[0.7rem] text-muted-foreground sm:order-2">
                        {item.period}
                      </time>
                      <h4
                        className={`font-display leading-tight tracking-[-0.02em] sm:order-1 ${
                          isDegree
                            ? "text-[1.5rem] md:text-[1.7rem]"
                            : "text-[1.02rem] md:text-[1.08rem]"
                        }`}
                      >
                        {item.title}
                      </h4>
                    </div>
                    <p className="mt-1 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-muted-foreground">
                      {item.org}
                    </p>
                    {item.detail && (
                      <p className="mt-2 text-pretty text-[0.9rem] leading-relaxed text-muted-foreground">
                        {item.detail}
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        <div className="trajectory-credentials mt-12 border-t border-ink pt-6 md:mt-16 md:pt-7">
          <h3 className="trajectory-label mono-label text-flame-ink">
            Credenciales y reconocimientos
          </h3>
          <ul className="mt-5 grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((item) => {
              const pending = item.org.toLowerCase().includes("en trámite");

              return (
                <li
                  key={`${item.year}-${item.title}`}
                  className={`trajectory-credential border-t border-ink py-4 ${
                    pending ? "trajectory-credential-pending" : ""
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <time className="trajectory-date mono-label text-[0.7rem] text-muted-foreground">
                      {item.year}
                    </time>
                    {pending && (
                      <span
                        className="h-1.5 w-1.5 border border-flame-ink"
                        aria-hidden="true"
                      />
                    )}
                  </span>
                  <h4 className="mt-2 break-words text-pretty text-[0.95rem] font-semibold leading-snug">
                    {item.title}
                  </h4>
                  <p className="mt-1 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-muted-foreground">
                    {item.org}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
