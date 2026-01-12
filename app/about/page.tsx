import Header from "@/components/Header";

export default function About() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-bg text-text font-body">
        <section className="mx-auto max-w-4xl px-6 pt-20 pb-24">
          <h1 className="font-heading text-4xl md:text-5xl">
            About Corgi Calls
          </h1>

          <p className="mt-6 text-muted">
            Corgi Calls is a private trading and investing community built for
            people who want structure, clarity, and consistency in financial
            markets.
          </p>

          <p className="mt-4 text-muted">
            We have been active in crypto markets for over four years, navigating
            multiple cycles. Over time, our coverage expanded to equities,
            futures, commodities, and drop farming.
          </p>

          <p className="mt-4 text-muted">
            The focus has always stayed the same. Clear thinking, disciplined
            execution, and a community that helps members improve rather than
            chase noise.
          </p>

          <div className="mt-10 rounded-xl border border-border bg-panel p-6">
            <h2 className="font-heading text-xl">
              Who this is for
            </h2>

            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li>• Beginners who want a clear starting point</li>
              <li>• Traders looking to build routine and discipline</li>
              <li>• Investors who want better context, not hype</li>
            </ul>
          </div>
        </section>
      </main>
    </>
  );
}
