import Link from 'next/link';
import Image from 'next/image';
import { getOpportunities } from '@/sanity/lib/queries';
import { urlFor } from '@/sanity/lib/image';

export const revalidate = 60;

export default async function OpportunityHuntPage() {
  const opportunities = await getOpportunities();

  return (
    <main className="min-h-screen bg-[#FBF9F4] text-[#1A1A1A] font-[family-name:var(--font-sans)]">

      {/* --- BLOCK 1: HERO SECTION --- */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.5]">
          <svg className="w-[min(1100px,95%)] h-auto" viewBox="0 0 1100 500" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
              <linearGradient id="goldLine" x1="0" y1="500" x2="1100" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#C8911A" stopOpacity="0" />
                <stop offset="0.35" stopColor="#C8911A" stopOpacity="0.55" />
                <stop offset="1" stopColor="#C8911A" stopOpacity="0.9" />
              </linearGradient>
            </defs>
            <path d="M40 430 L250 360 L430 400 L620 250 L800 300 L1000 90" stroke="url(#goldLine)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="1000" cy="90" r="34" stroke="#C8911A" strokeWidth="1.5" strokeOpacity="0.8" />
            <circle cx="1000" cy="90" r="16" stroke="#C8911A" strokeWidth="1.5" strokeOpacity="0.55" />
            <line x1="1000" y1="34" x2="1000" y2="70" stroke="#C8911A" strokeWidth="1.5" strokeOpacity="0.7" />
            <line x1="1000" y1="110" x2="1000" y2="146" stroke="#C8911A" strokeWidth="1.5" strokeOpacity="0.7" />
            <line x1="944" y1="90" x2="980" y2="90" stroke="#C8911A" strokeWidth="1.5" strokeOpacity="0.7" />
            <line x1="1020" y1="90" x2="1056" y2="90" stroke="#C8911A" strokeWidth="1.5" strokeOpacity="0.7" />
            <circle cx="1000" cy="90" r="3" fill="#C8911A" />
          </svg>
        </div>
        <div className="relative max-w-7xl mx-auto px-6 py-28 sm:py-36 lg:px-8 text-center">
          <p className="mb-6 text-sm font-medium uppercase tracking-[0.25em] text-[#C8911A]">
            Intelligence, Curated
          </p>
          <h1 className="font-[family-name:var(--font-serif)] text-5xl font-semibold tracking-tight sm:text-7xl lg:text-8xl text-[#1A1A1A] leading-[1.05]">
            Stop Searching.
            <br />
            <span className="text-[#C8911A]">Start Closing.</span>
          </h1>
          <p className="mt-8 text-lg leading-8 text-slate-600 max-w-2xl mx-auto">
            The intelligence engine for hidden B2B, B2C, and C2B opportunities.
            We curate high-value, vetted deals across key sectors — so you can stop
            searching and start closing.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="#pricing" className="rounded-full bg-[#C8911A] px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-amber-900/10 hover:bg-[#b07f16] hover:-translate-y-0.5 transition-all duration-200">
              Get the Free Weekly Brief
            </Link>
            <Link href="https://calendly.com/demetrisgaroufalias/30min?month=2026-07" target="_blank" rel="noopener noreferrer" className="rounded-full border border-slate-300 px-7 py-3.5 text-base font-semibold text-[#1A1A1A] hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all duration-200">
              Book a Strategy Call <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* --- BLOCK 2: HOW IT WORKS --- */}
      <section className="py-24 sm:py-32 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-[#C8911A]">
              The Method
            </p>
            <h2 className="font-[family-name:var(--font-serif)] text-4xl font-semibold tracking-tight sm:text-5xl text-[#1A1A1A]">
              Your Unfair Advantage
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              We combine AI-driven discovery with human expert curation to bring you
              only what matters.
            </p>
          </div>
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: 'Discover', body: 'Browse our curated directory of vetted opportunities across our key focus areas.' },
              { step: 'Deep Dive', body: 'Unlock the full data, contacts, and execution playbooks with a Premium subscription.' },
              { step: 'Execute', body: 'Book a private consultation with our experts to map your exact next move and close the deal.' },
            ].map((item, i) => (
              <div key={item.step} className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C8911A]/40 text-[#C8911A] font-[family-name:var(--font-serif)] text-xl">
                  {i + 1}
                </div>
                <h3 className="mt-6 text-xl font-semibold text-[#1A1A1A]">{item.step}</h3>
                <p className="mt-2 text-slate-600 leading-7">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- BLOCK 2.5: LATEST OPPORTUNITIES (DYNAMIC) --- */}
      <section className="border-y border-slate-200/70 bg-[#F4F0E8] py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-[#C8911A]">
              Fresh Finds
            </p>
            <h2 className="font-[family-name:var(--font-serif)] text-4xl font-semibold tracking-tight sm:text-5xl text-[#1A1A1A]">
              Latest Hidden Opportunities
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              A sneak peek at the high-value deals we are currently curating.
            </p>
          </div>
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {opportunities && opportunities.length > 0 ? (
              opportunities.map((opp: any) => (
                <Link key={opp._id} href={`/opportunities/${opp.slug}`} className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
                  <div className="relative h-44 w-full overflow-hidden">
                    {opp.mainImage ? (
                      <Image src={urlFor(opp.mainImage).width(800).height(440).url()} alt={opp.title || 'Opportunity'} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#F4F0E8] via-[#EFE9DC] to-[#E8DFC9]">
                        <span className="font-[family-name:var(--font-serif)] text-4xl text-[#C8911A]/40">OH</span>
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <span className="inline-block rounded-full border border-[#C8911A]/25 bg-[#C8911A]/5 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#C8911A]">
                      {opp.category}
                    </span>
                    <h3 className="mt-4 font-[family-name:var(--font-serif)] text-2xl font-semibold text-[#1A1A1A]">
                      {opp.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600 line-clamp-3">
                      {opp.description}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                      <span className="text-sm font-medium text-slate-700">{opp.metric}</span>
                      <span className="text-sm font-semibold text-[#C8911A] group-hover:translate-x-0.5 transition-transform duration-200">
                        View Details →
                      </span>
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              <div className="col-span-3 rounded-2xl border border-dashed border-slate-300 py-16 text-center">
                <p className="text-lg text-slate-600">No opportunities published yet.</p>
                <p className="mt-2 text-sm text-slate-500">Log into <span className="text-[#C8911A]">/studio</span> to publish your first one.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* --- BLOCK 3: PRICING / TIERS --- */}
      <section id="pricing" className="py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-[#C8911A]">
              Membership
            </p>
            <h2 className="font-[family-name:var(--font-serif)] text-4xl font-semibold tracking-tight sm:text-5xl text-[#1A1A1A]">
              Choose Your Path
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              From free discovery to elite execution. Scale your involvement as you grow.
            </p>
          </div>
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
              <h3 className="text-lg font-semibold text-[#1A1A1A]">Scout</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">Perfect for keeping your finger on the pulse.</p>
              <p className="mt-6 flex items-baseline gap-x-1">
                <span className="font-[family-name:var(--font-serif)] text-5xl font-semibold text-[#1A1A1A]">$0</span>
                <span className="text-base font-semibold text-slate-500">/mo</span>
              </p>
              <ul className="mt-8 space-y-3 text-sm leading-6 text-slate-600">
                <li>Weekly teaser newsletter</li>
                <li>Basic directory access</li>
                <li>Community updates</li>
              </ul>
              <Link href="/coming-soon" className="mt-8 block rounded-full border border-slate-300 px-4 py-2.5 text-center text-sm font-semibold text-[#1A1A1A] hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all duration-200">
                Start for Free
              </Link>
            </div>
            <div className="relative rounded-2xl border-2 border-[#C8911A] bg-white p-8 shadow-xl shadow-amber-900/5">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-[#C8911A] px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                Most Popular
              </div>
              <h3 className="text-lg font-semibold text-[#C8911A]">Operator</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">For professionals ready to execute.</p>
              <p className="mt-6 flex items-baseline gap-x-1">
                <span className="font-[family-name:var(--font-serif)] text-5xl font-semibold text-[#1A1A1A]">$99</span>
                <span className="text-base font-semibold text-slate-500">/mo</span>
              </p>
              <ul className="mt-8 space-y-3 text-sm leading-6 text-slate-700">
                <li><strong className="text-[#1A1A1A]">Everything in Scout, plus:</strong></li>
                <li>Full directory &amp; deep-dives</li>
                <li>Direct contact information</li>
                <li>Execution playbooks</li>
              </ul>
              <Link href="/coming-soon" className="mt-8 block rounded-full bg-[#C8911A] px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-[#b07f16] transition-colors duration-200">
                Get Operator Access
              </Link>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
              <h3 className="text-lg font-semibold text-[#1A1A1A]">Elite</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">For those who want expert guidance.</p>
              <p className="mt-6 flex items-baseline gap-x-1">
                <span className="font-[family-name:var(--font-serif)] text-5xl font-semibold text-[#1A1A1A]">$250</span>
                <span className="text-base font-semibold text-slate-500">/session</span>
              </p>
              <ul className="mt-8 space-y-3 text-sm leading-6 text-slate-600">
                <li><strong className="text-[#1A1A1A]">Everything in Operator, plus:</strong></li>
                <li>1:1 Private Strategy Call</li>
                <li>Custom opportunity mapping</li>
                <li>Direct expert access</li>
              </ul>
              <Link href="/coming-soon" className="mt-8 block rounded-full border border-slate-300 px-4 py-2.5 text-center text-sm font-semibold text-[#1A1A1A] hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all duration-200">
                Book a Call
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-[#F4F0E8] py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <p className="font-[family-name:var(--font-serif)] text-lg text-[#1A1A1A]">Opportunity Hunt</p>
          <p className="mt-2 text-sm text-slate-500">&copy; 2026 Opportunity Hunt. Built for the modern entrepreneur.</p>
        </div>
      </footer>
    </main>
  );
}
