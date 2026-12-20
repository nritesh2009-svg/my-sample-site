import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import {
  clampSliderPercent,
  type ClinicalCase,
  type Language,
} from '../utils/clinicLogic';
import { BeforeAfterVisual } from './BeforeAfterVisual';

interface ComparisonSliderProps {
  item: ClinicalCase;
  lang: Language;
}

export function ComparisonSlider({ item, lang }: ComparisonSliderProps) {
  const [splitPercent, setSplitPercent] = useState(50);

  return (
    <div
      className="relative h-64 w-full select-none overflow-hidden rounded-t-xl bg-slate-100 dark:bg-slate-900"
      data-testid={`comparison-${item.id}`}
    >
      {/* Full-width AFTER layer underneath */}
      <div className="absolute inset-0">
        <BeforeAfterVisual item={item} variant="after" lang={lang} />
      </div>

      {/* Clipped BEFORE layer on top */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
      >
        <BeforeAfterVisual item={item} variant="before" lang={lang} />
      </div>

      {/* Quiet Corner Labels */}
      <span className="pointer-events-none absolute left-3 top-3 rounded bg-slate-950/75 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
        {item.baselineLabel[lang]}
      </span>
      <span className="pointer-events-none absolute right-3 top-3 rounded bg-teal-900/85 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
        {item.postLabel[lang]}
      </span>

      {/* Divider Line & Visual Handle */}
      <div
        className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-white shadow-[0_0_8px_rgba(15,23,42,0.45)]"
        style={{ left: `${splitPercent}%` }}
        aria-hidden="true"
      >
        <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-teal-700 text-white shadow-md dark:bg-teal-500 dark:text-slate-950">
          <MoveHorizontal className="h-4 w-4" />
        </div>
      </div>

      {/* Accessible Native Range Input Overlay for drag, touch, click, and keyboard control */}
      <input
        type="range"
        min={5}
        max={95}
        step={1}
        value={splitPercent}
        onChange={(e) => setSplitPercent(clampSliderPercent(Number(e.target.value)))}
        aria-label={
          lang === 'hi'
            ? `${item.title.hi} पहले और बाद की तुलना स्लाइडर`
            : `Compare before and after for ${item.title.en}`
        }
        className="comparison-range absolute inset-0 z-20 h-full w-full opacity-0 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-500"
      />
    </div>
  );
}
