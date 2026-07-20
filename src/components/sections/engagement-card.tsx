export function EngagementCard({
  title,
  context,
  build,
  change,
}: {
  title: string;
  context: string;
  build: string;
  change: string;
}) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-hairline bg-paper p-8">
      <span className="w-fit rounded-full bg-mist px-3 py-1 text-xs font-semibold uppercase tracking-widest text-slate">
        Representative engagement
      </span>
      <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
      <dl className="flex flex-col gap-3 text-sm">
        <div>
          <dt className="font-medium text-ink">Starting point</dt>
          <dd className="text-slate leading-relaxed">{context}</dd>
        </div>
        <div>
          <dt className="font-medium text-ink">What we build</dt>
          <dd className="text-slate leading-relaxed">{build}</dd>
        </div>
        <div>
          <dt className="font-medium text-ink">What changes</dt>
          <dd className="text-slate leading-relaxed">{change}</dd>
        </div>
      </dl>
    </div>
  );
}
