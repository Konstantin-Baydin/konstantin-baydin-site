type LegacyItem = {
  title: string;
  value: string;
  text: string;
};

type LegacyBlockProps = {
  items: readonly LegacyItem[];
};

export function LegacyBlock({ items }: LegacyBlockProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <article key={item.title} className="surface-card p-6 md:p-7">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">
            {item.title}
          </p>
          <p className="mt-5 text-2xl font-semibold text-ink md:text-[2rem]">
            {item.value}
          </p>
          <p className="mt-3 text-base leading-7 text-muted">{item.text}</p>
        </article>
      ))}
    </div>
  );
}
