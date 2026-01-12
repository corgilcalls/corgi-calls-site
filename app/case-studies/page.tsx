import Header from "@/components/Header";

export default function CaseStudies() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-bg text-text font-body">
        <section className="mx-auto max-w-6xl px-6 pt-20 pb-24">
          <h1 className="font-heading text-4xl md:text-5xl">
            Case Studies
          </h1>

          <p className="mt-4 max-w-2xl text-muted">
            A selection of real situations, playbooks, and member journeys.
            Shared to explain process and decision-making. Not promises.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <CaseCard
              title="From no structure to weekly routine"
              description="A beginner member followed a simple execution framework. Focus shifted from chasing trades to consistency and review."
            />

            <CaseCard
              title="On-chain thesis to execution"
              description="Tracking wallet behavior, waiting for confirmation, and managing invalidation instead of reacting to price alone."
            />

            <CaseCard
              title="Avoiding bad trades"
              description="Examples where not trading preserved capital. Learning when to stay out is part of the process."
            />

            <CaseCard
              title="Building discipline over time"
              description="Progress over months through routine, journaling, and community feedback."
            />
          </div>

          <div className="mt-12 max-w-3xl rounded-xl border border-border bg-panel p-6">
            <h2 className="font-heading text-xl">
              How to read these
            </h2>

            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li>• Focus on process, not outcomes</li>
              <li>• Look at decision-making and risk control</li>
              <li>• Results vary by individual</li>
            </ul>
          </div>
        </section>
      </main>
    </>
  );
}

function CaseCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-panel p-6">
      <div className="font-heading text-lg">{title}</div>
      <p className="mt-2 text-sm text-muted">{description}</p>
    </div>
  );
}
