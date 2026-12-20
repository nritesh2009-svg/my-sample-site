import { ArrowUpRight } from 'lucide-react';
import type { Language } from '../utils/clinicLogic';
import { RevealOnScroll } from './Motion';

interface SpecialtiesSectionProps {
  lang: Language;
  onSelectDepartment: (departmentId: string) => void;
}

const SPECIALTY_ROWS = [
  {
    index: '01',
    departmentId: 'internal-medicine',
    title: {
      en: 'Internal Medicine, Diabetes & Cardiac Care',
      hi: 'इंटरनल मेडिसिन, मधुमेह एवं हृदय देखभाल',
    },
    desc: {
      en: 'Comprehensive management for Type-2 diabetes, blood pressure, thyroid disorders, chest pain evaluation, and preventive adult health led by Dr. S. K. Maurya.',
      hi: 'डॉ. एस. के. मौर्य के नेतृत्व में मधुमेह, रक्तचाप, थायराइड, हृदय जोखिम जांच और संपूर्ण वयस्क चिकित्सा।',
    },
    meta: {
      en: '26+ Sugar Control Mentions · 8 Cardiac Mentions',
      hi: '26+ शुगर नियंत्रण समीक्षाएँ · 8 हृदय देखभाल समीक्षाएँ',
    },
  },
  {
    index: '02',
    departmentId: 'dengue-acute',
    title: {
      en: '24-Hour Dengue, Fever & Acute Medicine',
      hi: '24 घंटे डेंगू, बुखार एवं आपातकालीन चिकित्सा',
    },
    desc: {
      en: 'Round-the-clock diagnostic triage, serial platelet & CBC tracking, IV hydration stabilization, and clear warning-sign guidance for families.',
      hi: '24×7 त्वरित जांच, प्लेटलेट व सीबीसी निगरानी, फ्लूइड संतुलन और समयबद्ध फॉलो-अप।',
    },
    meta: {
      en: '14+ Dengue Reviews · Open 24 Hours',
      hi: '14+ डेंगू समीक्षाएँ · 24 घंटे सेवा',
    },
  },
  {
    index: '03',
    departmentId: 'dermatology',
    title: {
      en: 'Dermatology & Hair Restoration Wing',
      hi: 'त्वचा रोग एवं हेयर रेस्टोरेशन विंग',
    },
    desc: {
      en: 'Visiting specialist protocols for vitiligo stabilization, acne scar resurfacing, eczema, and conservative micro-FUE hair restoration planning.',
      hi: 'विटिलिगो, मुहांसों के निशान, एलर्जी और माइक्रो-FUE हेयर प्लानिंग हेतु विशेषज्ञ परामर्श।',
    },
    meta: {
      en: 'Tue, Thu, Sat · Specialty Wing',
      hi: 'मंगल, गुरु, शनि · विशेषज्ञ विंग',
    },
  },
  {
    index: '04',
    departmentId: 'rheumatology',
    title: {
      en: 'Rheumatology & Chronic Joint / Back Pain',
      hi: 'रूमेटोलॉजी एवं जोड़, कंधे व कमर दर्द',
    },
    desc: {
      en: 'Differential diagnosis for persistent shoulder pain, lower back discomfort, arthritis, and autoimmune flare management focused on restoring mobility.',
      hi: 'लगातार कंधे, कमर व जोड़ों के दर्द तथा गठिया रोग का सटीक निदान व सुरक्षित प्रबंधन।',
    },
    meta: {
      en: 'Mon, Wed, Fri · Appointment Recommended',
      hi: 'सोम, बुध, शुक्र · अपॉइंटमेंट अनुशंसित',
    },
  },
];

export function SpecialtiesSection({
  lang,
  onSelectDepartment,
}: SpecialtiesSectionProps) {
  return (
    <section
      id="specialties"
      className="scroll-mt-16 border-b border-slate-200 bg-white py-14 sm:py-20 md:scroll-mt-28 dark:border-slate-800 dark:bg-[#0B1218]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <RevealOnScroll className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance] sm:text-4xl dark:text-white">
            {lang === 'hi'
              ? 'एकीकृत चिकित्सा विभाग'
              : 'Integrated Clinical Specialties'}
          </h2>
          <p className="mt-2.5 text-base text-slate-600 dark:text-slate-300">
            {lang === 'hi'
              ? 'सटीक जांच, किफायती दवाओं और रोगी-केंद्रित परामर्श के साथ चार प्रमुख विभाग।'
              : 'Four focused clinical departments combining daily 24-hour internal medicine with scheduled specialist consultations.'}
          </p>
        </RevealOnScroll>

        <div className="mt-10 divide-y divide-slate-200 border-t border-b border-slate-200 dark:divide-slate-800 dark:border-slate-800">
          {SPECIALTY_ROWS.map((row, idx) => (
            <RevealOnScroll key={row.index} delayMs={idx * 70}>
              <div className="grid gap-4 py-7 transition-colors hover:bg-slate-50/70 md:grid-cols-12 md:items-center md:px-3 dark:hover:bg-slate-900/40">
                <div className="md:col-span-5">
                  <span className="font-mono text-xs font-medium text-teal-700 tabular-nums dark:text-teal-400">
                    {row.index}.
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                    {row.title[lang]}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {row.meta[lang]}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-slate-600 md:col-span-5 dark:text-slate-300">
                  {row.desc[lang]}
                </p>

                <div className="flex md:col-span-2 md:justify-end">
                  <button
                    type="button"
                    onClick={() => onSelectDepartment(row.departmentId)}
                    className="btn-lift inline-flex items-center gap-1.5 rounded px-2.5 py-1.5 text-sm font-semibold text-teal-700 hover:text-teal-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:text-teal-400 dark:hover:text-teal-200"
                  >
                    <span>{lang === 'hi' ? 'स्लॉट बुक करें' : 'Book Slot'}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
