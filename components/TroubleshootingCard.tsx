type TroubleshootingCardProps = {
  title: string;
  scenario: string;
  signals: string[];
  resolution: string[];
  verification: string[];
};

export function TroubleshootingCard({
  title,
  scenario,
  signals,
  resolution,
  verification
}: TroubleshootingCardProps) {
  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg shadow-slate-950/60 backdrop-blur">
      <header>
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        <p className="mt-2 text-sm text-slate-300">{scenario}</p>
      </header>
      <div className="grid gap-4 md:grid-cols-3">
        <Checklist title="Signals" items={signals} accent="bg-amber-400" />
        <Checklist title="Resolution Plan" items={resolution} accent="bg-primary-500" />
        <Checklist title="Verify" items={verification} accent="bg-emerald-400" />
      </div>
    </article>
  );
}

function Checklist({
  title,
  items,
  accent
}: {
  title: string;
  items: string[];
  accent: string;
}) {
  return (
    <section className="space-y-2 rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-sm text-slate-300">
      <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
        {title}
      </h4>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <span className={`mt-1 h-1.5 w-1.5 rounded-full ${accent}`} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
