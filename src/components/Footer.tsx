import { ShieldCheck } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import type { Language } from '../utils/clinicLogic';
import { RevealOnScroll } from './Motion';

interface FooterProps {
  lang: Language;
  onOpenBooking: () => void;
}

export function Footer({ lang, onOpenBooking }: FooterProps) {
  return (
    <footer className="bg-white pb-20 pt-12 text-slate-600 md:pb-12 dark:bg-[#0B1218] dark:text-slate-400">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* NMC Medical Ethics Compliance Notice */}
        <RevealOnScroll className="rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6 dark:border-slate-800 dark:bg-[#111A22]">
          <div className="flex items-start gap-3">
            <ShieldCheck
              className="mt-0.5 h-5 w-5 shrink-0 text-teal-700 dark:text-teal-400"
              aria-hidden="true"
            />
            <div>
              <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                {lang === 'hi'
                  ? 'NMC चिकित्सा नैतिकता एवं अनुपालन सूचना'
                  : 'NMC Medical Ethics Compliance Notice'}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {lang === 'hi'
                  ? 'एकांशी पॉलीक्लिनिक राष्ट्रीय चिकित्सा आयोग (NMC) के नैतिक मानकों और रोगी गोपनीयता दिशानिर्देशों का पालन करता है। इस वेबसाइट पर प्रदर्शित क्लिनिकल परिणाम उदाहरण एवं शैक्षिक उद्देश्य हेतु हैं; व्यक्तिगत परिणाम रोगी की आयु, चिकित्सकीय इतिहास और नियमित फॉलो-अप के अनुसार भिन्न हो सकते हैं। किसी भी आपात स्थिति में कृपया तुरंत 085460 01986 पर कॉल करें या निकटतम आपातकालीन कक्ष में जाएँ।'
                  : 'Ekanshi Polyclinic adheres strictly to National Medical Commission (NMC) ethical guidelines and patient privacy standards. Visual outcome comparisons and clinical protocol diagrams are provided solely for educational illustration with voluntary patient-informed consent where applicable; individual outcomes vary based on clinical presentation, adherence, and follow-up. For medical emergencies, call 085460 01986 immediately or visit the nearest emergency room.'}
              </p>
            </div>
          </div>
        </RevealOnScroll>

        {/* Footer Navigation Columns */}
        <div className="mt-10 grid gap-8 border-b border-slate-200 pb-10 sm:grid-cols-2 lg:grid-cols-4 dark:border-slate-800">
          <div>
            <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {CLINIC_INFO.name}
            </p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              {CLINIC_INFO.leadDoctor} · {CLINIC_INFO.leadCredentials}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Union Bank, 241 A, Medical College Road, near HN Singh Chowk,
              Basharatpur, Gorakhpur, UP 273014
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              {lang === 'hi' ? 'प्रमुख उपचार' : 'Treatments'}
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#results" className="hover:text-teal-700 dark:hover:text-teal-400">
                  {lang === 'hi' ? 'मधुमेह एवं शुगर नियंत्रण' : 'Diabetes & Sugar Control'}
                </a>
              </li>
              <li>
                <a href="#results" className="hover:text-teal-700 dark:hover:text-teal-400">
                  {lang === 'hi' ? 'डेंगू एवं तीव्र बुखार' : 'Dengue & Fever Protocol'}
                </a>
              </li>
              <li>
                <a href="#results" className="hover:text-teal-700 dark:hover:text-teal-400">
                  {lang === 'hi' ? 'त्वचा एवं विटिलिगो देखभाल' : 'Vitiligo & Skin Protocols'}
                </a>
              </li>
              <li>
                <a href="#results" className="hover:text-teal-700 dark:hover:text-teal-400">
                  {lang === 'hi' ? 'हेयर एवं जोड़ दर्द उपचार' : 'Hair & Joint Pain Care'}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              {lang === 'hi' ? 'रोगी संसाधन' : 'Patient Resources'}
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#doctors" className="hover:text-teal-700 dark:hover:text-teal-400">
                  {lang === 'hi' ? 'चिकित्सक परिचय' : 'Specialist Doctors'}
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-teal-700 dark:hover:text-teal-400">
                  {lang === 'hi' ? 'सत्यापित समीक्षाएँ (772)' : 'Verified Reviews (772)'}
                </a>
              </li>
              <li>
                <a href="#locations" className="hover:text-teal-700 dark:hover:text-teal-400">
                  {lang === 'hi' ? 'स्थान व समय' : 'Hours & Directions'}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="hover:text-teal-700 cursor-pointer dark:hover:text-teal-400"
                >
                  {lang === 'hi' ? 'अपॉइंटमेंट बुक करें' : 'Book Consultation'}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              {lang === 'hi' ? 'त्वरित संपर्क' : 'Direct Helpline'}
            </h3>
            <p className="mt-3 font-mono text-base font-semibold text-slate-900 tabular-nums dark:text-white">
              <a href={`tel:+${CLINIC_INFO.phoneRaw}`}>
                {CLINIC_INFO.phoneDisplay}
              </a>
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {CLINIC_INFO.hoursShort[lang]} · {CLINIC_INFO.plusCode}
            </p>
            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
              {lang === 'hi'
                ? 'चिकित्सा अस्वीकरण · गोपनीयता नीति · रोगी सहमति मानक'
                : 'Medical Disclaimer · Privacy Policy · Informed Consent Policy'}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 text-xs text-slate-500 sm:flex-row dark:text-slate-400">
          <p>
            © {new Date().getFullYear()} {CLINIC_INFO.name}, Gorakhpur.{' '}
            {lang === 'hi' ? 'सर्वाधिकार सुरक्षित।' : 'All rights reserved.'}
          </p>
          <p>
            {CLINIC_INFO.leadDoctor} ({CLINIC_INFO.leadCredentials})
          </p>
        </div>
      </div>
    </footer>
  );
}
