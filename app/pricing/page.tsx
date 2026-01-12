import Header from "@/components/Header";
import Link from "next/link";

const WHOP = "https://whop.com/corgi-calls/";

export default function Pricing() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-bg text-text font-body">
        <section className="mx-auto max-w-6xl px-6 pt-20 pb-24">
          <h1 className="font-heading text-4xl md:text-5xl">
            Pricing
          </h1>

          <p className="mt-4 max-w-xl text-muted">
            One membership. Full access to all channels, tools, and the community.
            Choose the duration that fits you.
          </p>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <Plan
              name="1 Month"
              price="$100"
              note="Good starting point"
            />

            <Plan
              name="3 Months"
              price="$270"
              note="Better value"
              featured
            />

            <Plan
              name="6 Months"
              price="$480"
              note="Best value"
            />
          </div>

          <div className="mt-10 max-w-2xl rounded-xl border border-border bg-panel p-6">
            <h2 className="font-heading text-xl">
              What’s included
            </h2>

            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li>• Daily crypto, equity, futures, and commodities calls</li>
              <li>• On-chain research and drop farming coverage</li>
              <li>• Access to internal bot and analytics tools</li>
              <li>• Educational guides and private tutorials</li>
              <li>• Trading challenges and quarterly rewards</li>
              <li>• Community support and discussions</li>
            </ul>

            <p className="mt-4 text-xs text-muted">
              100% refund available within the first 7 days.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}

function Plan({
  name,
  price,
  note,
  featured,
}: {
  name: string;
  price: string;
  note: string;
  featured?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border p-7 flex flex-col ${
        featured
          ? "border-gold bg-panel shadow-lg"
          : "border-border bg-panel"
      }`}
    >
      {/* Content */}
      <div>
        <div className="font-heading text-lg">{name}</div>
        <div className="mt-4 font-heading text-4xl">{price}</div>
        <div className="mt-1 text-sm text-muted">{note}</div>
      </div>

      {/* CTA */}
      <a
        href={WHOP}
        target="_blank"
        className={`mt-10 block rounded-xl px-5 py-3 text-center text-sm font-medium transition ${
          featured
            ? "bg-gold text-black hover:opacity-90"
            : "bg-bg text-text border border-border hover:border-gold"
        }`}
      >
        Join Corgi Calls
      </a>
    </div>
  );
}

