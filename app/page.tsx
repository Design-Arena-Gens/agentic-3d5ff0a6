import { ComparisonTable } from "@/components/ComparisonTable";
import { CommandPalette } from "@/components/CommandPalette";
import { FAQ } from "@/components/FAQ";
import { Glossary } from "@/components/Glossary";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { StepCard } from "@/components/StepCard";
import { TroubleshootingCard } from "@/components/TroubleshootingCard";
import {
  mtlsSetupSteps,
  quickReference,
  tlsLifecycleSteps,
  troubleshootingPlaybooks
} from "@/content/guides";

export default function Page() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 py-16 md:px-8 md:py-20">
      <Hero />

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Fundamentals"
          title="SSL vs TLS vs mTLS"
          description={
            <>
              <p>
                SSL (Secure Sockets Layer) laid the groundwork for encrypted communications but
                suffers from design flaws. TLS (Transport Layer Security) replaces SSL with modern
                cipher suites, perfect-forward secrecy, and resilient handshakes. Mutual TLS (mTLS)
                builds on TLS by asking both parties to present certificates, ensuring trust on both
                sides of the connection.
              </p>
            </>
          }
        />
        <ComparisonTable />
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Deployment"
          title="TLS rollout blueprint"
          description="Use this lifecycle checklist to issue, deploy, and validate server-side TLS certificates without surprises."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {tlsLifecycleSteps.map((step, index) => (
            <StepCard key={step.title} step={step} index={index} />
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Mutual TLS"
          title="mTLS enablement playbook"
          description="Mutual TLS introduces client authentication—follow these steps to manage client identities, rotate credentials, and keep gateways hardened."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {mtlsSetupSteps.map((step, index) => (
            <StepCard key={step.title} step={step} index={index} />
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Troubleshooting"
          title="Production incident playbooks"
          description="Diagnose the most common TLS and mTLS failures with structured signals, resolution plans, and automated verification checks."
        />
        <div className="space-y-6">
          {troubleshootingPlaybooks.map((playbook) => (
            <TroubleshootingCard key={playbook.title} {...playbook} />
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="CLI reference"
          title="Command quick reference"
          description="Drop these commands into your terminal to inspect certificates, test handshakes, and renew automation."
        />
        <CommandPalette commands={quickReference} />
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Vocabulary"
          title="TLS glossary"
          description="Refresh the terminology used throughout PKI, TLS, and mutual authentication workflows."
        />
        <Glossary />
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Operator questions answered"
          description="Keep your program compliant and resilient with these frequently asked questions."
        />
        <FAQ />
      </section>
    </main>
  );
}
