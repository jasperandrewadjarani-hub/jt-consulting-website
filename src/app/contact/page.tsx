import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/sections/section";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell us about the problem — we'll tell you plainly whether we're the right team for it.",
};

const helperPoints = [
  "What you're trying to decide, or what's currently manual",
  "What data or tools you already have in place",
  "A rough timeline, if you have one",
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us about the problem."
        subtitle="No forms, no gatekeeping — send us an email and we'll reply directly."
      >
        <div className="mt-10 flex flex-col items-start gap-4">
          <Button
            render={<a href={`mailto:${site.email}`} />}
            size="lg"
            className="rounded-full bg-cobalt px-8 text-white hover:bg-cobalt/90"
          >
            Email us
          </Button>
          <a
            href={`mailto:${site.email}`}
            className="text-lg font-medium text-ink underline underline-offset-4 decoration-hairline hover:decoration-ink"
          >
            {site.email}
          </a>
        </div>
      </PageHero>

      <Section eyebrow="Before you write" heading="What to include" background="mist">
        <ul className="flex flex-col gap-4 max-w-xl">
          {helperPoints.map((p) => (
            <li
              key={p}
              className="border-b border-hairline pb-4 text-lg text-slate leading-relaxed"
            >
              {p}
            </li>
          ))}
        </ul>
        <p className="mt-10 text-sm text-slate">
          We read every message ourselves and typically reply within one to
          two business days.
        </p>
      </Section>
    </>
  );
}
