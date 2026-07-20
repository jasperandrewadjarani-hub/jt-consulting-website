import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/sections/section";
import { CtaBand } from "@/components/sections/cta-band";
import { EngagementCard } from "@/components/sections/engagement-card";
import { engagements } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "The shape of the work we do — representative engagements across data, finance, and automation.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="The shape of the work we do."
        subtitle="We're a new firm — here's what a typical engagement looks like across each discipline."
      />

      <Section background="paper">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {engagements.map((e) => (
            <EngagementCard key={e.title} {...e} />
          ))}
        </div>
      </Section>

      <Section background="mist">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-cobalt">
            Case studies — coming soon
          </p>
          <h2 className="mt-4 text-2xl md:text-3xl font-semibold tracking-tight text-balance">
            We&apos;re doing the work right now.
          </h2>
          <p className="mt-4 text-lg text-slate leading-relaxed">
            As a new firm, we don&apos;t have published case studies yet. As
            engagements wrap, detailed write-ups will appear here — in the
            meantime, ask us and we&apos;ll walk you through live examples.
          </p>
        </div>
      </Section>

      <CtaBand
        heading="Want to see it in more detail?"
        subheading="Ask us and we'll walk you through live examples."
      />
    </>
  );
}
