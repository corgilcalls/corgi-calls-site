import Header from "@/components/Header";

export default function Policies() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-bg text-text font-body">
        <section className="mx-auto max-w-4xl px-6 pt-20 pb-24">
          <h1 className="font-heading text-4xl md:text-5xl">
            Policies
          </h1>

          <div className="mt-10 space-y-8 text-sm text-muted">
            <div>
              <h2 className="font-heading text-lg text-text">
                Refund Policy
              </h2>
              <p className="mt-2">
                A full refund is available within 7 days of purchase. After this
                period, refunds are not offered.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-lg text-text">
                Disclaimer
              </h2>
              <p className="mt-2">
                Corgi Calls provides educational content and market commentary.
                We do not provide financial advice. Trading and investing involve
                risk, and past performance does not guarantee future results.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-lg text-text">
                Privacy
              </h2>
              <p className="mt-2">
                We collect minimal information required to operate our services.
                We do not sell personal data to third parties.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
