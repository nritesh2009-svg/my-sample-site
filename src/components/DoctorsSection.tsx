import { Calendar } from 'lucide-react';
import { DOCTORS, type DoctorProfile } from '../data/clinicData';
import type { Language } from '../utils/clinicLogic';
import { RevealOnScroll } from './Motion';

interface DoctorsSectionProps {
  lang: Language;
  onBookDoctor: (doctor: DoctorProfile) => void;
}

function getDoctorInitials(name: string): string {
  const parts = name
    .replace(/^Dr\.?\s*/i, '')
    .split(/\s+/)
    .map((part) => part.replace(/\./g, ''))
    .filter(Boolean);
  if (parts.length === 0) return 'DR';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function DoctorsSection({ lang, onBookDoctor }: DoctorsSectionProps) {
  return (
    <section
      id="doctors"
      className="scroll-mt-16 border-b border-slate-200 bg-slate-50 py-14 sm:py-20 md:scroll-mt-28 dark:border-slate-800 dark:bg-[#0E1720]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <RevealOnScroll className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance] sm:text-4xl dark:text-white">
            {lang === 'hi'
              ? 'हमारे चिकित्सक एवं विशेषज्ञ'
              : 'Specialist Physicians & Care Team'}
          </h2>
          <p className="mt-2.5 text-base text-slate-600 dark:text-slate-300">
            {lang === 'hi'
              ? 'डॉ. एस. के. मौर्य (MBBS, MD मेडिसिन) के नेतृत्व में अनुभवी और संवेदनशील चिकित्सकों की टीम।'
              : 'Led by Dr. S. K. Maurya alongside visiting consultants committed to accurate diagnosis, ethical care, and clear communication.'}
          </p>
        </RevealOnScroll>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {DOCTORS.map((doc, idx) => (
            <RevealOnScroll key={doc.id} delayMs={idx * 90} className="flex">
              <article
                className={`card-lift flex w-full flex-col overflow-hidden rounded-xl border bg-white p-6 dark:bg-[#131C24] ${
                  doc.isLead
                    ? 'border-t-2 border-slate-200 border-t-teal-700 dark:border-slate-800 dark:border-t-teal-400'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start gap-4">
                    <div
                      aria-hidden="true"
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-display text-sm font-bold tracking-wide ${
                        doc.isLead
                          ? 'bg-teal-700 text-white dark:bg-teal-500 dark:text-slate-950'
                          : 'bg-slate-100 text-teal-800 dark:bg-slate-800 dark:text-teal-300'
                      }`}
                    >
                      {getDoctorInitials(doc.name)}
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
                        {doc.role[lang]}
                      </p>

                      <h3 className="mt-0.5 font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                        {doc.name}
                      </h3>

                      <p className="mt-0.5 text-sm font-medium text-slate-600 dark:text-slate-300">
                        {doc.credentials}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-300">
                    {doc.highlights.map((item, idx) => (
                      <li key={idx}>• {item[lang]}</li>
                    ))}
                  </ul>

                  <p className="mt-4 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {doc.specialties.map((s) => s[lang]).join(' · ')}
                  </p>

                  <div className="mt-auto pt-5">
                    <p className="mb-3 text-xs font-medium text-slate-500 dark:text-slate-400">
                      {doc.availability[lang]}
                    </p>
                    <button
                      type="button"
                      onClick={() => onBookDoctor(doc)}
                      className={`btn-lift inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                        doc.isLead
                          ? 'bg-teal-700 text-white hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400'
                          : 'border border-slate-300 bg-white text-slate-900 hover:bg-slate-50 dark:border-slate-700 dark:bg-transparent dark:text-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <Calendar className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {lang === 'hi' ? 'परामर्श बुक करें' : 'Book Consult'}
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
