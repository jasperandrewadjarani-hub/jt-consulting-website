import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";

export function CtaBand({
  heading,
  subheading,
  ctaLabel = "Start a conversation",
  ctaHref = "/contact",
  dark = true,
}: {
  heading: string;
  subheading?: string;
  ctaLabel?: string;
  ctaHref?: string;
  dark?: boolean;
}) {
  return (
    <section
      className={cn(
        "py-24 md:py-28",
        dark ? "bg-ink text-paper" : "bg-mist text-ink"
      )}
    >
      <Container className="flex flex-col items-start gap-6">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight max-w-2xl text-balance">
          {heading}
        </h2>
        {subheading && (
          <p
            className={cn(
              "text-lg max-w-xl",
              dark ? "text-paper/70" : "text-slate"
            )}
          >
            {subheading}
          </p>
        )}
        <Button
          render={<Link href={ctaHref} />}
          size="lg"
          className="bg-cobalt hover:bg-cobalt/90 text-white rounded-full px-8"
        >
          {ctaLabel}
        </Button>
      </Container>
    </section>
  );
}
