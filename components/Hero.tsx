export function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-slate-900 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-12 shadow-2xl shadow-slate-950">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_#3b82f620,_transparent_60%)]" />
      <div className="relative grid gap-8 md:grid-cols-[1.3fr_1fr]">
        <div className="space-y-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary-400">
            Encryption Runbook
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
            Master SSL, TLS, and mTLS end-to-end
          </h1>
          <p className="text-lg text-slate-300">
            Understand how transport encryption works, deploy certificates with confidence,
            and resolve production issues quickly using actionable guides and diagnostics.
          </p>
          <div className="flex flex-wrap gap-4 text-sm text-slate-200">
            <Badge text="Protocols explained" />
            <Badge text="Setup playbooks" />
            <Badge text="Troubleshooting matrix" />
            <Badge text="Command snippets" />
          </div>
        </div>
        <div className="relative rounded-2xl border border-primary-500/30 bg-primary-500/5 p-6 text-sm text-slate-200">
          <header className="mb-4 text-xs font-semibold uppercase tracking-wide text-primary-200">
            TLS handshake at a glance
          </header>
          <ol className="space-y-3">
            <li className="flex gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-primary-400" />
              <div>
                <p className="font-semibold text-white">ClientHello</p>
                <p className="text-slate-300">
                  Client proposes protocol, cipher suites, ALPN, and extensions.
                </p>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-primary-400" />
              <div>
                <p className="font-semibold text-white">ServerHello & certificate</p>
                <p className="text-slate-300">
                  Server confirms parameters, presents certificate chain, and
                  optionally requests a client certificate.
                </p>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-primary-400" />
              <div>
                <p className="font-semibold text-white">Key exchange</p>
                <p className="text-slate-300">
                  Session keys derived with Diffie-Hellman; pre-master secret becomes symmetric keys.
                </p>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-primary-400" />
              <div>
                <p className="font-semibold text-white">Finished messages</p>
                <p className="text-slate-300">
                  Both parties prove possession of keys and switch to encrypted application data.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

function Badge({ text }: { text: string }) {
  return (
    <span className="rounded-full border border-primary-400/30 bg-primary-500/10 px-3 py-1 text-xs font-medium uppercase tracking-wide text-primary-200">
      {text}
    </span>
  );
}
