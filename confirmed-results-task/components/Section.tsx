import { cn } from "@/lib/utils";
import { Container } from "@/components/Container";

type SectionProps = {
  children: React.ReactNode;
  id?: string;
  className?: string;
  containerClassName?: string;
  spacing?: "default" | "tight" | "hero" | "cta";
};

const spacingClassMap = {
  default: "section-spacing",
  tight: "section-spacing-tight",
  hero: "section-spacing-hero",
  cta: "section-spacing-cta",
} as const;

export function Section({
  children,
  id,
  className,
  containerClassName,
  spacing = "default",
}: SectionProps) {
  return (
    <section id={id} className={cn(spacingClassMap[spacing], className)}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
