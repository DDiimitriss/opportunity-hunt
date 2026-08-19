import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getOpportunityBySlug, getAllOpportunitySlugs } from '@/sanity/lib/queries';
import { urlFor } from '@/sanity/lib/image';

export const revalidate = 60;

export async function generateStaticParams() {
  const slugs = await getAllOpportunitySlugs();
  return slugs.map((item: any) => ({ slug: item.slug }));
}

export default async function OpportunityDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const opp = await getOpportunityBySlug(slug);

  if (!opp) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#FBF9F4] text-[#1A1A1A] font-[family-name:var(--font-sans)]">
      <div className="max-w-4xl mx-auto px-6 py-16 lg:py-24">

        <Link href="/#opportunities" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-[#C8911A] transition-colors duration-200">
          <span aria-hidden="true">←</span> Back to opportunities
        </Link>

        <div className="mt-8">
          <span className="inline-block rounded-full border border-[#C8911A]/25 bg-[#C8911A]/5 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#C8911A]">
            {opp.category}
          </span>
        </div>

        <h1 className="mt-4 font-[family-name:var(--font-serif)] text-4xl sm:text-5xl font-semibold tracking-tight text-[#1A1A1A] leading-[1.1]">
          {opp.title}
        </h1>

        {opp.metric && (
          <p className="mt-4 text-lg font-medium text-[#C8911A]">{opp.metric}</p>
        )}

        <div className="relative mt-10 h-64 sm:h-96 w-full overflow-hidden rounded-2xl border border-slate-200">
          {opp.mainImage ? (
            <Image
              src={urlFor(opp.mainImage).width(1200).height(600).url()}
              alt={opp.title || 'Opportunity'}
              fill
              sizes="(max-width: 768px) 100vw, 896px"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#F4F0E8] via-[#EFE9DC] to-[#E8DFC9]">
              <span className="font-[family-name:var(--font-serif)] text-6xl text-[#C8911A]/40">OH</span>
            </div>
          )}
        </div>

        <div className="mt-10 prose prose-slate max-w-none">
          <p className="text-lg leading-8 text-slate-700 whitespace-pre-line">
            {opp.description}
          </p>
        </div>

        <div className="mt-16 rounded-2xl border border-[#C8911A]/30 bg-white p-8 sm:p-10 text-center shadow-sm">
          <h2 className="font-[family-name:var(--font-serif)] text-2xl sm:text-3xl font-semibold text-[#1A1A1A]">
            Want the full picture?
          </h2>
          <p className="mt-3 text-slate-600 max-w-xl mx-auto">
            Unlock the complete details, contacts, and execution playbook for this
            opportunity — or book a private strategy call to explore it directly.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/coming-soon" className="rounded-full bg-[#C8911A] px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-amber-900/10 hover:bg-[#b07f16] hover:-translate-y-0.5 transition-all duration-200">
              Book a Strategy Call
            </Link>
            <Link href="/#pricing" className="rounded-full border border-slate-300 px-7 py-3.5 text-base font-semibold text-[#1A1A1A] hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all duration-200">
              View Membership Plans
            </Link>
          </div>
        </div>

      </div>
    </main>
  );
}
