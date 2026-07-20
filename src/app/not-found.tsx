import Link from "next/link";
import { Container } from "@/components/layout/container";

export default function NotFound() {
  return (
    <section className="flex flex-1 items-center bg-paper py-40">
      <Container>
        <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-cobalt">
          404
        </p>
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
          Nothing here.
        </h1>
        <Link
          href="/"
          className="mt-6 inline-block text-sm font-medium text-ink underline underline-offset-4 decoration-hairline hover:decoration-ink"
        >
          ← Back home
        </Link>
      </Container>
    </section>
  );
}
