import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/sections/section";
import { CtaBand } from "@/components/sections/cta-band";
import { PillarCard } from "@/components/sections/pillar-card";
import { ProcessSteps } from "@/components/sections/process-steps";
import { DataMotif } from "@/components/graphics/data-motif";
import { pillars, founders } from "@/lib/site-config";
import { MonogramAvatar } from "@/components/graphics/monogram-avatar";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-paper pt-40 pb-28 md:pt-52 md:pb-36">
        <Container>
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-cobalt">
            JT Consulting & Analytics
          </p>
          <h1 className="max-w-3xl text-[clamp(2.5rem,6vw,4.5rem)] font-semibold tracking-tight leading-[1.05] text-balance">
            Clear answers from complex data.
          </h1>
          <p className="mt-6 max-w-xl text-lg md:text-xl text-slate leading-relaxed">
            We help businesses turn scattered data, spreadsheets, and manual
            processes into dashboards, financial models, and small tools that
            actually get used.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Button
              render={<Link href="/contact" />}
              size="lg"
              className="rounded-full bg-cobalt px-8 text-white hover:bg-cobalt/90"
            >
              Start a conversation
            </Button>
            <Link
              href="/services"
              className="text-sm font-medium text-ink underline underline-offset-4 decoration-hairline hover:decoration-ink"
            >
              See what we do →
            </Link>
          </div>
          <DataMotif variant="line" className="mt-20 h-16 w-full max-w-md" />
        </Container>
      </section>

      {/* Problem framing */}
      <Section background="ink">
        <p className="max-w-2xl text-2xl md:text-3xl font-semibold tracking-tight leading-snug text-balance">
          Most businesses have the data. What they don&apos;t have is the
          time, the tooling, or a team that can turn it into a decision.
        </p>
      </Section>

      {/* Three pillars */}
      <Section
        eyebrow="What we do"
        heading="Three disciplines. One team."
        background="paper"
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {pillars.map((pillar) => (
            <PillarCard key={pillar.title} {...pillar} />
          ))}
        </div>
      </Section>

      {/* Better together */}
      <Section background="mist">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-balance">
            Better together.
          </h2>
          <p className="mt-4 text-lg text-slate leading-relaxed">
            Most engagements blend two or more of these disciplines. Rather
            than handing you off between an analyst, a consultant, and a
            developer, one team owns the whole problem — from model, to
            dashboard, to automation.
          </p>
        </div>
      </Section>

      {/* How we work */}
      <Section
        eyebrow="How we work"
        heading="A short, direct process."
        background="paper"
      >
        <ProcessSteps />
      </Section>

      {/* Founders teaser */}
      <Section
        eyebrow="Who we are"
        heading="Led by its founders."
        subheading="Jasper and Christine, Managing Directors, work directly on every engagement — no hand-offs to a junior team."
        background="mist"
      >
        <div className="flex flex-wrap gap-6">
          {founders.map((founder) => (
            <div key={founder.name} className="flex items-center gap-4">
              <MonogramAvatar name={founder.name} />
              <div>
                <p className="font-semibold tracking-tight">{founder.name}</p>
                <p className="text-sm text-slate">{founder.title}</p>
              </div>
            </div>
          ))}
        </div>
        <Link
          href="/about"
          className="mt-10 inline-block text-sm font-medium text-ink underline underline-offset-4 decoration-hairline hover:decoration-ink"
        >
          More about us →
        </Link>
      </Section>

      <CtaBand
        heading="Have a problem worth solving?"
        subheading="Tell us about it — we'll tell you plainly whether we're the right team for it."
      />
    </>
  );
}
