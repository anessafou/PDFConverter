import { cache, Suspense } from 'react';
import { unstable_cache } from 'next/cache';
import type { Locale } from '@/config/i18n-registry';
import { getPublicReviewData } from '@/core/reviews/public-review-data';
import { translate } from '@/locales/translate';
import ReviewSchema from './ReviewSchema';
import ReviewSection from './ReviewSection';

const loadCachedReviews = unstable_cache(async (toolSlug: string) => {
  const data = await getPublicReviewData(toolSlug);
  if (!data.stats) throw new Error('Tool reviews unavailable');
  return data;
}, ['tool-public-reviews'], { revalidate: 60 });

const loadReviews = cache(async (toolSlug: string) => {
  try {
    return await loadCachedReviews(toolSlug);
  } catch {
    return { stats: null, reviews: [] };
  }
});

export function ToolReviewSchema(props: { toolSlug: string; toolName: string; toolDescription: string }) {
  return <Suspense fallback={null}><ReviewSchemaWithData {...props} /></Suspense>;
}

async function ReviewSchemaWithData(props: { toolSlug: string; toolName: string; toolDescription: string }) {
  const { stats, reviews } = await loadReviews(props.toolSlug);
  return <ReviewSchema {...props} stats={stats} reviews={reviews} />;
}

export function ToolReviewSection(props: { toolSlug: string; toolName: string }) {
  return <Suspense fallback={null}><ReviewSectionWithData {...props} /></Suspense>;
}

async function ReviewSectionWithData({ toolSlug, toolName }: { toolSlug: string; toolName: string }) {
  const { stats, reviews } = await loadReviews(toolSlug);
  return <ReviewSection itemSlug={toolSlug} toolName={toolName} initialStats={stats} initialReviews={reviews} />;
}

export function ToolRating(props: { toolSlug: string; locale: Locale; freeLabel: string }) {
  return <Suspense fallback={null}><RatingWithData {...props} /></Suspense>;
}

async function RatingWithData({ toolSlug, locale, freeLabel }: { toolSlug: string; locale: Locale; freeLabel: string }) {
  const { stats } = await loadReviews(toolSlug);
  if (!stats || stats.reviewCount === 0) return null;

  return (
    <div className="inline-flex items-center gap-2 px-3 py-1 bg-white dark:bg-[#111625] rounded-full border border-slate-200 dark:border-slate-800 shadow-sm text-xs font-semibold text-slate-700 dark:text-slate-300">
      <span className="font-bold text-slate-900 dark:text-white">{translate(locale, stats.ratingValue.toFixed(1).replace('.', ','))}</span>
      <span className="text-amber-400 text-sm">★★★★★</span>
      <span className="text-slate-500">({translate(locale, stats.reviewCount.toLocaleString())})</span>
      <span className="text-slate-300 dark:text-slate-700">•</span>
      <span className="text-emerald-600 font-bold">{freeLabel}</span>
    </div>
  );
}
