import { useEffect, useRef, useState } from "react";

const items = [
  "Android",
  "Kotlin",
  "Spring Boot",
  "PostgreSQL",
  "Linux",
  "Nginx",
  "Room",
  "Java",
];

export default function Ticker() {
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const [reduce, setReduce] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduce(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const node = marqueeRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "120px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={marqueeRef} className="marquee relative border-b border-ink bg-flame py-1">
      <div
        className="marquee-track"
        aria-hidden="true"
        style={{ animationPlayState: paused || !inView ? "paused" : undefined }}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {items.map((item) => (
              <span
                key={`${copy}-${item}`}
                className="flex items-center whitespace-nowrap font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink"
              >
                <span className="px-5">{item}</span>
                <span className="text-ink/50">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setPaused((prev) => !prev)}
        className={`marquee-pause absolute right-2 top-1/2 z-10 min-h-9 -translate-y-1/2 items-center border border-ink bg-paper px-2 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-ink transition-colors hover:bg-ink hover:text-paper ${
          reduce ? "hidden" : "flex"
        }`}
        aria-label={paused ? "Reanudar cinta de tecnologías" : "Pausar cinta de tecnologías"}
      >
        {paused ? "Reanudar" : "Pausar"}
      </button>
    </div>
  );
}
