import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { BRANCHES } from '../data/clinicData';
import type { Language } from '../utils/clinicLogic';
import { RevealOnScroll } from './Motion';

interface LocationsSectionProps {
  lang: Language;
  selectedBranchId: string;
  onSelectBranch: (id: string) => void;
  onOpenBooking: (branchId: string) => void;
}

export function LocationsSection({
  lang,
  selectedBranchId,
  onSelectBranch,
  onOpenBooking,
}: LocationsSectionProps) {
  return (
    <section
      id="locations"
      className="scroll-mt-16 border-b border-slate-200 bg-slate-50 py-14 sm:py-20 md:scroll-mt-28 dark:border-slate-800 dark:bg-[#0E1720]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <RevealOnScroll className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance] sm:text-4xl dark:text-white">
            {lang === 'hi'
              ? 'क्लिनिक स्थान एवं संपर्क'
              : 'Clinic Locations & Contact'}
          </h2>
          <p className="mt-2.5 text-base text-slate-600 dark:text-slate-300">
            {lang === 'hi'
              ? 'मेडिकल कॉलेज रोड, बशारतपुर, गोरखपुर में 24 घंटे सुलभ चिकित्सा केंद्र।'
              : 'Conveniently located near HN Singh Chowk and Union Bank on Medical College Road, Gorakhpur.'}
          </p>
        </RevealOnScroll>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {BRANCHES.map((branch, idx) => {
            const isSelected = selectedBranchId === branch.id;
            return (
              <RevealOnScroll key={branch.id} delayMs={idx * 100} className="h-full">
                <article
                  className={`card-lift flex h-full flex-col rounded-xl border bg-white p-6 transition-colors sm:p-7 dark:bg-[#131C24] ${
                    isSelected
                      ? 'border-teal-600 dark:border-teal-500'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
                  {branch.badge[lang]}
                </p>

                <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {branch.name[lang]}
                </h3>

                <div className="mt-5 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                  <div className="flex items-start gap-2.5">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-teal-700 dark:text-teal-400"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-slate-800 dark:text-slate-100">
                        {branch.address[lang]}
                      </p>
                      <p className="mt-0.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                        {branch.landmark[lang]}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Clock
                      className="h-4 w-4 shrink-0 text-teal-700 dark:text-teal-400"
                      aria-hidden="true"
                    />
                    <span>{branch.hours[lang]}</span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Phone
                      className="h-4 w-4 shrink-0 text-teal-700 dark:text-teal-400"
                      aria-hidden="true"
                    />
                    <a
                      href={`tel:+91${branch.phone.replace(/\D/g, '').slice(-10)}`}
                      className="font-mono font-semibold text-slate-900 hover:text-teal-700 tabular-nums dark:text-white dark:hover:text-teal-300"
                    >
                      {branch.phone}
                    </a>
                  </div>
                </div>

                <p className="mt-4 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  {branch.services[lang]}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectBranch(branch.id);
                      onOpenBooking(branch.id);
                    }}
                    className="btn-lift inline-flex flex-1 items-center justify-center rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
                  >
                    {lang === 'hi' ? 'अपॉइंटमेंट बुक करें' : 'Book at This Centre'}
                  </button>

                  <a
                    href={branch.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-lift inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
                  >
                    <span>{lang === 'hi' ? 'दिशा-निर्देश' : 'Directions'}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
