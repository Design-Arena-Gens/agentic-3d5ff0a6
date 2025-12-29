import { glossary } from "@/content/guides";

export function Glossary() {
  return (
    <dl className="grid gap-4 md:grid-cols-2">
      {glossary.map((item) => (
        <div
          key={item.term}
          className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 shadow-lg shadow-slate-950/50"
        >
          <dt className="text-sm font-semibold uppercase tracking-wide text-primary-300">
            {item.term}
          </dt>
          <dd className="mt-2 text-sm text-slate-300">{item.definition}</dd>
        </div>
      ))}
    </dl>
  );
}
