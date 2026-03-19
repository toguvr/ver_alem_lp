type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <span className="inline-flex rounded-full bg-brand-soft px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-brand-strong">
        {eyebrow}
      </span>
      <h2 className="font-display mt-5 text-4xl leading-tight text-balance text-foreground md:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-lg leading-8 text-muted">{description}</p>
    </div>
  );
}
