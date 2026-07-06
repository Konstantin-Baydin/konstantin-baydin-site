import { FileText } from "lucide-react";
import { Button } from "@/components/Button";

type Item = {
  title: string;
  text: string;
  cta: string;
  href: string;
  disabled?: boolean;
  download?: boolean | string;
};

export function MaterialsBlock({ items }: { items: Item[] }) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {items.map((item) => (
        <article key={item.title} className="surface-card flex h-full flex-col p-6 md:p-7">
          <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft text-accent">
            <FileText className="h-5 w-5" />
          </div>
          <h3 className="text-xl font-semibold text-ink">{item.title}</h3>
          <p className="mt-3 max-w-[18rem] text-base leading-7 text-muted">
            {item.text}
          </p>
          <div className="mt-auto pt-6">
            <Button
              href={item.href}
              variant="secondary"
              fullWidth
              disabled={item.disabled}
              download={item.download}
            >
              {item.cta}
            </Button>
          </div>
        </article>
      ))}
    </div>
  );
}
