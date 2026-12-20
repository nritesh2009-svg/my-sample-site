import { useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { formatWhatsAppUrl, type Language } from '../utils/clinicLogic';

interface WhatsAppWidgetProps {
  lang: Language;
}

export function WhatsAppWidget({ lang }: WhatsAppWidgetProps) {
  const [open, setOpen] = useState(false);

  const quickPrompts =
    lang === 'hi'
      ? [
          'डॉ. एस. के. मौर्य से ओपीडी समय पूछें',
          '24 घंटे डेंगू / आपातकालीन सहायता',
          'मधुमेह व शुगर फॉलो-अप स्लॉट',
          'क्लिनिक लोकेशन मैप भेजें',
        ]
      : [
          'Check Dr. S. K. Maurya OPD timing',
          '24×7 Dengue / Emergency assistance',
          'Book Diabetes & Sugar Follow-up',
          'Share Basharatpur Clinic Location',
        ];

  return (
    <div className="fixed bottom-5 right-5 z-40 hidden md:block">
      {open && (
        <div
          role="dialog"
          aria-label={lang === 'hi' ? 'व्हाट्सएप त्वरित चैट' : 'WhatsApp Quick Chat'}
          className="mb-3 w-80 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-[#131C24]"
        >
          <div className="flex items-center justify-between bg-teal-800 px-4 py-3 text-white dark:bg-teal-900">
            <div>
              <p className="font-display text-sm font-bold">
                {CLINIC_INFO.name}
              </p>
              <p className="text-[11px] text-teal-100">
                {CLINIC_INFO.hoursShort[lang]} · {CLINIC_INFO.phoneDisplay}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={lang === 'hi' ? 'चैट बंद करें' : 'Close WhatsApp widget'}
              className="rounded p-1 text-teal-100 hover:bg-white/10 cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-2 p-4">
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {lang === 'hi'
                ? 'सीधे क्लिनिक रिसेप्शन से व्हाट्सएप पर जुड़ने के लिए विषय चुनें:'
                : 'Select a quick topic to start a direct WhatsApp message with our front desk:'}
            </p>
            {quickPrompts.map((prompt) => (
              <a
                key={prompt}
                href={formatWhatsAppUrl(CLINIC_INFO.phoneRaw, prompt)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-lift flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-teal-600 hover:bg-teal-50/70 dark:border-slate-700 dark:bg-[#0B1218] dark:text-slate-100 dark:hover:border-teal-500"
              >
                <span>{prompt}</span>
                <Send className="h-3.5 w-3.5 shrink-0 text-teal-700 dark:text-teal-400" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={
          open
            ? lang === 'hi'
              ? 'व्हाट्सएप सहायता बंद करें'
              : 'Close WhatsApp quick chat'
            : lang === 'hi'
              ? 'व्हाट्सएप सहायता खोलें'
              : 'Open WhatsApp quick chat'
        }
        className="wa-pulse-btn inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-emerald-700 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span>{lang === 'hi' ? 'व्हाट्सएप' : 'WhatsApp'}</span>
      </button>
    </div>
  );
}
