type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export function SectionTitle({
  eyebrow,
  title,
  description,
}: SectionTitleProps) {
  return (
    <div className="max-w-[46rem]">
      {eyebrow ? <p className="eyebrow mb-3">{eyebrow}</p> : null}
      <h2 className="text-balance max-w-[18ch] text-display-2 font-semibold text-ink">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-[42rem] text-body text-muted md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
