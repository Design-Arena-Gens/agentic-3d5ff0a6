import type { Step } from "@/content/guides";

type StepCardProps = {
  index: number;
  step: Step;
};

export function StepCard({ index, step }: StepCardProps) {
  return (
    <div className="relative rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg shadow-slate-950/60 backdrop-blur">
      <div className="flex items-start gap-4">
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-primary-500 bg-primary-500/10 text-lg font-semibold text-primary-200">
          {index + 1}
        </span>
        <div className="flex-1 space-y-3">
          <div>
            <h3 className="text-lg font-semibold text-white">{step.title}</h3>
            <p className="mt-1 text-sm text-slate-300">{step.description}</p>
          </div>
          {step.checks ? (
            <ul className="space-y-1 text-sm text-slate-300">
              {step.checks.map((check) => (
                <li key={check} className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary-500" />
                  <span>{check}</span>
                </li>
              ))}
            </ul>
          ) : null}
          {step.commands ? (
            <div className="space-y-2">
              {step.commands.map(({ label, command }) => (
                <div
                  key={label + command}
                  className="rounded-xl border border-slate-800 bg-slate-950/70 p-3"
                >
                  <p className="text-xs font-medium uppercase tracking-wide text-primary-400">
                    {label}
                  </p>
                  <pre className="mt-1 overflow-x-auto text-xs text-slate-200">
                    <code>{command}</code>
                  </pre>
                </div>
              ))}
            </div>
          ) : null}
          {step.tips ? (
            <ul className="space-y-1 rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-xs text-slate-300">
              {step.tips.map((tip) => (
                <li key={tip} className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary-500" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </div>
  );
}
