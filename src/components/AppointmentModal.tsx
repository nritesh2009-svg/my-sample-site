import { useEffect, useState, type FormEvent } from 'react';
import { CalendarCheck, CheckCircle2, X } from 'lucide-react';
import {
  BRANCHES,
  CLINIC_INFO,
  DEPARTMENTS,
  DOCTORS,
  TIME_SLOTS,
} from '../data/clinicData';
import {
  formatWhatsAppUrl,
  generateBookingRef,
  validateBookingForm,
  type BookingFormData,
  type BookingValidationErrors,
  type Language,
  type SavedBooking,
} from '../utils/clinicLogic';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  initialDepartment?: string;
  initialDoctor?: string;
  initialBranch?: string;
  recentBookings: SavedBooking[];
  onSaveBooking: (booking: SavedBooking) => void;
}

function getDefaultDate(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split('T')[0];
}

export function AppointmentModal({
  isOpen,
  onClose,
  lang,
  initialDepartment,
  initialDoctor,
  initialBranch,
  recentBookings,
  onSaveBooking,
}: AppointmentModalProps) {
  const [form, setForm] = useState<BookingFormData>({
    patientName: '',
    phone: '',
    department: initialDepartment || 'internal-medicine',
    doctor: initialDoctor || 'Dr. S. K. Maurya',
    branch: initialBranch || 'basharatpur-main',
    date: getDefaultDate(),
    timeSlot: TIME_SLOTS[1],
    notes: '',
  });
  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [confirmed, setConfirmed] = useState<SavedBooking | null>(null);

  useEffect(() => {
    if (isOpen) {
      setConfirmed(null);
      setErrors({});
      setForm((prev) => ({
        ...prev,
        department: initialDepartment || prev.department || 'internal-medicine',
        doctor: initialDoctor || prev.doctor || 'Dr. S. K. Maurya',
        branch: initialBranch || prev.branch || 'basharatpur-main',
      }));
    }
  }, [isOpen, initialDepartment, initialDoctor, initialBranch]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateBookingForm(form, lang);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const booking: SavedBooking = {
      ...form,
      patientName: form.patientName.trim(),
      phone: form.phone.trim(),
      notes: form.notes.trim(),
      refId: generateBookingRef(form.date, recentBookings.length + 101),
      createdAt: new Date().toISOString(),
    };

    onSaveBooking(booking);
    setConfirmed(booking);
  };

  const selectedDeptLabel =
    DEPARTMENTS.find((d) => d.id === form.department)?.label[lang] ||
    form.department;
  const selectedBranchLabel =
    BRANCHES.find((b) => b.id === form.branch)?.name[lang] || form.branch;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-7 dark:border-slate-700 dark:bg-[#131C24]">
        <button
          type="button"
          onClick={onClose}
          aria-label={lang === 'hi' ? 'बुकिंग विंडो बंद करें' : 'Close appointment modal'}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {!confirmed ? (
          <>
            <div className="pr-8">
              <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                {CLINIC_INFO.name} · {CLINIC_INFO.hoursShort[lang]}
              </p>
              <h2
                id="booking-modal-title"
                className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
              >
                {lang === 'hi'
                  ? 'परामर्श अपॉइंटमेंट बुक करें'
                  : 'Book a Clinical Appointment'}
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    {lang === 'hi' ? 'रोगी का पूरा नाम *' : 'Patient Name *'}
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={form.patientName}
                    onChange={(e) => {
                      setForm((p) => ({ ...p, patientName: e.target.value }));
                      if (errors.patientName) {
                        setErrors((prev) => ({ ...prev, patientName: undefined }));
                      }
                    }}
                    placeholder={lang === 'hi' ? 'जैसे: रमेश कुमार' : 'e.g. Ramesh Kumar'}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20 dark:border-slate-700 dark:bg-[#0B1218] dark:text-slate-100"
                  />
                  {errors.patientName && (
                    <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                      {errors.patientName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    {lang === 'hi' ? 'मोबाइल नंबर *' : 'Mobile Number *'}
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    inputMode="numeric"
                    value={form.phone}
                    onChange={(e) => {
                      setForm((p) => ({ ...p, phone: e.target.value }));
                      if (errors.phone) {
                        setErrors((prev) => ({ ...prev, phone: undefined }));
                      }
                    }}
                    placeholder="98765 43210"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm text-slate-900 tabular-nums focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20 dark:border-slate-700 dark:bg-[#0B1218] dark:text-slate-100"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-department"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    {lang === 'hi' ? 'विभाग *' : 'Department *'}
                  </label>
                  <select
                    id="booking-department"
                    value={form.department}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, department: e.target.value }))
                    }
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20 dark:border-slate-700 dark:bg-[#0B1218] dark:text-slate-100"
                  >
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept.id} value={dept.id}>
                        {dept.label[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-doctor"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    {lang === 'hi' ? 'चिकित्सक' : 'Preferred Doctor'}
                  </label>
                  <select
                    id="booking-doctor"
                    value={form.doctor}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, doctor: e.target.value }))
                    }
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20 dark:border-slate-700 dark:bg-[#0B1218] dark:text-slate-100"
                  >
                    {DOCTORS.map((doc) => (
                      <option key={doc.id} value={doc.name}>
                        {doc.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-branch"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    {lang === 'hi' ? 'शाखा *' : 'Branch *'}
                  </label>
                  <select
                    id="booking-branch"
                    value={form.branch}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, branch: e.target.value }))
                    }
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20 dark:border-slate-700 dark:bg-[#0B1218] dark:text-slate-100"
                  >
                    {BRANCHES.map((branch) => (
                      <option key={branch.id} value={branch.id}>
                        {branch.name[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    {lang === 'hi' ? 'तिथि *' : 'Preferred Date *'}
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    value={form.date}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, date: e.target.value }))
                    }
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20 dark:border-slate-700 dark:bg-[#0B1218] dark:text-slate-100"
                  />
                  {errors.date && (
                    <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                      {errors.date}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <p className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                  {lang === 'hi' ? 'समय स्लॉट चुनें *' : 'Select Time Slot *'}
                </p>
                <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {TIME_SLOTS.map((slot) => {
                    const active = form.timeSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setForm((p) => ({ ...p, timeSlot: slot }))}
                        className={`btn-lift rounded-lg border px-2 py-2 font-mono text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                          active
                            ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-500 dark:bg-teal-500 dark:text-slate-950'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-[#0B1218] dark:text-slate-300'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-notes"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  {lang === 'hi'
                    ? 'प्रमुख लक्षण / टिप्पणी (वैकल्पिक)'
                    : 'Symptoms or Notes (Optional)'}
                </label>
                <textarea
                  id="booking-notes"
                  rows={2}
                  value={form.notes}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, notes: e.target.value }))
                  }
                  placeholder={
                    lang === 'hi'
                      ? 'जैसे: बुखार, शुगर जांच, या कंधे में दर्द'
                      : 'e.g. Fever check, sugar follow-up, shoulder pain'
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20 dark:border-slate-700 dark:bg-[#0B1218] dark:text-slate-100"
                />
              </div>

              <button
                type="submit"
                className="btn-lift inline-flex w-full items-center justify-center gap-2 rounded-lg bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <span>
                  {lang === 'hi'
                    ? 'अपॉइंटमेंट अनुरोध की पुष्टि करें'
                    : 'Confirm Appointment Request'}
                </span>
              </button>
            </form>
          </>
        ) : (
          <div className="py-2">
            <div className="flex items-center gap-3 text-teal-700 dark:text-teal-400">
              <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
              <h2
                id="booking-modal-title"
                className="font-display text-2xl font-bold text-slate-900 dark:text-white"
              >
                {lang === 'hi'
                  ? 'अपॉइंटमेंट अनुरोध दर्ज हो गया'
                  : 'Appointment Request Logged'}
              </h2>
            </div>

            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              {lang === 'hi'
                ? 'आपकी जानकारी इस डिवाइस पर सहेजी गई है। त्वरित पुष्टि के लिए नीचे व्हाट्सएप बटन से क्लिनिक रिसेप्शन को संदेश भेजें या 085460 01986 पर कॉल करें।'
                : 'Your slot preference is saved locally. For immediate front-desk confirmation, share this reference on WhatsApp or call 085460 01986.'}
            </p>

            <dl className="mt-5 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm dark:border-slate-700 dark:bg-[#0B1218]">
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500 dark:text-slate-400">
                  {lang === 'hi' ? 'संदर्भ संख्या' : 'Reference ID'}
                </dt>
                <dd className="font-mono font-semibold text-teal-700 dark:text-teal-400">
                  {confirmed.refId}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500 dark:text-slate-400">
                  {lang === 'hi' ? 'रोगी' : 'Patient'}
                </dt>
                <dd className="font-medium text-slate-900 dark:text-white">
                  {confirmed.patientName} ({confirmed.phone})
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500 dark:text-slate-400">
                  {lang === 'hi' ? 'विभाग / चिकित्सक' : 'Department / Doctor'}
                </dt>
                <dd className="text-right font-medium text-slate-900 dark:text-white">
                  {selectedDeptLabel} · {confirmed.doctor}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500 dark:text-slate-400">
                  {lang === 'hi' ? 'शाखा व समय' : 'Branch & Slot'}
                </dt>
                <dd className="text-right font-mono text-xs font-semibold text-slate-900 tabular-nums dark:text-white">
                  {selectedBranchLabel} · {confirmed.date} · {confirmed.timeSlot}
                </dd>
              </div>
            </dl>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={formatWhatsAppUrl(
                  CLINIC_INFO.phoneRaw,
                  `Appointment Request ${confirmed.refId}\nPatient: ${confirmed.patientName}\nPhone: ${confirmed.phone}\nDoctor: ${confirmed.doctor}\nSlot: ${confirmed.date} at ${confirmed.timeSlot}\nBranch: ${selectedBranchLabel}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-lift inline-flex flex-1 items-center justify-center rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                {lang === 'hi' ? 'व्हाट्सएप पर भेजें' : 'Send via WhatsApp'}
              </a>
              <button
                type="button"
                onClick={onClose}
                className="btn-lift inline-flex items-center justify-center rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                {lang === 'hi' ? 'पूर्ण' : 'Done'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
