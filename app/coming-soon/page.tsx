import Link from 'next/link';

export default function ComingSoonPage() {
  return (
    <main className="min-h-screen bg-[#FBF9F4] text-[#1A1A1A] font-[family-name:var(--font-sans)] flex items-center justify-center">
      <div className="max-w-xl mx-auto px-6 py-24 text-center">
        <p className="mb-6 text-sm font-medium uppercase tracking-[0.25em] text-[#C8911A]">
          Almost Ready
        </p>
        <h1 className="font-[family-name:var(--font-serif)] text-5xl sm:text-6xl font-semibold tracking-tight text-[#1A1A1A] leading-[1.1]">
          Coming Soon
        </h1>
        <p className="mt-6 text-lg leading-8 text-slate-600">
          We&apos;re putting the finishing touches on this experience. Memberships and
          instant access to premium opportunities are on the way.
        </p>
        <p className="mt-3 text-base text-slate-500">
          Want early access, or to discuss an opportunity directly? Book a call and
          we&apos;ll look after you personally.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="https://calendly.com/demetrisgaroufalias/30min?month=2026-07"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#C8911A] px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-amber-900/10 hover:bg-[#b07f16] hover:-translate-y-0.5 transition-all duration-200"
          >
            Book a Strategy Call
          </Link>
          <Link
            href="/"
            className="rounded-full border border-slate-300 px-7 py-3.5 text-base font-semibold text-[#1A1A1A] hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all duration-200"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
