const rows = [
  {
    topic: "Primary use",
    ssl: "Deprecated; do not use in modern systems.",
    tls: "Encrypts server-client communications on the internet and internal networks.",
    mtls: "Adds client identity verification for zero-trust or service mesh environments."
  },
  {
    topic: "Authentication",
    ssl: "Legacy server authentication with weak defaults.",
    tls: "Server certificate validated against public or private CA.",
    mtls: "Mutual; both server and client present trusted certificates."
  },
  {
    topic: "Versions",
    ssl: "SSLv2/v3 (obsolete).",
    tls: "TLS 1.2, TLS 1.3 (recommended).",
    mtls: "Same protocol versions as TLS; adds client auth."
  },
  {
    topic: "Best fit",
    ssl: "None—replace with TLS immediately.",
    tls: "Public websites, APIs, internal services with one-way trust.",
    mtls: "Service-to-service calls, APIs needing strong client identity, IoT, Kubernetes ingress."
  },
  {
    topic: "Operational overhead",
    ssl: "High risk, not supported.",
    tls: "Moderate; automate renewals and scanning.",
    mtls: "Higher; manage client certificates, enrollment, and revocation."
  }
];

export function ComparisonTable() {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-900 bg-slate-900/60 shadow-xl shadow-slate-950/60">
      <table className="min-w-full divide-y divide-slate-800 text-sm text-slate-200">
        <thead className="bg-slate-950/80 text-xs uppercase tracking-wide text-slate-400">
          <tr>
            <th className="px-4 py-3 text-left font-semibold text-slate-400">Topic</th>
            <th className="px-4 py-3 text-left font-semibold text-rose-200">SSL</th>
            <th className="px-4 py-3 text-left font-semibold text-primary-200">TLS</th>
            <th className="px-4 py-3 text-left font-semibold text-emerald-200">mTLS</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800 text-sm">
          {rows.map((row) => (
            <tr key={row.topic}>
              <td className="px-4 py-4 font-medium text-white">{row.topic}</td>
              <td className="px-4 py-4 text-slate-300">{row.ssl}</td>
              <td className="px-4 py-4 text-slate-300">{row.tls}</td>
              <td className="px-4 py-4 text-slate-300">{row.mtls}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
