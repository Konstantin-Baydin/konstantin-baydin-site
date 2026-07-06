type TeamGrowthItem = {
  eyebrow: string;
  value: string;
  label: string;
};

type TeamGrowthBlockProps = {
  items: readonly TeamGrowthItem[];
  takeaway: string;
};

export function TeamGrowthBlock({
  items,
  takeaway,
}: TeamGrowthBlockProps) {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {items.map((item) => (
          <article key={item.eyebrow} className="surface-card p-6 md:p-7">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">
              {item.eyebrow}
            </p>
            <p className="mt-5 text-4xl font-semibold text-ink md:text-5xl">
              {item.value}
            </p>
            <p className="mt-3 max-w-[16rem] text-base leading-7 text-muted">
              {item.label}
            </p>
          </article>
        ))}
      </div>
      <div className="surface-card p-6 md:p-7">
        <p className="text-base leading-7 text-muted md:text-lg">{takeaway}</p>
      </div>
    </div>
  );
}
