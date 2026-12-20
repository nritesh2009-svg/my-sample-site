export type Language = 'en' | 'hi';

export type CaseCategory =
  | 'all'
  | 'medicine'
  | 'dermatology'
  | 'hair'
  | 'rheumatology';

export type ReviewTopic = 'all' | 'dengue' | 'diabetes' | 'heart' | 'pain';

export interface BilingualText {
  en: string;
  hi: string;
}

export interface ClinicalCase {
  id: string;
  category: Exclude<CaseCategory, 'all'>;
  visualType:
    | 'hba1c'
    | 'dengue'
    | 'vitiligo'
    | 'hair-fue'
    | 'acne-scar'
    | 'joint-mobility';
  title: BilingualText;
  procedure: BilingualText;
  timeline: BilingualText;
  outcomeMetric: BilingualText;
  baselineLabel: BilingualText;
  postLabel: BilingualText;
  baselineValue: string;
  postValue: string;
  summary: BilingualText;
  keywords: string[];
  departmentId: string;
}

export interface PatientReview {
  id: string;
  author: string;
  rating: number;
  dateLabel: BilingualText;
  topic: Exclude<ReviewTopic, 'all'>;
  text: string;
  translationEn?: string;
  meta: BilingualText;
}

export interface BookingFormData {
  patientName: string;
  phone: string;
  department: string;
  doctor: string;
  branch: string;
  date: string;
  timeSlot: string;
  notes: string;
}

export interface BookingValidationErrors {
  patientName?: string;
  phone?: string;
  department?: string;
  branch?: string;
  date?: string;
  timeSlot?: string;
}

export interface SavedBooking extends BookingFormData {
  refId: string;
  createdAt: string;
}

export function clampSliderPercent(value: number): number {
  if (!Number.isFinite(value)) return 50;
  return Math.max(5, Math.min(95, Math.round(value)));
}

export function filterClinicalCases(
  cases: ClinicalCase[],
  category: CaseCategory,
  searchQuery: string
): ClinicalCase[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return cases.filter((item) => {
    const categoryMatches = category === 'all' || item.category === category;
    if (!categoryMatches) return false;

    if (!normalizedQuery) return true;

    const haystack = [
      item.title.en,
      item.title.hi,
      item.procedure.en,
      item.procedure.hi,
      item.timeline.en,
      item.summary.en,
      item.summary.hi,
      item.category,
      ...item.keywords,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function filterReviews(
  reviews: PatientReview[],
  topic: ReviewTopic
): PatientReview[] {
  if (topic === 'all') return reviews;
  return reviews.filter((review) => review.topic === topic);
}

export function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function validateBookingForm(
  form: BookingFormData,
  lang: Language = 'en'
): BookingValidationErrors {
  const errors: BookingValidationErrors = {};
  const isHi = lang === 'hi';

  if (form.patientName.trim().length < 2) {
    errors.patientName = isHi
      ? 'कृपया रोगी का पूरा नाम दर्ज करें।'
      : 'Please enter the patient name (at least 2 characters).';
  }

  const normalizedPhone = normalizeIndianPhone(form.phone);
  if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
    errors.phone = isHi
      ? 'कृपया वैध 10-अंकीय भारतीय मोबाइल नंबर दर्ज करें।'
      : 'Please enter a valid 10-digit Indian mobile number.';
  }

  if (!form.department.trim()) {
    errors.department = isHi
      ? 'कृपया विभाग चुनें।'
      : 'Please select a department.';
  }

  if (!form.branch.trim()) {
    errors.branch = isHi ? 'कृपया शाखा चुनें।' : 'Please select a branch.';
  }

  if (!form.date.trim()) {
    errors.date = isHi
      ? 'कृपया परामर्श की तिथि चुनें।'
      : 'Please choose a preferred date.';
  }

  if (!form.timeSlot.trim()) {
    errors.timeSlot = isHi
      ? 'कृपया समय स्लॉट चुनें।'
      : 'Please pick an available time slot.';
  }

  return errors;
}

export function generateBookingRef(dateStr: string, sequence: number): string {
  const compactDate = dateStr.replace(/\D/g, '').slice(-6) || '000000';
  const paddedSeq = String(Math.abs(Math.floor(sequence)) % 10000).padStart(
    4,
    '0'
  );
  return `EKP-${compactDate}-${paddedSeq}`;
}

export function formatWhatsAppUrl(phoneDigits: string, message: string): string {
  const normalized = normalizeIndianPhone(phoneDigits);
  const fullNumber =
    normalized.length === 10 ? `91${normalized}` : phoneDigits.replace(/\D/g, '');
  return `https://wa.me/${fullNumber}?text=${encodeURIComponent(message)}`;
}
