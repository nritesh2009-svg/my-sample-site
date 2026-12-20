import { useState } from 'react';
import { ArrowRight, Star } from 'lucide-react';
import { CLINIC_ASSETS, CLINIC_INFO, HERO_STATS } from '../data/clinicData';
import type { Language } from '../utils/clinicLogic';
import { CountUpNumber, RevealOnScroll } from './Motion';

interface HeroProps {
  lang: Language;
  onOpenBooking: () => void;
}

export function Hero({ lang, onOpenBooking }: HeroProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="top"
      className="scroll-mt-16 border-b border-slate-200 bg-white md:scroll-mt-28 dark:border-slate-800 dark:bg-[#0B1218]"
    >
      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:py-16">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="hero-enter hero-delay-1 text-sm font-medium text-teal-700 dark:text-teal-400">
              {CLINIC_INFO.leadDoctor} · {CLINIC_INFO.leadCredentials} ·{' '}
              {lang === 'hi' ? 'गोरखपुर' : 'Gorakhpur'}
            </p>

            <h2 className="hero-enter hero-delay-2 mt-4 font-display text-[clamp(2.15rem,4vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-slate-900 [text-wrap:balance] dark:text-white">
              {lang === 'hi'
                ? 'वास्तविक रोगी परिणाम, विज्ञान एवं नैतिक चिकित्सा पर आधारित'
                : 'Real Patient Results, Backed by Science & Ethical Protocols'}
            </h2>

            <p className="hero-enter hero-delay-3 mt-5 max-w-[60ch] text-base leading-relaxed text-slate-600 sm:text-[17px] dark:text-slate-300">
              {lang === 'hi'
                ? 'मेडिकल कॉलेज रोड, बशारतपुर पर 24 घंटे उपलब्ध। प्रमाण-आधारित मधुमेह नियंत्रण, डेंगू एवं हृदय देखभाल, तथा त्वचा, बाल और जोड़ रोगों के विशेषज्ञ परामर्श।'
                : 'Evidence-based internal medicine and specialist care on Medical College Road, Basharatpur. Trusted round-the-clock for diabetes control, dengue management, cardiac stabilization, and visiting dermatology, hair, and rheumatology protocols.'}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="hero-enter hero-delay-4 mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenBooking}
                className="btn-lift inline-flex items-center justify-center gap-2 rounded-lg bg-teal-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-800 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400 dark:focus-visible:ring-offset-[#0B1218]"
              >
                <span>
                  {lang === 'hi' ? 'परामर्श बुक करें' : 'Book Consultation'}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#results"
                className="btn-lift inline-flex items-center justify-center rounded-lg border border-slate-300 bg-transparent px-6 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800/60"
              >
                {lang === 'hi' ? 'परिणाम देखें' : 'Explore Results'}
              </a>
            </div>

            {/* Quiet Unboxed Social Proof */}
            <div className="hero-enter hero-delay-5 mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1 font-semibold text-slate-900 dark:text-slate-100">
                <Star
                  className="h-4 w-4 fill-amber-500 text-amber-500"
                  aria-hidden="true"
                />
                <span className="tabular-nums">
                  <CountUpNumber value={`${CLINIC_INFO.rating} / 5`} durationMs={1800} />
                </span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                <CountUpNumber value={String(CLINIC_INFO.reviewCount)} durationMs={2000} />{' '}
                {lang === 'hi' ? 'सत्यापित गूगल समीक्षाएँ' : 'verified Google reviews'}
              </span>
              <span aria-hidden="true">·</span>
              <span>{CLINIC_INFO.hoursShort[lang]}</span>
            </div>
          </div>

          {/* Right Editorial Photography Frame */}
          <div className="hero-enter hero-delay-media lg:col-span-6">
            <div className="relative h-72 w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 sm:h-80 lg:h-full lg:min-h-[410px] dark:border-slate-800 dark:bg-slate-900">
              {!imgFailed ? (
                <img
                  src={CLINIC_ASSETS.heroLobby}
                  alt={
                    lang === 'hi'
                      ? 'एकांशी पॉलीक्लिनिक का आधुनिक स्वागत कक्ष और प्रतीक्षालय'
                      : 'Modern sunlit reception and organized waiting area at Ekanshi Polyclinic, Gorakhpur'
                  }
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-teal-900 via-slate-900 to-slate-800 p-8 text-center text-white">
                  <p className="font-display text-2xl font-bold">
                    {CLINIC_INFO.name}
                  </p>
                  <p className="mt-2 text-sm text-teal-200">
                    {CLINIC_INFO.leadDoctor} · {CLINIC_INFO.leadCredentials}
                  </p>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent p-5 text-white">
                <p className="text-sm font-medium">
                  {lang === 'hi'
                    ? 'यूनियन बैंक, 241 A, मेडिकल कॉलेज रोड, बशारतपुर'
                    : '241 A, Medical College Road, near HN Singh Chowk, Basharatpur'}
                </p>
                <p className="mt-0.5 text-xs text-slate-200">
                  {lang === 'hi'
                    ? 'स्वच्छ, व्यवस्थित प्रतीक्षालय · न्यूनतम प्रतीक्षा समय'
                    : 'Clean, organized waiting area · Minimal wait times'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Box Stat Counter Grid */}
        <RevealOnScroll className="mt-10 md:mt-12" delayMs={100}>
          <div className="grid grid-cols-2 divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-slate-50/70 md:grid-cols-4 md:divide-x md:divide-y-0 dark:divide-slate-800 dark:border-slate-800 dark:bg-[#111A22]">
            {HERO_STATS.map((stat, idx) => (
              <div
                key={stat.value}
                className={`p-5 sm:p-6 ${
                  idx % 2 === 1 ? 'border-l border-slate-200 md:border-l-0 dark:border-slate-800' : ''
                }`}
              >
                <p className="font-display text-2xl font-bold tracking-tight text-slate-900 tabular-nums sm:text-3xl dark:text-white">
                  <CountUpNumber value={stat.value} durationMs={2000} />
                </p>
                <p className="mt-1.5 text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {stat.label[lang]}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {stat.sublabel[lang]}
                </p>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
