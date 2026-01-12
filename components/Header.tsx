import Link from "next/link";

const WHOP = "https://whop.com/corgi-calls/";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur">
      <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-heading text-lg">
          Corgi Calls
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm text-muted">
          <Link href="/about" className="hover:text-text">About</Link>
          <Link href="/pricing" className="hover:text-text">Pricing</Link>
          <Link href="/case-studies" className="hover:text-text">Case Studies</Link>
          <Link href="/courses" className="hover:text-text">Courses</Link>
          <Link href="/blog" className="hover:text-text">Blog</Link>
        </nav>

        <Link
          href={WHOP}
          target="_blank"
          className="rounded-xl bg-gold px-5 py-2.5 text-sm font-medium text-black hover:opacity-90 transition"
        >
          Join Corgi Calls
        </Link>
      </div>
    </header>
  );
}
