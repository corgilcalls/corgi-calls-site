import Header from "@/components/Header";
import Link from "next/link";

const WHOP = "https://whop.com/corgi-calls/";

export default function Home() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-bg text-text font-body">
        {/* HERO */}
        <section className="mx-auto max-w-6xl px-6 pt-20 pb-24">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-panel px-4 py-2 text-xs text-muted">
              <span className="h-2 w-2 rounded-full bg-green" />
              4+ years operating in crypto markets
            </div>

            <h1 className="font-heading text-4xl md:text-6xl leading-tight">
              Market intelligence for people
              <span className="text-gold"> serious about money.</span>
            </h1>

            <p className="mt-5 max-w-xl text-muted">
              Corgi Calls is a private community covering crypto, equities,
              futures, commodities, and drop farming. Built for beginners who
              want structure and traders who want consistency.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link
                href={WHOP}
                target="_blank"
                className="rounded-xl bg-gold px-6 py-4 text-center text-sm font-medium text-black hover:opacity-90 transition"
              >
                Join Corgi Calls
              </Link>

              <a
                href="#newsletter"
                className="rounded-xl border border-border bg-panel px-6 py-4 text-center text-sm hover:border-gold transition"
              >
                Get free weekly recap
              </a>
            </div>
          </div>
        </section>

        {/* VALUE */}
        <section className="mx-auto max-w-6xl px-6 pb-24">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Feature title="Daily Trade Calls">
              Clear entries, invalidation, and timeframes.
            </Feature>
            <Feature title="On-Chain Research">
              Wallet tracking, catalysts, and flow analysis.
            </Feature>
            <Feature title="Community Support">
              Ask questions, review ideas, build discipline.
            </Feature>
            <Feature title="Tools">
              Internal bot, dashboards, and knowledge base.
            </Feature>
          </div>
        </section>

        {/* PRICING */}
        <section className="mx-auto max-w-6xl px-6 pb-24">
          <h2 className="font-heading text-3xl md:text-4xl">
            Simple pricing
          </h2>
          <p className="mt-3 max-w-xl text-muted">
            One membership. Choose how long you want access.
          </p>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <Plan name="1 Month" price="$100" />
            <Plan name="3 Months" price="$270" />
            <Plan name="6 Months" price="$480" />
          </div>
        </section>

        {/* NEWSLETTER */}
        <section
          id="newsletter"
          className="mx-auto max-w-6xl px-6 pb-24"
        >
          <div className="rounded-2xl border border-border bg-panel p-8">
            <h3 className="font-heading text-2xl">
              The Corgi Weekly
            </h3>
            <p className="mt-2 max-w-xl text-muted">
              A calm weekly recap of market structure, setups, and what matters
              next. Free.
            </p>

            <form className="mt-6 flex gap-3 max-w-md">
              <input
                type="email"
                placeholder="you@domain.com"
                className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm outline-none focus:border-gold"
              />
              <button
                type="submit"
                className="rounded-xl bg-gold px-5 py-3 text-sm font-medium text-black hover:opacity-90 transition"
              >
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </main>
    </>
  );
}

/* ---------- COMPONENTS ---------- */

function Feature({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-panel p-6">
      <div className="font-heading text-lg">{title}</div>
      <p className="mt-2 text-sm text-muted">{children}</p>
    </div>
  );
}

function Plan({ name, price }: { name: string; price: string }) {
  return (
    <div className="rounded-xl border border-border bg-panel p-7">
      <div className="font-heading text-lg">{name}</div>
      <div className="mt-4 font-heading text-4xl">{price}</div>

      <ul className="mt-6 space-y-3 text-sm text-muted">
        <li>• All trading channels</li>
        <li>• Bot + internal tools</li>
        <li>• Community access</li>
        <li>• Trading challenges</li>
      </ul>

      <a
        href={WHOP}
        target="_blank"
        className="mt-6 block rounded-xl bg-gold px-5 py-3 text-center text-sm font-medium text-black hover:opacity-90 transition"
      >
        Join Corgi Calls
      </a>
    </div>
  );
}
