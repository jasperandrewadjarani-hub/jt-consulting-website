import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { nav, site } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="bg-ink text-paper/70">
      <Container className="flex flex-col gap-10 py-16 md:flex-row md:items-start md:justify-between">
        <div className="flex flex-col gap-4">
          <Image
            src="/images/logo-transparent.png"
            alt="JT Consulting & Analytics"
            width={140}
            height={44}
            className="h-7 w-auto brightness-0 invert opacity-90"
          />
          <p className="max-w-xs text-sm leading-relaxed">
            {site.description}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-paper/40">
            Navigate
          </span>
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm hover:text-paper"
            >
              {item.label}
            </Link>
          ))}
          <Link href="/contact" className="text-sm hover:text-paper">
            Contact
          </Link>
        </div>

        <div className="flex flex-col gap-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-paper/40">
            Get in touch
          </span>
          <a
            href={`mailto:${site.email}`}
            className="text-sm hover:text-paper"
          >
            {site.email}
          </a>
        </div>
      </Container>
      <Container className="border-t border-paper/10 py-6 text-xs text-paper/40">
        © 2026 {site.name}
      </Container>
    </footer>
  );
}
