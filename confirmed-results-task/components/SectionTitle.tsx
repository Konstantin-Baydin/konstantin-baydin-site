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
      <h2 className="max-w-[18ch] text-3xl font-semibold leading-tight text-ink md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-[42rem] text-base leading-7 text-muted md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
