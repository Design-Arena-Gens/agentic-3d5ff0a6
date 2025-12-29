const faqs = [
  {
    question: "Why is SSL considered deprecated?",
    answer:
      "SSLv2 and SSLv3 have structural vulnerabilities such as POODLE and lack support for modern ciphers. Regulatory frameworks (PCI DSS, NIST) mandate TLS 1.2+."
  },
  {
    question: "How often should certificates be rotated?",
    answer:
      "Industry practice is 90-day lifetimes for public endpoints and 30-day for internal workloads. Shorter lifetimes reduce blast radius and can be automated with ACME."
  },
  {
    question: "What tooling helps automate TLS management?",
    answer:
      "Cert-manager for Kubernetes, HashiCorp Vault PKI, Smallstep CA, AWS ACM, Azure Key Vault, and native ACME clients like Certbot or Lego."
  },
  {
    question: "How do I monitor TLS health in production?",
    answer:
      "Track expiration via synthetic checks, alert on handshake error rate, audit cipher suites with scheduled scans, and log certificate fingerprints for anomaly detection."
  }
];

export function FAQ() {
  return (
    <div className="space-y-4">
      {faqs.map((faq) => (
        <details
          key={faq.question}
          className="group rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition hover:border-primary-500/60"
        >
          <summary className="cursor-pointer text-lg font-semibold text-white marker:text-primary-400">
            {faq.question}
          </summary>
          <p className="mt-3 text-sm text-slate-300 group-open:animate-fadeIn">
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
