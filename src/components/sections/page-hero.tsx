import { Container } from "@/components/layout/container";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="pt-40 pb-20 md:pt-48 md:pb-28 bg-paper">
      <Container>
        <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-cobalt">
          {eyebrow}
        </p>
        <h1 className="max-w-3xl text-[clamp(2.5rem,6vw,4.5rem)] font-semibold tracking-tight leading-[1.05] text-balance">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-6 max-w-xl text-lg md:text-xl text-slate leading-relaxed">
            {subtitle}
          </p>
        )}
        {children}
      </Container>
    </section>
  );
}
