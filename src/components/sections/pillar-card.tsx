import Link from "next/link";

export function PillarCard({
  eyebrow,
  title,
  promise,
  method,
  href,
}: {
  eyebrow: string;
  title: string;
  promise: string;
  method: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="group flex flex-col gap-4 rounded-2xl border border-hairline bg-paper p-8 transition-colors hover:border-cobalt/40"
    >
      <span className="text-xs font-semibold uppercase tracking-widest text-cobalt">
        {eyebrow}
      </span>
      <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
      <p className="text-slate leading-relaxed">{promise}</p>
      <span className="mt-auto text-sm text-slate/80">{method}</span>
    </Link>
  );
}
