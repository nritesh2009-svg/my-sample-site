import { useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { CATEGORY_TABS, CLINICAL_CASES } from '../data/clinicData';
import {
  filterClinicalCases,
  type CaseCategory,
  type Language,
} from '../utils/clinicLogic';
import { ComparisonSlider } from './ComparisonSlider';
import { RevealOnScroll } from './Motion';

interface ResultsGalleryProps {
  lang: Language;
  onBookSimilar: (departmentId: string) => void;
}

export function ResultsGallery({ lang, onBookSimilar }: ResultsGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<CaseCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCases = useMemo(
    () => filterClinicalCases(CLINICAL_CASES, activeCategory, searchQuery),
    [activeCategory, searchQuery]
  );

  const handleReset = () => {
    setActiveCategory('all');
    setSearchQuery('');
  };

  return (
    <section
      id="results"
      className="scroll-mt-16 border-b border-slate-200 bg-slate-50 py-14 sm:py-20 md:scroll-mt-28 dark:border-slate-800 dark:bg-[#0E1720]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Section Header */}
        <RevealOnScroll className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance] sm:text-4xl dark:text-white">
              {lang === 'hi'
                ? 'तुलनात्मक क्लिनिकल परिणाम गैलरी'
                : 'Interactive Clinical Results Gallery'}
            </h2>
            <p className="mt-2.5 text-base text-slate-600 dark:text-slate-300">
              {lang === 'hi'
                ? 'प्रत्येक कार्ड पर स्लाइडर को बाएँ या दाएँ खींचकर प्रारंभिक स्थिति और उपचार के बाद के प्रमाणित सुधार की तुलना करें।'
                : 'Drag the divider across each card (or use arrow keys) to compare baseline clinical presentation against structured post-protocol outcomes.'}
            </p>
          </div>
          <p className="text-sm font-medium text-slate-500 tabular-nums shrink-0 dark:text-slate-400">
            {filteredCases.length}{' '}
            {lang === 'hi'
              ? `परिणाम प्रदर्शित (${CLINICAL_CASES.length} में से)`
              : `of ${CLINICAL_CASES.length} documented protocols`}
          </p>
        </RevealOnScroll>

        {/* Upgraded Feature: Quick Symptom / Treatment Search Bar + Category Filter Tabs */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label={
              lang === 'hi' ? 'उपचार श्रेणी फ़िल्टर' : 'Filter clinical results by department'
            }
            className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-200/70 p-1 dark:bg-slate-800/80"
          >
            {CATEGORY_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 sm:text-sm ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-sm dark:bg-teal-500 dark:text-slate-950'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {tab.label[lang]}
                </button>
              );
            })}
          </div>

          {/* Symptom / Procedure Quick Search */}
          <div className="relative w-full lg:w-80">
            <label htmlFor="gallery-search" className="sr-only">
              {lang === 'hi'
                ? 'लक्षण या उपचार खोजें'
                : 'Search symptoms or treatments'}
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="gallery-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                lang === 'hi'
                  ? 'खोजें: शुगर, डेंगू, बाल, दर्द...'
                  : 'Search: diabetes, dengue, vitiligo...'
              }
              className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-9 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20 dark:border-slate-700 dark:bg-[#131C24] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-teal-400"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={lang === 'hi' ? 'खोज साफ़ करें' : 'Clear search query'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Results Card Grid */}
        {filteredCases.length > 0 ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCases.map((item, idx) => (
              <RevealOnScroll
                key={item.id}
                delayMs={(idx % 3) * 80}
                className="flex"
              >
                <article className="card-lift flex w-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#131C24]">
                  <ComparisonSlider item={item} lang={lang} />

                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
                      {item.procedure[lang]} · {item.timeline[lang]}
                    </p>

                    <h3 className="mt-1.5 font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                      {item.title[lang]}
                    </h3>

                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.summary[lang]}
                    </p>

                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5 dark:border-slate-800">
                      <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                        {item.outcomeMetric[lang]}
                      </span>
                      <button
                        type="button"
                        onClick={() => onBookSimilar(item.departmentId)}
                        className="btn-lift inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-semibold text-teal-700 hover:text-teal-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:text-teal-400 dark:hover:text-teal-200"
                      >
                        <span>{lang === 'hi' ? 'परामर्श लें' : 'Consult'}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        ) : (
          <RevealOnScroll className="mt-8 rounded-xl border border-slate-200 bg-white px-6 py-12 text-center dark:border-slate-800 dark:bg-[#131C24]">
            <p className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              {lang === 'hi'
                ? 'इस खोज से मेल खाने वाला कोई परिणाम नहीं मिला।'
                : 'No clinical cases matched your current filter.'}
            </p>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              {lang === 'hi'
                ? 'कृपया दूसरा लक्षण आज़माएँ या सभी परिणाम देखें।'
                : 'Try searching for diabetes, dengue, vitiligo, hair, or joint pain.'}
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="btn-lift mt-5 inline-flex items-center justify-center rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 cursor-pointer dark:bg-teal-500 dark:text-slate-950"
            >
              {lang === 'hi' ? 'सभी फ़िल्टर रीसेट करें' : 'Reset Filters'}
            </button>
          </RevealOnScroll>
        )}
      </div>
    </section>
  );
}
