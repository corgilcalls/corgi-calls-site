import Header from "@/components/Header";

export default function Courses() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-bg text-text font-body">
        <section className="mx-auto max-w-6xl px-6 pt-20 pb-24">
          <h1 className="font-heading text-4xl md:text-5xl">
            Courses
          </h1>

          <p className="mt-4 max-w-2xl text-muted">
            Structured learning paths designed to help members build a solid
            foundation before increasing risk or complexity.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <CourseCard
              title="Getting Started"
              items={[
                "How to read a trade idea",
                "Understanding entries and invalidation",
                "Risk sizing basics",
                "Common beginner mistakes",
              ]}
            />

            <CourseCard
              title="Market Structure"
              items={[
                "Spot vs futures vs options",
                "Timeframes and bias",
                "When not to trade",
                "Understanding liquidity",
              ]}
            />

            <CourseCard
              title="On-Chain Fundamentals"
              items={[
                "Wallet tracking basics",
                "Identifying meaningful flows",
                "Separating signal from noise",
                "Catalyst-based thinking",
              ]}
            />

            <CourseCard
              title="Execution & Review"
              items={[
                "Building a weekly routine",
                "Journaling trades",
                "Reviewing wins and losses",
                "Improving decision-making",
              ]}
            />
          </div>

          <div className="mt-12 max-w-3xl rounded-xl border border-border bg-panel p-6">
            <h2 className="font-heading text-xl">
              How to use these courses
            </h2>

            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li>• Start with the basics before advanced topics</li>
              <li>• Focus on process and risk management</li>
              <li>• Revisit lessons as markets change</li>
            </ul>
          </div>
        </section>
      </main>
    </>
  );
}

function CourseCard({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <div className="rounded-xl border border-border bg-panel p-6">
      <div className="font-heading text-lg">{title}</div>

      <ul className="mt-4 space-y-2 text-sm text-muted">
        {items.map((item, i) => (
          <li key={i}>• {item}</li>
        ))}
      </ul>
    </div>
  );
}
