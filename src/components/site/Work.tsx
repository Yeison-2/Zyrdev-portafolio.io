import { useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { flushSync } from "react-dom";
import { ArrowUpRight, Plus } from "lucide-react";
import { projects, type Project } from "@/data/content";
import ProjectPlate from "./ProjectPlate";
import SectionHeading from "./SectionHeading";

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => { finished: Promise<void> };
};

function ProjectRow({
  project,
  open,
  onToggle,
}: {
  project: Project;
  open: boolean;
  onToggle: (id: string) => void;
}) {
  const rowRef = useRef<HTMLButtonElement>(null);

  const handlePointerMove = (event: ReactPointerEvent<HTMLButtonElement>) => {
    const target = rowRef.current;
    if (!target) return;
    const rect = target.getBoundingClientRect();
    target.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    target.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <button
      ref={rowRef}
      type="button"
      onClick={() => onToggle(project.id)}
      onPointerMove={handlePointerMove}
      aria-expanded={open}
      aria-controls={open ? `project-panel-${project.id}` : undefined}
      id={`project-row-${project.id}`}
      className="project-row group grid w-full grid-cols-[auto_1fr_auto] items-start gap-3 border-b border-ink px-0 py-5 text-left transition-colors duration-300 md:gap-6 md:py-7"
    >
      <span className="project-index mono-label pt-2 text-muted-foreground group-hover:text-ink">
        {project.index}
      </span>

      <span className="min-w-0">
        <span
          id={`project-title-${project.id}`}
          role="heading"
          aria-level={3}
          className="project-title block break-words font-display text-[clamp(1.85rem,5vw,4rem)] leading-[0.9] tracking-[-0.05em]"
        >
          {project.title}
        </span>
        <span className="project-subtitle mt-1 block text-[0.95rem] leading-snug text-muted-foreground group-hover:text-ink md:text-base">
          {project.subtitle}
        </span>
        <span className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="project-meta mono-label text-[0.66rem] text-muted-foreground group-hover:text-ink">
            {project.year}
          </span>
          <span className="project-meta mono-label text-[0.66rem] text-muted-foreground group-hover:text-ink">
            {project.type}
          </span>
          <span className="project-meta mono-label text-[0.66rem] text-flame-ink group-hover:text-ink">
            {project.status}
          </span>
          <span className="project-meta mono-label hidden text-[0.66rem] text-muted-foreground group-hover:text-ink sm:inline">
            {project.stack.slice(0, 3).join(" · ")}
          </span>
        </span>
      </span>

      <span
        className="project-arrow mt-1 flex h-10 w-10 items-center justify-center border border-ink group-hover:border-ink/50"
        aria-hidden="true"
      >
        <Plus size={18} />
      </span>
    </button>
  );
}

function ProjectPanel({ project, open }: { project: Project; open: boolean }) {
  if (!open) return null;

  return (
    <div
      id={`project-panel-${project.id}`}
      role="region"
      aria-labelledby={`project-title-${project.id}`}
      tabIndex={-1}
      className="project-panel border-b border-ink bg-paper-2 focus:outline-none"
    >
      <div className="grid grid-cols-1 gap-8 px-0 py-8 md:grid-cols-12 md:gap-8 md:px-0 md:py-10">
        <div className="md:col-span-7">
          <p className="max-w-[54ch] text-[1.02rem] leading-relaxed text-ink md:text-[1.08rem]">
            {project.summary}
          </p>
          <div className="mt-7">
            <span className="mono-label text-flame-ink">Mi trabajo</span>
            <ul className="mt-3 space-y-2">
              {project.role.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-[0.95rem] leading-relaxed text-muted-foreground"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-flame" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="md:col-span-5">
          <ProjectPlate
            index={project.index}
            title={project.title}
            plate={project.plate}
            type={project.type}
          />
          <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-ink pt-4">
            <div>
              <dt className="mono-label text-muted-foreground">Año</dt>
              <dd className="mt-1 font-mono text-[0.78rem]">{project.year}</dd>
            </div>
            <div>
              <dt className="mono-label text-muted-foreground">Tipo</dt>
              <dd className="mt-1 font-mono text-[0.78rem]">{project.type}</dd>
            </div>
            <div className="col-span-2">
              <dt className="mono-label text-muted-foreground">Stack</dt>
              <dd className="mt-1 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[0.72rem] uppercase tracking-[0.06em]">
                {project.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </dd>
            </div>
          </dl>

          {project.links.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-3">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-11 items-center gap-2 border border-ink px-4 py-2 font-mono text-[0.66rem] uppercase tracking-[0.12em] transition-colors hover:bg-ink hover:text-paper"
                >
                  {link.label}
                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Work() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    const next = openId === id ? null : id;
    const doc = document as ViewTransitionDocument;
    const motionOff = document.documentElement.dataset.motion === "off";

    const focusTarget = () => {
      const target = next
        ? document.getElementById(`project-panel-${next}`)
        : document.getElementById(`project-row-${id}`);
      target?.focus({ preventScroll: true });
    };

    if (!motionOff && typeof doc.startViewTransition === "function") {
      const transition = doc.startViewTransition(() => {
        flushSync(() => setOpenId(next));
      });
      transition.finished.finally(() => {
        window.setTimeout(focusTarget, 0);
      });
    } else {
      setOpenId(next);
      window.setTimeout(focusTarget, 0);
    }
  };

  return (
    <section
      id="work"
      className="scroll-mt-16 border-b border-ink bg-paper py-14 md:scroll-mt-20 md:py-20"
      aria-labelledby="work-title"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <SectionHeading
          index="01 / Trabajo"
          title="Cosas que ya están corriendo."
          note="Cuatro proyectos, cuatro problemas distintos: la operación de una finca cafetera, un servidor institucional, el registro de tutorías y solicitudes con trazabilidad. En cada ficha están el rol, el stack, el estado y los enlaces disponibles."
          id="work-title"
        />

        <div className="mt-8">
          {projects.map((project) => (
            <div key={project.id}>
              <ProjectRow
                project={project}
                open={openId === project.id}
                onToggle={toggle}
              />
              <ProjectPanel project={project} open={openId === project.id} />
            </div>
          ))}
        </div>

        <p className="mt-6 max-w-[70ch] font-mono text-[0.68rem] uppercase leading-relaxed tracking-[0.08em] text-muted-foreground">
          También: pagos distribuidos con Saga, dashboard BI y talleres de Android.
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <p className="mono-label text-muted-foreground">
            Más proyectos en GitHub: @Yeison-2
          </p>
          <a
            href="https://github.com/Yeison-2"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.12em] underline decoration-1 underline-offset-4 hover:text-flame-ink"
          >
            Abrir GitHub
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
