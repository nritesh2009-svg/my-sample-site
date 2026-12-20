import { useState } from 'react';
import {
  Globe,
  Menu,
  MessageCircle,
  Moon,
  Phone,
  Sun,
  X,
} from 'lucide-react';
import {
  BRANCHES,
  CLINIC_INFO,
} from '../data/clinicData';
import {
  formatWhatsAppUrl,
  type Language,
} from '../utils/clinicLogic';

interface HeaderProps {
  lang: Language;
  onToggleLang: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  selectedBranchId: string;
  onSelectBranch: (id: string) => void;
  onOpenBooking: (preset?: { department?: string; doctor?: string }) => void;
}

export function Header({
  lang,
  onToggleLang,
  isDark,
  onToggleTheme,
  selectedBranchId,
  onSelectBranch,
  onOpenBooking,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '#home', label: lang === 'hi' ? 'होम' : 'Home' },
    { href: '#results', label: lang === 'hi' ? 'परिणाम गैलरी' : 'Results' },
    { href: '#specialties', label: lang === 'hi' ? 'विशेषताएँ' : 'Specialties' },
    { href: '#doctors', label: lang === 'hi' ? 'चिकित्सक' : 'Doctors' },
    { href: '#reviews', label: lang === 'hi' ? 'समीक्षाएँ' : 'Reviews' },
    { href: '#locations', label: lang === 'hi' ? 'स्थान' : 'Locations' },
  ];

  const whatsappUrl = formatWhatsAppUrl(
    CLINIC_INFO.phoneRaw,
    lang === 'hi'
      ? 'नमस्ते, मैं एकांशी पॉलीक्लिनिक में डॉ. एस. के. मौर्य से परामर्श बुक करना चाहता/चाहती हूँ।'
      : 'Hello, I would like to book a consultation at Ekanshi Polyclinic with Dr. S. K. Maurya.'
  );

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/90 bg-white/95 backdrop-blur-md transition-colors dark:border-slate-800 dark:bg-[#0B1218]/95">
      {/* Slim Utility Bar (desktop/tablet only so mobile sticky height stays well under 15%) */}
      <div className="hidden border-b border-slate-100 bg-slate-50/90 md:block dark:border-slate-800/80 dark:bg-[#0E1720]">
        <div className="mx-auto flex h-9 max-w-[1200px] items-center justify-between gap-4 px-6 text-xs text-slate-600 dark:text-slate-300">
          <div className="flex items-center gap-4">
            <a
              href={`tel:+${CLINIC_INFO.phoneRaw}`}
              className="inline-flex items-center gap-1.5 font-medium text-teal-800 hover:text-teal-600 whitespace-nowrap shrink-0 dark:text-teal-300 dark:hover:text-teal-200"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="font-mono tabular-nums">
                {CLINIC_INFO.phoneDisplay}
              </span>
              <span className="text-slate-400 dark:text-slate-500">·</span>
              <span>{lang === 'hi' ? '24 घंटे आपातकालीन' : '24×7 Emergency'}</span>
            </a>

            <div className="h-3.5 w-px bg-slate-200 dark:bg-slate-700" />

            <label className="sr-only" htmlFor="branch-select-top">
              {lang === 'hi' ? 'शाखा चुनें' : 'Select Clinic Branch'}
            </label>
            <select
              id="branch-select-top"
              value={selectedBranchId}
              onChange={(e) => onSelectBranch(e.target.value)}
              className="bg-transparent text-xs font-medium text-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded cursor-pointer dark:text-slate-200 dark:bg-[#0E1720]"
            >
              {BRANCHES.map((branch) => (
                <option key={branch.id} value={branch.id}>
                  {branch.name[lang]}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-slate-600 hover:text-teal-700 whitespace-nowrap shrink-0 dark:text-slate-300 dark:hover:text-teal-300"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <div className="h-3.5 w-px bg-slate-200 dark:bg-slate-700" />

            <button
              type="button"
              onClick={onToggleLang}
              aria-label={
                lang === 'en' ? 'Switch language to Hindi' : 'Switch language to English'
              }
              className="btn-lift inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-teal-700 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded px-1 py-0.5 dark:text-slate-200 dark:hover:text-teal-300"
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'en' ? 'हिन्दी' : 'English'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                isDark ? 'Switch to light mode' : 'Switch to dark mode'
              }
              className="btn-lift inline-flex items-center gap-1 font-medium text-slate-700 hover:text-teal-700 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded px-1.5 py-0.5 dark:text-slate-200 dark:hover:text-teal-300"
            >
              {isDark ? (
                <>
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'hi' ? 'लाइट' : 'Light'}</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'hi' ? 'डार्क' : 'Dark'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main 3-Zone Navigation Row */}
      <div className="mx-auto flex h-13 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 md:h-16 md:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#home"
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded sm:text-xl dark:text-white"
        >
          {CLINIC_INFO.name}
        </a>

        {/* Zone 2: Clean single-line nav links */}
        <nav
          aria-label={lang === 'hi' ? 'मुख्य नेविगेशन' : 'Primary Navigation'}
          className="hidden md:flex items-center gap-5 lg:gap-6 text-sm font-medium text-slate-600 dark:text-slate-300"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 border-b border-transparent py-1 transition-colors hover:border-teal-600 hover:text-slate-900 dark:hover:border-teal-400 dark:hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA (desktop) + compact menu trigger (mobile) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="btn-lift hidden md:inline-flex items-center justify-center rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400 dark:focus-visible:ring-offset-[#0B1218]"
          >
            {lang === 'hi' ? 'अपॉइंटमेंट बुक करें' : 'Book Appointment'}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              isDark ? 'Switch to light mode' : 'Switch to dark mode'
            }
            className="btn-lift inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 md:hidden cursor-pointer dark:border-slate-700 dark:text-slate-200"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen
                ? lang === 'hi'
                  ? 'मेनू बंद करें'
                  : 'Close navigation menu'
                : lang === 'hi'
                  ? 'मेनू खोलें'
                  : 'Open navigation menu'
            }
            className="btn-lift inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 md:hidden cursor-pointer dark:border-slate-700 dark:text-slate-200"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden dark:border-slate-800 dark:bg-[#0E1720]">
          <nav
            aria-label={lang === 'hi' ? 'मोबाइल नेविगेशन' : 'Mobile Navigation'}
            className="flex flex-col divide-y divide-slate-100 dark:divide-slate-800"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-medium text-slate-800 dark:text-slate-100"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  onToggleLang();
                  setMobileOpen(false);
                }}
                className="btn-lift inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
                <span>{lang === 'en' ? 'हिन्दी में देखें' : 'View in English'}</span>
              </button>

              <a
                href={`tel:+${CLINIC_INFO.phoneRaw}`}
                className="btn-lift inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5 font-mono text-sm font-medium text-teal-700 tabular-nums dark:border-slate-700 dark:text-teal-300"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{CLINIC_INFO.phoneDisplay}</span>
              </a>
            </div>

            <div className="flex flex-col gap-1">
              <label
                htmlFor="branch-select-mobile"
                className="text-xs font-medium text-slate-500 dark:text-slate-400"
              >
                {lang === 'hi' ? 'शाखा चुनें' : 'Select Branch'}
              </label>
              <select
                id="branch-select-mobile"
                value={selectedBranchId}
                onChange={(e) => onSelectBranch(e.target.value)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 dark:border-slate-700 dark:bg-[#0B1218] dark:text-slate-100"
              >
                {BRANCHES.map((branch) => (
                  <option key={branch.id} value={branch.id}>
                    {branch.name[lang]}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
