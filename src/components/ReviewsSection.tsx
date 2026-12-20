import { useMemo, useState } from 'react';
import { ExternalLink, Star } from 'lucide-react';
import {
  CLINIC_INFO,
  PATIENT_REVIEWS,
  RATING_DISTRIBUTION,
  REVIEW_TOPICS,
} from '../data/clinicData';
import {
  filterReviews,
  type Language,
  type ReviewTopic,
} from '../utils/clinicLogic';
import { CountUpNumber, RevealOnScroll } from './Motion';

interface ReviewsSectionProps {
  lang: Language;
}

export function ReviewsSection({ lang }: ReviewsSectionProps) {
  const [activeTopic, setActiveTopic] = useState<ReviewTopic>('all');

  const visibleReviews = useMemo(
    () => filterReviews(PATIENT_REVIEWS, activeTopic),
    [activeTopic]
  );

  return (
    <section
      id="reviews"
      className="scroll-mt-16 border-b border-slate-200 bg-white py-14 sm:py-20 md:scroll-mt-28 dark:border-slate-800 dark:bg-[#0B1218]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Rating Summary */}
          <RevealOnScroll className="lg:col-span-4">
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance] dark:text-white">
              {lang === 'hi'
                ? 'रोगियों के वास्तविक अनुभव'
                : 'Verified Patient Reviews'}
            </h2>

            <div className="mt-5 flex items-baseline gap-3">
              <span className="font-display text-5xl font-bold tracking-tight text-slate-900 tabular-nums dark:text-white">
                <CountUpNumber value={CLINIC_INFO.rating} durationMs={2000} />
              </span>
              <div>
                <div className="flex items-center gap-0.5" aria-label="4.8 out of 5 stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="h-4 w-4 fill-amber-500 text-amber-500"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-1 text-sm text-slate-600 tabular-nums dark:text-slate-400">
                  <CountUpNumber
                    value={String(CLINIC_INFO.reviewCount)}
                    durationMs={2000}
                  />{' '}
                  {lang === 'hi' ? 'गूगल समीक्षाएँ' : 'Google reviews'}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-2.5">
              {RATING_DISTRIBUTION.map((row) => (
                <div key={row.stars} className="flex items-center gap-3 text-xs">
                  <span className="w-4 font-mono font-medium text-slate-600 tabular-nums dark:text-slate-400">
                    {row.stars}
                  </span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-amber-500"
                      style={{ width: `${row.percent}%` }}
                    />
                  </div>
                  <span className="w-8 text-right font-mono text-slate-500 tabular-nums dark:text-slate-400">
                    <CountUpNumber value={`${row.percent}%`} durationMs={2000} />
                  </span>
                </div>
              ))}
            </div>

            <a
              href={CLINIC_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-900 dark:text-teal-400 dark:hover:text-teal-200"
            >
              <span>
                {lang === 'hi'
                  ? 'गूगल मैप्स पर सभी समीक्षाएँ देखें'
                  : 'View all 772 reviews on Google'}
              </span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>

            <p className="mt-6 border-t border-slate-200 pt-5 text-xs leading-relaxed text-slate-500 dark:border-slate-800 dark:text-slate-400">
              {lang === 'hi'
                ? 'रोगी सेवा चार्टर: हम सभी सुझावों का सम्मान करते हैं और दिन-रात के रिसेप्शन एवं नर्सिंग व्यवहार को निरंतर बेहतर बनाने के लिए प्रतिबद्ध हैं।'
                : 'Patient Care Charter: We actively review all Google feedback—including hospitality suggestions—to continually strengthen courteous day-shift reception and minimal wait times.'}
            </p>
          </RevealOnScroll>

          {/* Right Topic Filters & Review List */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap gap-2">
              {REVIEW_TOPICS.map((topic) => {
                const isSelected = activeTopic === topic.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setActiveTopic(topic.id)}
                    aria-pressed={isSelected}
                    className={`btn-lift rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 sm:text-sm ${
                      isSelected
                        ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-500 dark:bg-teal-500 dark:text-slate-950'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-[#131C24] dark:text-slate-300 dark:hover:border-slate-600'
                    }`}
                  >
                    {topic.label[lang]}{' '}
                    <span className="font-mono text-[11px] opacity-80 tabular-nums">
                      ({topic.count})
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {visibleReviews.map((review, idx) => (
                <RevealOnScroll
                  key={review.id}
                  delayMs={(idx % 2) * 70}
                  className="h-full"
                >
                  <article className="card-lift flex h-full flex-col rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-[#131C24]">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5" aria-label={`${review.rating} stars`}>
                        {Array.from({ length: review.rating }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className="h-3.5 w-3.5 fill-amber-500 text-amber-500"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {review.dateLabel[lang]}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                      “{lang === 'en' && review.translationEn ? review.translationEn : review.text}”
                    </p>

                    <div className="mt-auto pt-4 text-xs text-slate-500 dark:text-slate-400">
                      <p className="font-semibold text-slate-900 dark:text-slate-100">
                        {review.author}
                      </p>
                      <p className="mt-0.5">{review.meta[lang]}</p>
                    </div>
                  </article>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
