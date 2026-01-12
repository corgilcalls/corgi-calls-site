import Header from "@/components/Header";

export default function Contact() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-bg text-text font-body">
        <section className="mx-auto max-w-4xl px-6 pt-20 pb-24">
          <h1 className="font-heading text-4xl md:text-5xl">
            Contact
          </h1>

          <p className="mt-4 max-w-xl text-muted">
            For support, partnerships, or general questions, reach out using the
            details below.
          </p>

          <div className="mt-10 rounded-xl border border-border bg-panel p-6">
            <div className="space-y-4 text-sm text-muted">
              <p>
                <span className="font-heading text-text">Support:</span>{" "}
                support@corgicalls.xyz
              </p>
              <p>
                <span className="font-heading text-text">Partnerships:</span>{" "}
                partnerships@corgicalls.xyz
              </p>
              <p>
                We aim to respond within 24–48 hours.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
