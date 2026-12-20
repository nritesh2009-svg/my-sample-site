import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampSliderPercent,
  filterClinicalCases,
  filterReviews,
  formatWhatsAppUrl,
  generateBookingRef,
  normalizeIndianPhone,
  validateBookingForm,
  type ClinicalCase,
  type PatientReview,
} from './clinicLogic';

const sampleCases: ClinicalCase[] = [
  {
    id: 'c1',
    category: 'medicine',
    visualType: 'hba1c',
    title: { en: 'Type-2 Diabetes Control', hi: 'मधुमेह नियंत्रण' },
    procedure: { en: 'Structured Glycemic Protocol', hi: 'शुगर नियंत्रण प्रोटोकॉल' },
    timeline: { en: '12 Weeks', hi: '12 सप्ताह' },
    outcomeMetric: { en: 'HbA1c 9.4% → 6.5%', hi: 'HbA1c 9.4% → 6.5%' },
    baselineLabel: { en: 'Baseline', hi: 'प्रारंभिक' },
    postLabel: { en: '12 Weeks', hi: '12 सप्ताह' },
    baselineValue: '9.4%',
    postValue: '6.5%',
    summary: {
      en: 'Evidence-based sugar control and medication titration.',
      hi: 'वैज्ञानिक शुगर नियंत्रण।',
    },
    keywords: ['diabetes', 'sugar', 'hba1c'],
    departmentId: 'internal-medicine',
  },
  {
    id: 'c2',
    category: 'dermatology',
    visualType: 'vitiligo',
    title: { en: 'Vitiligo Repigmentation', hi: 'विटिलिगो उपचार' },
    procedure: { en: 'Micro-Punch Grafting', hi: 'माइक्रो-पंच ग्राफ्टिंग' },
    timeline: { en: '4 Months Post-Op', hi: '4 माह बाद' },
    outcomeMetric: { en: '92% Repigmentation', hi: '92% सुधार' },
    baselineLabel: { en: 'Before', hi: 'पहले' },
    postLabel: { en: '4 Months', hi: '4 माह' },
    baselineValue: 'Patch Area',
    postValue: '92% Blend',
    summary: {
      en: 'Targeted skin grafting with phototherapy.',
      hi: 'त्वचा ग्राफ्टिंग उपचार।',
    },
    keywords: ['vitiligo', 'white patch', 'skin'],
    departmentId: 'dermatology',
  },
  {
    id: 'c3',
    category: 'hair',
    visualType: 'hair-fue',
    title: { en: 'Hairline Restoration', hi: 'हेयरलाइन पुनर्स्थापना' },
    procedure: { en: 'Micro-FUE Transplant', hi: 'माइक्रो-FUE प्रत्यारोपण' },
    timeline: { en: '8 Months Post-Op', hi: '8 माह बाद' },
    outcomeMetric: { en: '96% Graft Survival', hi: '96% सफलता' },
    baselineLabel: { en: 'Day 0', hi: 'दिन 0' },
    postLabel: { en: '8 Months', hi: '8 माह' },
    baselineValue: 'Grade IV',
    postValue: '2,400 Grafts',
    summary: {
      en: 'Natural hairline density using micro-FUE technique.',
      hi: 'प्राकृतिक हेयरलाइन घनत्व।',
    },
    keywords: ['hair', 'fue', 'baldness', 'transplant'],
    departmentId: 'hair',
  },
];

const sampleReviews: PatientReview[] = [
  {
    id: 'r1',
    author: 'Asha Singh',
    rating: 5,
    dateLabel: { en: '6 months ago', hi: '6 माह पूर्व' },
    topic: 'pain',
    text: 'Shoulder and back pain relief under Dr. S. K. Maurya.',
    meta: { en: '1 review · Verified', hi: 'सत्यापित समीक्षा' },
  },
  {
    id: 'r2',
    author: 'Ramesh Verma',
    rating: 5,
    dateLabel: { en: '2 weeks ago', hi: '2 सप्ताह पूर्व' },
    topic: 'dengue',
    text: 'Prompt dengue platelet monitoring.',
    meta: { en: 'Verified', hi: 'सत्यापित' },
  },
];

test('clampSliderPercent keeps values inside safe drag bounds', () => {
  assert.equal(clampSliderPercent(-10), 5);
  assert.equal(clampSliderPercent(120), 95);
  assert.equal(clampSliderPercent(48.6), 49);
  assert.equal(clampSliderPercent(Number.NaN), 50);
});

test('filterClinicalCases filters by category and keyword across languages', () => {
  assert.equal(filterClinicalCases(sampleCases, 'all', '').length, 3);
  assert.equal(filterClinicalCases(sampleCases, 'dermatology', '').length, 1);
  assert.equal(filterClinicalCases(sampleCases, 'all', 'sugar')[0]?.id, 'c1');
  assert.equal(filterClinicalCases(sampleCases, 'all', 'मधुमेह')[0]?.id, 'c1');
  assert.equal(filterClinicalCases(sampleCases, 'hair', 'vitiligo').length, 0);
});

test('filterReviews returns matching topic reviews', () => {
  assert.equal(filterReviews(sampleReviews, 'all').length, 2);
  assert.equal(filterReviews(sampleReviews, 'dengue')[0]?.author, 'Ramesh Verma');
  assert.equal(filterReviews(sampleReviews, 'heart').length, 0);
});

test('normalizeIndianPhone handles +91 and leading zero prefixes', () => {
  assert.equal(normalizeIndianPhone('085460 01986'), '8546001986');
  assert.equal(normalizeIndianPhone('+91 85460-01986'), '8546001986');
  assert.equal(normalizeIndianPhone('9876543210'), '9876543210');
});

test('validateBookingForm catches missing/invalid fields and accepts valid bookings', () => {
  const emptyErrors = validateBookingForm({
    patientName: '',
    phone: '12345',
    department: '',
    doctor: '',
    branch: '',
    date: '',
    timeSlot: '',
    notes: '',
  });
  assert.ok(emptyErrors.patientName);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.department);
  assert.ok(emptyErrors.branch);
  assert.ok(emptyErrors.date);
  assert.ok(emptyErrors.timeSlot);

  const validErrors = validateBookingForm({
    patientName: 'Anil Kumar',
    phone: '085460 01986',
    department: 'internal-medicine',
    doctor: 'Dr. S. K. Maurya',
    branch: 'basharatpur-main',
    date: '2026-12-20',
    timeSlot: '10:30 AM',
    notes: '',
  });
  assert.deepEqual(validErrors, {});
});

test('generateBookingRef formats deterministic clinic reference IDs', () => {
  assert.equal(generateBookingRef('2026-12-20', 42), 'EKP-261220-0042');
});

test('formatWhatsAppUrl builds properly encoded wa.me link', () => {
  const url = formatWhatsAppUrl('085460 01986', 'Hello Dr. Maurya');
  assert.equal(url, 'https://wa.me/918546001986?text=Hello%20Dr.%20Maurya');
});
