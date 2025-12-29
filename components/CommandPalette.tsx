type CommandPaletteProps = {
  commands: { label: string; command: string }[];
};

export function CommandPalette({ commands }: CommandPaletteProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {commands.map(({ label, command }) => (
        <div
          key={label + command}
          className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 shadow-md shadow-slate-950/50"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-primary-400">
            {label}
          </p>
          <pre className="mt-2 overflow-x-auto text-sm text-slate-200">
            <code>{command}</code>
          </pre>
        </div>
      ))}
    </div>
  );
}
