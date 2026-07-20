import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/sections/section";
import { CtaBand } from "@/components/sections/cta-band";
import { services } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Data analytics & dashboards, business & financial consulting, and custom software & automation.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Three disciplines. One team."
        subtitle="Most engagements blend at least two of these — start with the problem, not the category."
      />

      {services.map((service, i) => (
        <Section
          key={service.id}
          id={service.id}
          eyebrow={service.eyebrow}
          heading={service.title}
          background={i % 2 === 0 ? "paper" : "mist"}
        >
          <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.2fr_1fr]">
            <p className="text-lg text-slate leading-relaxed">
              {service.description}
            </p>
            <div className="flex flex-col gap-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-cobalt">
                Typical deliverables
              </p>
              <ul className="flex flex-col gap-2">
                {service.deliverables.map((d) => (
                  <li
                    key={d}
                    className="border-b border-hairline pb-2 text-sm text-ink"
                  >
                    {d}
                  </li>
                ))}
              </ul>
              <p className="text-sm text-slate">Tooling: {service.tooling}</p>
            </div>
          </div>
        </Section>
      ))}

      <CtaBand
        heading="Not sure which you need?"
        subheading="Start with the problem."
      />
    </>
  );
}
