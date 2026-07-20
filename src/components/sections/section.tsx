import { cn } from "@/lib/utils";
import { Container } from "@/components/layout/container";

type SectionBackground = "paper" | "mist" | "ink";

export function Section({
  eyebrow,
  heading,
  subheading,
  background = "paper",
  className,
  children,
  id,
}: {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  background?: SectionBackground;
  className?: string;
  children?: React.ReactNode;
  id?: string;
}) {
  const bg =
    background === "ink"
      ? "bg-ink text-paper"
      : background === "mist"
        ? "bg-mist text-ink"
        : "bg-paper text-ink";

  return (
    <section id={id} className={cn("py-24 md:py-32", bg, className)}>
      <Container>
        {(eyebrow || heading || subheading) && (
          <div className="mb-12 md:mb-16 max-w-2xl">
            {eyebrow && (
              <p
                className={cn(
                  "mb-4 text-xs font-semibold uppercase tracking-widest",
                  background === "ink" ? "text-cobalt/90" : "text-cobalt"
                )}
              >
                {eyebrow}
              </p>
            )}
            {heading && (
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-balance">
                {heading}
              </h2>
            )}
            {subheading && (
              <p
                className={cn(
                  "mt-4 text-lg leading-relaxed",
                  background === "ink" ? "text-paper/70" : "text-slate"
                )}
              >
                {subheading}
              </p>
            )}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
