type SectionHeadingProps = {
  index: string;
  title: string;
  note?: string;
  id?: string;
};

export default function SectionHeading({
  index,
  title,
  note,
  id,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col justify-between gap-5 border-b border-ink pb-5 md:flex-row md:items-end">
      <div>
        <span className="mono-label text-flame-ink">{index}</span>
        <h2
          id={id}
          className="mt-2 max-w-[16ch] font-display text-[clamp(2.7rem,6vw,5.4rem)] leading-[0.86] tracking-[-0.05em]"
        >
          {title}
        </h2>
      </div>
      {note && (
        <p className="max-w-[34ch] font-mono text-[0.67rem] uppercase leading-relaxed tracking-[0.1em] text-muted-foreground md:text-right">
          {note}
        </p>
      )}
    </div>
  );
}
