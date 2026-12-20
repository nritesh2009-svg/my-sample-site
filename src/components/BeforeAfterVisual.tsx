import { CLINIC_ASSETS } from '../data/clinicData';
import type { ClinicalCase, Language } from '../utils/clinicLogic';

interface VisualProps {
  item: ClinicalCase;
  variant: 'before' | 'after';
  lang: Language;
}

export function BeforeAfterVisual({ item, variant, lang }: VisualProps) {
  const isAfter = variant === 'after';

  if (item.visualType === 'hba1c') {
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between px-4 pb-4 pt-11 ${
          isAfter
            ? 'bg-gradient-to-br from-teal-950 via-[#0d282a] to-slate-900 text-white'
            : 'bg-gradient-to-br from-slate-200 via-slate-100 to-amber-50/70 text-slate-800 dark:from-slate-800 dark:via-slate-900 dark:to-amber-950/30 dark:text-slate-100'
        }`}
      >
        <div
          className={`flex flex-col ${
            isAfter ? 'items-end text-right' : 'items-start text-left'
          }`}
        >
          <p
            className={`text-[11px] font-semibold ${
              isAfter ? 'text-teal-300' : 'text-amber-800 dark:text-amber-400'
            }`}
          >
            {isAfter
              ? lang === 'hi'
                ? 'लक्ष्य HbA1c'
                : 'Target HbA1c'
              : lang === 'hi'
                ? 'प्रारंभिक स्तर'
                : 'Baseline HbA1c'}
          </p>
          <p className="mt-0.5 font-mono text-2xl font-bold leading-none tabular-nums">
            {isAfter ? '6.5%' : '9.4%'}
          </p>
        </div>

        <svg viewBox="0 0 360 112" className="my-auto h-24 w-full" aria-hidden="true">
          <line x1="0" y1="22" x2="360" y2="22" stroke="currentColor" strokeOpacity="0.12" strokeDasharray="4 4" />
          <line x1="0" y1="58" x2="360" y2="58" stroke="currentColor" strokeOpacity="0.12" strokeDasharray="4 4" />
          <line x1="0" y1="92" x2="360" y2="92" stroke="currentColor" strokeOpacity="0.16" />
          {isAfter ? (
            <>
              <path
                d="M 10 24 C 80 30, 140 52, 210 68 C 265 78, 305 80, 350 82 L 350 100 L 10 100 Z"
                fill="#14b8a6"
                fillOpacity="0.24"
              />
              <path
                d="M 10 24 C 80 30, 140 52, 210 68 C 265 78, 305 80, 350 82"
                fill="none"
                stroke="#2dd4bf"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <circle cx="350" cy="82" r="5" fill="#2dd4bf" />
            </>
          ) : (
            <>
              <path
                d="M 10 42 C 60 16, 120 56, 190 24 C 250 12, 300 32, 350 18 L 350 100 L 10 100 Z"
                fill="#d97706"
                fillOpacity="0.2"
              />
              <path
                d="M 10 42 C 60 16, 120 56, 190 24 C 250 12, 300 32, 350 18"
                fill="none"
                stroke="#b45309"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <circle cx="350" cy="18" r="5" fill="#b45309" />
            </>
          )}
        </svg>

        <div
          className={`flex text-[11px] font-mono tabular-nums ${
            isAfter
              ? 'justify-end text-teal-200/90'
              : 'justify-start text-slate-600 dark:text-slate-400'
          }`}
        >
          <span>{isAfter ? 'Fasting 108 mg/dL' : 'Fasting 214 mg/dL'}</span>
        </div>
      </div>
    );
  }

  if (item.visualType === 'dengue') {
    const bars = isAfter
      ? [28, 40, 54, 68, 82, 92, 96]
      : [88, 64, 44, 30, 24, 20, 24];
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between px-4 pb-4 pt-11 ${
          isAfter
            ? 'bg-gradient-to-br from-slate-900 via-[#0e2d2b] to-teal-950 text-white'
            : 'bg-gradient-to-br from-slate-200 via-slate-100 to-rose-50/70 text-slate-800 dark:from-slate-800 dark:via-slate-900 dark:to-rose-950/30 dark:text-slate-100'
        }`}
      >
        <div
          className={`flex flex-col ${
            isAfter ? 'items-end text-right' : 'items-start text-left'
          }`}
        >
          <p
            className={`text-[11px] font-semibold ${
              isAfter ? 'text-teal-300' : 'text-rose-700 dark:text-rose-400'
            }`}
          >
            {isAfter
              ? lang === 'hi'
                ? 'प्लेटलेट्स सामान्य'
                : 'Platelets Restored'
              : lang === 'hi'
                ? 'तीव्र डेंगू चरण'
                : 'Acute Critical Phase'}
          </p>
          <p className="mt-0.5 font-mono text-2xl font-bold leading-none tabular-nums">
            {isAfter ? '1,85,000' : '42,000'}
          </p>
        </div>

        <div className="flex h-24 items-end gap-2 pt-2" aria-hidden="true">
          {bars.map((height, idx) => (
            <div
              key={idx}
              className="flex h-full flex-1 flex-col items-center justify-end gap-1"
            >
              <div
                className={`w-full rounded-t-md ${
                  isAfter
                    ? 'bg-teal-400/90'
                    : 'bg-rose-500/80 dark:bg-rose-400/75'
                }`}
                style={{ height: `${height}%` }}
              />
              <span
                className={`font-mono text-[9px] ${
                  isAfter
                    ? 'text-teal-100/75'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                D{idx + 1}
              </span>
            </div>
          ))}
        </div>

        <div
          className={`flex text-[11px] font-mono tabular-nums ${
            isAfter
              ? 'justify-end text-teal-200/90'
              : 'justify-start text-slate-600 dark:text-slate-400'
          }`}
        >
          <span>{isAfter ? '98.4°F · CBC Stable' : '103.2°F · Low Count'}</span>
        </div>
      </div>
    );
  }

  if (item.visualType === 'vitiligo') {
    return (
      <div className="relative h-full w-full overflow-hidden">
        <img
          src={CLINIC_ASSETS.skinCare}
          alt={item.title[lang]}
          referrerPolicy="no-referrer"
          className={`h-full w-full object-cover transition-all ${
            isAfter
              ? 'brightness-100 contrast-105 saturate-110'
              : 'brightness-105 contrast-90 saturate-[0.3] sepia-[0.14]'
          }`}
        />
        <div
          className={`absolute inset-0 ${
            isAfter
              ? 'bg-gradient-to-t from-slate-950/75 via-transparent to-teal-900/10'
              : 'bg-gradient-to-t from-slate-950/75 via-slate-900/15 to-slate-100/20'
          }`}
        />
        <div
          className={`absolute bottom-3.5 text-white ${
            isAfter ? 'right-4 text-right' : 'left-4 text-left'
          }`}
        >
          <p className="font-mono text-xs font-semibold tabular-nums">
            {isAfter ? '92% Blend' : 'Baseline'}
          </p>
        </div>
      </div>
    );
  }

  if (item.visualType === 'hair-fue') {
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between px-4 pb-4 pt-11 ${
          isAfter
            ? 'bg-gradient-to-br from-slate-900 via-[#102427] to-teal-950 text-white'
            : 'bg-gradient-to-br from-stone-200 via-slate-100 to-slate-200 text-slate-800 dark:from-slate-800 dark:via-slate-800/90 dark:to-slate-900 dark:text-slate-100'
        }`}
      >
        <div
          className={`flex flex-col ${
            isAfter ? 'items-end text-right' : 'items-start text-left'
          }`}
        >
          <p
            className={`text-[11px] font-semibold ${
              isAfter ? 'text-teal-300' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {isAfter
              ? lang === 'hi'
                ? 'सघन घनत्व'
                : 'Restored Density'
              : lang === 'hi'
                ? 'पूर्व घनत्व (ग्रेड IV)'
                : 'Pre-Op Density'}
          </p>
          <p className="mt-0.5 font-mono text-2xl font-bold leading-none tabular-nums">
            {isAfter ? '54 U/cm²' : '18 U/cm²'}
          </p>
        </div>

        {/* Trichoscopy Density Grid Visualization */}
        <svg viewBox="0 0 320 96" className="my-auto h-24 w-full" aria-hidden="true">
          <rect
            x="2"
            y="2"
            width="316"
            height="92"
            rx="10"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.16"
          />
          {Array.from({ length: 12 }).map((_, col) =>
            Array.from({ length: 4 }).map((__, row) => {
              const x = 22 + col * 25;
              const y = 18 + row * 20;
              const showDense = isAfter || (col + row) % 3 === 0;
              return (
                <g key={`${col}-${row}`}>
                  <circle
                    cx={x}
                    cy={y}
                    r={isAfter ? 3 : 2}
                    fill={
                      showDense
                        ? isAfter
                          ? '#2dd4bf'
                          : '#475569'
                        : 'currentColor'
                    }
                    fillOpacity={showDense ? (isAfter ? 0.92 : 0.55) : 0.12}
                  />
                  {showDense && (
                    <line
                      x1={x}
                      y1={y}
                      x2={x + (isAfter ? 8 : 4)}
                      y2={y - (isAfter ? 10 : 5)}
                      stroke={isAfter ? '#99f6e4' : '#64748b'}
                      strokeWidth={isAfter ? 1.8 : 1.1}
                      strokeOpacity={isAfter ? 0.8 : 0.45}
                      strokeLinecap="round"
                    />
                  )}
                </g>
              );
            })
          )}
        </svg>

        <div
          className={`flex text-[11px] font-mono tabular-nums ${
            isAfter
              ? 'justify-end text-teal-200/90'
              : 'justify-start text-slate-600 dark:text-slate-400'
          }`}
        >
          <span>{isAfter ? '2,400 Grafts · 96%' : 'Grade IV Map'}</span>
        </div>
      </div>
    );
  }

  if (item.visualType === 'acne-scar') {
    return (
      <div className="relative h-full w-full overflow-hidden">
        <img
          src={CLINIC_ASSETS.diagnosticsConsult}
          alt={item.title[lang]}
          referrerPolicy="no-referrer"
          className={`h-full w-full object-cover ${
            isAfter
              ? 'brightness-100 contrast-105 saturate-105'
              : 'brightness-95 contrast-125 grayscale-[0.6]'
          }`}
        />
        <div
          className={`absolute inset-0 ${
            isAfter
              ? 'bg-gradient-to-t from-teal-950/80 via-transparent to-transparent'
              : 'bg-gradient-to-t from-slate-950/80 via-slate-900/15 to-transparent'
          }`}
        />
        <div
          className={`absolute bottom-3.5 text-white ${
            isAfter ? 'right-4 text-right' : 'left-4 text-left'
          }`}
        >
          <p className="font-mono text-xs font-semibold tabular-nums">
            {isAfter ? 'Grade 1 · 78% Smooth' : 'Grade 3 Texture'}
          </p>
        </div>
      </div>
    );
  }

  // joint-mobility
  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between px-4 pb-4 pt-11 ${
        isAfter
          ? 'bg-gradient-to-br from-teal-950 via-[#0e2629] to-slate-900 text-white'
          : 'bg-gradient-to-br from-slate-200 via-slate-100 to-orange-50/70 text-slate-800 dark:from-slate-800 dark:via-slate-900 dark:to-orange-950/25 dark:text-slate-100'
      }`}
    >
      <div
        className={`flex flex-col ${
          isAfter ? 'items-end text-right' : 'items-start text-left'
        }`}
      >
        <p
          className={`text-[11px] font-semibold ${
            isAfter ? 'text-teal-300' : 'text-orange-700 dark:text-orange-400'
          }`}
        >
          {isAfter
            ? lang === 'hi'
              ? 'दर्द स्तर'
              : 'Pain Score'
            : lang === 'hi'
              ? 'तीव्र दर्द स्तर'
              : 'Initial Pain'}
        </p>
        <p className="mt-0.5 font-mono text-2xl font-bold leading-none tabular-nums">
          {isAfter ? '2 / 10' : '8 / 10'}
        </p>
      </div>

      {/* Shoulder Range of Motion Arc */}
      <svg viewBox="0 0 320 96" className="my-auto h-24 w-full" aria-hidden="true">
        <path
          d="M 85 84 A 75 75 0 0 1 235 84"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.14"
          strokeWidth="12"
          strokeLinecap="round"
        />
        {isAfter ? (
          <path
            d="M 85 84 A 75 75 0 0 1 226 52"
            fill="none"
            stroke="#2dd4bf"
            strokeWidth="12"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M 85 84 A 75 75 0 0 1 130 20"
            fill="none"
            stroke="#ea580c"
            strokeWidth="12"
            strokeLinecap="round"
          />
        )}
      </svg>

      <div
        className={`flex text-[11px] font-mono tabular-nums ${
          isAfter
            ? 'justify-end text-teal-200/90'
            : 'justify-start text-slate-600 dark:text-slate-400'
        }`}
      >
        <span>{isAfter ? 'ROM 165° · 91% Mobile' : 'ROM 78° · 43% Mobile'}</span>
      </div>
    </div>
  );
}
