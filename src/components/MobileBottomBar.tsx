import { Calendar, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { formatWhatsAppUrl, type Language } from '../utils/clinicLogic';

interface MobileBottomBarProps {
  lang: Language;
  onOpenBooking: () => void;
}

export function MobileBottomBar({ lang, onOpenBooking }: MobileBottomBarProps) {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 grid h-14 grid-cols-3 border-t border-slate-200 bg-white/95 backdrop-blur-md md:hidden dark:border-slate-800 dark:bg-[#0B1218]/95"
      role="region"
      aria-label={lang === 'hi' ? 'त्वरित मोबाइल क्रियाएँ' : 'Quick Mobile Actions'}
    >
      <a
        href={`tel:+${CLINIC_INFO.phoneRaw}`}
        className="flex items-center justify-center gap-1.5 border-r border-slate-200 text-xs font-semibold text-slate-800 transition-transform duration-200 active:scale-[0.97] dark:border-slate-800 dark:text-slate-100"
      >
        <Phone className="h-4 w-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
        <span>{lang === 'hi' ? 'कॉल करें' : 'Call Now'}</span>
      </a>

      <a
        href={formatWhatsAppUrl(
          CLINIC_INFO.phoneRaw,
          lang === 'hi'
            ? 'नमस्ते, मुझे एकांशी पॉलीक्लिनिक से अपॉइंटमेंट की जानकारी चाहिए।'
            : 'Hello, I need appointment details for Ekanshi Polyclinic.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-1.5 border-r border-slate-200 text-xs font-semibold text-slate-800 transition-transform duration-200 active:scale-[0.97] dark:border-slate-800 dark:text-slate-100"
      >
        <MessageCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>

      <button
        type="button"
        onClick={onOpenBooking}
        className="flex items-center justify-center gap-1.5 bg-teal-700 text-xs font-semibold text-white transition-transform duration-200 active:scale-[0.97] cursor-pointer dark:bg-teal-500 dark:text-slate-950"
      >
        <Calendar className="h-4 w-4" aria-hidden="true" />
        <span>{lang === 'hi' ? 'स्लॉट बुक करें' : 'Book Slot'}</span>
      </button>
    </div>
  );
}
