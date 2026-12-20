import { useState } from 'react';
import { ArrowDown, ArrowRight, Clock, MapPin, Phone, Star } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import type { Language } from '../utils/clinicLogic';

interface HomeSectionProps {
  lang: Language;
  onOpenBooking: () => void;
}

const HOME_BANNER_IMAGE =
  '/assets/aistudio/20260911_OHR.Flight93_EN-US5966783443_UHD_bing_df5dafa9.jpg';

export function HomeSection({ lang, onOpenBooking }: HomeSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="home"
      aria-label={lang === 'hi' ? 'होम' : 'Home'}
      className="relative scroll-mt-16 overflow-hidden border-b border-slate-200 bg-slate-900 md:scroll-mt-28 dark:border-slate-800"
    >
      {/* Full-Bleed Architectural Background */}
      {!imgFailed ? (
        <img
          src={HOME_BANNER_IMAGE}
          alt={
            lang === 'hi'
              ? 'खुले आकाश और शांत परिवेश की ओर जाता हुआ आधुनिक वास्तुशिल्प मार्ग'
              : 'Modern concrete architectural walkway opening toward bright sky and green meadow'
          }
          onError={() => setImgFailed(true)}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-slate-900 via-teal-950 to-slate-800"
        />
      )}

      {/* Subtle Contrast Scrim preserving sky & architectural detail */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-slate-950/88 via-slate-950/65 to-slate-950/38 sm:from-slate-950/80 sm:via-slate-950/48 sm:to-slate-950/15"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-slate-950/25"
      />

      {/* Foreground Content */}
      <div className="relative mx-auto flex min-h-[420px] max-w-[1200px] flex-col justify-between px-4 py-12 sm:min-h-[480px] sm:px-6 sm:py-16 lg:min-h-[540px] lg:py-20">
        <div className="my-auto max-w-2xl">
          <p className="hero-enter hero-delay-1 text-sm font-semibold tracking-wide text-teal-200">
            {CLINIC_INFO.name} ·{' '}
            {lang === 'hi' ? 'बशारतपुर, गोरखपुर' : 'Basharatpur, Gorakhpur'}
          </p>

          <h1 className="hero-enter hero-delay-2 mt-3 font-display text-[clamp(2.2rem,4.6vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
            {lang === 'hi'
              ? 'विश्वसनीय एवं 24 घंटे चिकित्सा देखभाल का स्पष्ट मार्ग'
              : 'A Clear Path to Trusted, 24×7 Medical Care'}
          </h1>

          <p className="hero-enter hero-delay-3 mt-4 max-w-[54ch] text-base leading-relaxed text-slate-100/95 sm:text-lg">
            {lang === 'hi' ? (
              <>
                <span className="whitespace-nowrap">
                  {CLINIC_INFO.leadDoctor}
                </span>
                , {CLINIC_INFO.leadCredentials} के नेतृत्व में मेडिकल कॉलेज रोड
                पर 24×7 आंतरिक चिकित्सा, आपातकालीन स्थिरीकरण और विशेषज्ञ परामर्श।
              </>
            ) : (
              <>
                24×7 internal medicine, emergency stabilization, and specialist
                clinics led by{' '}
                <span className="whitespace-nowrap">
                  {CLINIC_INFO.leadDoctor}
                </span>
                , {CLINIC_INFO.leadCredentials} on Medical College Road.
              </>
            )}
          </p>

          <div className="hero-enter hero-delay-4 mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onOpenBooking}
              className="btn-lift inline-flex items-center justify-center gap-2 rounded-lg bg-teal-500 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-teal-400 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              <span>
                {lang === 'hi' ? 'अपॉइंटमेंट बुक करें' : 'Book Appointment'}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href={`tel:+${CLINIC_INFO.phoneRaw}`}
              className="btn-lift inline-flex items-center justify-center gap-2 rounded-lg border border-white/35 bg-slate-950/35 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/15 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              <Phone className="h-4 w-4 text-teal-300" aria-hidden="true" />
              <span className="font-mono tabular-nums">
                {CLINIC_INFO.phoneDisplay}
              </span>
            </a>
          </div>
        </div>

        {/* Quiet Bottom Anchor Strip */}
        <div className="hero-enter hero-delay-5 mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-5 text-xs text-slate-100 sm:text-sm">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Clock className="h-4 w-4 text-teal-300" aria-hidden="true" />
              {CLINIC_INFO.hoursShort[lang]}
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium tabular-nums">
              <Star
                className="h-4 w-4 fill-amber-400 text-amber-400"
                aria-hidden="true"
              />
              {CLINIC_INFO.rating} / 5 ({CLINIC_INFO.reviewCount}{' '}
              {lang === 'hi' ? 'समीक्षाएँ' : 'reviews'})
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-200">
              <MapPin className="h-4 w-4 text-teal-300" aria-hidden="true" />
              {lang === 'hi'
                ? 'मेडिकल कॉलेज रोड, बशारतपुर'
                : 'Medical College Road, Basharatpur'}
            </span>
          </div>

          <a
            href="#top"
            className="btn-lift inline-flex items-center gap-1.5 rounded font-semibold text-teal-200 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
          >
            <span>
              {lang === 'hi' ? 'क्लिनिक अवलोकन देखें' : 'Explore Clinic Overview'}
            </span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
