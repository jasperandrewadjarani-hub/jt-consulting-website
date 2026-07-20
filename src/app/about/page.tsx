import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/sections/section";
import { CtaBand } from "@/components/sections/cta-band";
import { FounderCard } from "@/components/sections/founder-card";
import { founders, values } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About",
  description: "JT Consulting & Analytics, Inc. is a small firm led directly by its founders.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Small by design."
        subtitle="Data analysis, financial modeling, and custom tooling usually come from three different vendors. We put them under one roof."
      />

      <Section background="mist">
        <p className="max-w-2xl text-lg text-slate leading-relaxed">
          JT Consulting & Analytics, Inc. was founded to close that gap — one
          team that can build the dashboard, model the forecast, and
          automate the process, without handing you off between specialists
          who don&apos;t talk to each other.
        </p>
      </Section>

      <Section eyebrow="Founders" heading="Managing Directors" background="paper">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {founders.map((founder) => (
            <FounderCard key={founder.name} {...founder} />
          ))}
        </div>
      </Section>

      <Section background="mist">
        <div className="flex flex-wrap gap-x-10 gap-y-4">
          {values.map((v) => (
            <span
              key={v}
              className="text-lg font-semibold tracking-tight text-ink"
            >
              {v}
            </span>
          ))}
        </div>
      </Section>

      <CtaBand
        heading="Want to work with us directly?"
        subheading="No account managers, no hand-offs — you work with the people who build it."
      />
    </>
  );
}
