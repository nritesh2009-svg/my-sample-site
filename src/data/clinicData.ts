import type {
  BilingualText,
  CaseCategory,
  ClinicalCase,
  PatientReview,
  ReviewTopic,
} from '../utils/clinicLogic';

export const CLINIC_ASSETS = {
  heroLobby: '/src/assets/images/hero_ekanshi_clinic_1797697791474.jpg',
  skinCare: '/src/assets/images/clinical_skin_care_1797697790894.jpg',
  diagnosticsConsult:
    '/src/assets/images/clinical_diagnostics_consult_1797697791898.jpg',
} as const;

export const CLINIC_INFO = {
  name: 'Ekanshi Polyclinic',
  leadDoctor: 'Dr. S. K. Maurya',
  leadCredentials: 'MBBS, MD (Medicine)',
  phoneDisplay: '085460 01986',
  phoneRaw: '918546001986',
  rating: '4.8',
  reviewCount: 772,
  hoursShort: {
    en: 'Open 24 Hours',
    hi: '24 घंटे खुला',
  },
  plusCode: 'Q9PP+XC Gorakhpur, Uttar Pradesh',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Ekanshi+Polyclinic+Dr+S+K+Maurya+Basharatpur+Gorakhpur',
} as const;

export interface Branch {
  id: string;
  name: BilingualText;
  badge: BilingualText;
  address: BilingualText;
  landmark: BilingualText;
  phone: string;
  hours: BilingualText;
  services: BilingualText;
  mapsUrl: string;
  isPrimary: boolean;
}

export const BRANCHES: Branch[] = [
  {
    id: 'basharatpur-main',
    name: {
      en: 'Basharatpur Main Centre',
      hi: 'बशारतपुर मुख्य केंद्र',
    },
    badge: {
      en: '24-Hour Emergency & OPD',
      hi: '24 घंटे आपातकालीन एवं ओपीडी',
    },
    address: {
      en: 'Union Bank, 241 A, Medical College Road, near HN Singh Chowk, Basharatpur, Gorakhpur, Uttar Pradesh 273014',
      hi: 'यूनियन बैंक, 241 A, मेडिकल कॉलेज रोड, एच.एन. सिंह चौक के पास, बशारतपुर, गोरखपुर, उत्तर प्रदेश 273014',
    },
    landmark: {
      en: 'Plus Code: Q9PP+XC Gorakhpur',
      hi: 'प्लस कोड: Q9PP+XC गोरखपुर',
    },
    phone: '085460 01986',
    hours: {
      en: 'Open 24 hours (Mon – Sun)',
      hi: '24 घंटे खुला (सोमवार – रविवार)',
    },
    services: {
      en: 'Internal Medicine, Dengue & Fever Ward, Diabetes Care, Cardiac Stabilization, ECG & Diagnostics',
      hi: 'इंटरनल मेडिसिन, डेंगू एवं बुखार देखभाल, मधुमेह प्रबंधन, हृदय देखभाल, ईसीजी एवं जांच',
    },
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=241+A+Medical+College+Road+near+HN+Singh+Chowk+Basharatpur+Gorakhpur+273014',
    isPrimary: true,
  },
  {
    id: 'specialty-wing',
    name: {
      en: 'Specialty & Transformation Wing',
      hi: 'विशेषज्ञ एवं क्लिनिकल केयर विंग',
    },
    badge: {
      en: 'Visiting Specialist OPD',
      hi: 'विजिटिंग विशेषज्ञ ओपीडी',
    },
    address: {
      en: '241 A, First Floor Consultation Suites, Medical College Road, Basharatpur, Gorakhpur, Uttar Pradesh 273014',
      hi: '241 A, प्रथम तल परामर्श कक्ष, मेडिकल कॉलेज रोड, बशारतपुर, गोरखपुर, उत्तर प्रदेश 273014',
    },
    landmark: {
      en: 'By prior slot · Next to Union Bank',
      hi: 'पूर्व अपॉइंटमेंट द्वारा · यूनियन बैंक के बगल में',
    },
    phone: '085460 01986',
    hours: {
      en: 'Mon – Sat · 10:00 AM – 2:00 PM & 5:00 PM – 8:00 PM',
      hi: 'सोम – शनि · सुबह 10:00 – दोपहर 2:00 व शाम 5:00 – रात 8:00',
    },
    services: {
      en: 'Clinical Dermatology, Micro-FUE Hair Counseling, Rheumatology & Chronic Joint Pain Care',
      hi: 'क्लिनिकल डर्मेटोलॉजी, माइक्रो-FUE हेयर परामर्श, रूमेटोलॉजी एवं जोड़ दर्द उपचार',
    },
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Ekanshi+Polyclinic+Basharatpur+Gorakhpur',
    isPrimary: false,
  },
];

export interface DepartmentOption {
  id: string;
  label: BilingualText;
}

export const DEPARTMENTS: DepartmentOption[] = [
  {
    id: 'internal-medicine',
    label: {
      en: 'Internal Medicine, Diabetes & Cardiac Care',
      hi: 'इंटरनल मेडिसिन, मधुमेह एवं हृदय रोग',
    },
  },
  {
    id: 'dengue-acute',
    label: {
      en: 'Dengue, Fever & 24×7 Acute Care',
      hi: 'डेंगू, बुखार एवं 24×7 आपातकालीन देखभाल',
    },
  },
  {
    id: 'dermatology',
    label: {
      en: 'Dermatology & Skin Protocols',
      hi: 'त्वचा रोग एवं डर्मेटोलॉजी',
    },
  },
  {
    id: 'hair',
    label: {
      en: 'Hair Restoration & Trichology',
      hi: 'हेयर रेस्टोरेशन एवं ट्राइकोलॉजी',
    },
  },
  {
    id: 'rheumatology',
    label: {
      en: 'Rheumatology & Joint / Back Pain',
      hi: 'रूमेटोलॉजी, कंधे एवं कमर दर्द',
    },
  },
];

export interface HeroStat {
  value: string;
  label: BilingualText;
  sublabel: BilingualText;
}

export const HERO_STATS: HeroStat[] = [
  {
    value: '1,500+',
    label: {
      en: 'Chronic Care & Clinical Protocols',
      hi: 'उपचार प्रोटोकॉल एवं प्रक्रियाएँ',
    },
    sublabel: {
      en: 'Evidence-based outpatient & acute care',
      hi: 'प्रमाण-आधारित ओपीडी एवं गंभीर देखभाल',
    },
  },
  {
    value: '95%+',
    label: {
      en: 'Glycemic & Fever Recovery Rate',
      hi: 'शुगर व बुखार नियंत्रण सफलता',
    },
    sublabel: {
      en: 'Structured follow-up & diagnostics',
      hi: 'नियमित जांच एवं फॉलो-अप सहित',
    },
  },
  {
    value: '24 × 7',
    label: {
      en: 'Medical & Cardiac Access',
      hi: 'आपातकालीन चिकित्सा सेवा',
    },
    sublabel: {
      en: 'Basharatpur, Medical College Road',
      hi: 'बशारतपुर, मेडिकल कॉलेज रोड',
    },
  },
  {
    value: '4.8 / 5',
    label: {
      en: '772 Verified Google Reviews',
      hi: '772 सत्यापित गूगल समीक्षाएँ',
    },
    sublabel: {
      en: 'Trusted by families across Gorakhpur',
      hi: 'गोरखपुर के परिवारों का भरोसा',
    },
  },
];

export const CATEGORY_TABS: { id: CaseCategory; label: BilingualText }[] = [
  { id: 'all', label: { en: 'All Results', hi: 'सभी परिणाम' } },
  {
    id: 'medicine',
    label: { en: 'Medicine & Diabetes', hi: 'मेडिसिन व मधुमेह' },
  },
  {
    id: 'dermatology',
    label: { en: 'Dermatology & Skin', hi: 'त्वचा एवं स्किन' },
  },
  {
    id: 'hair',
    label: { en: 'Hair Restoration & FUE', hi: 'हेयर रेस्टोरेशन' },
  },
  {
    id: 'rheumatology',
    label: { en: 'Rheumatology & Pain', hi: 'जोड़ व ऑटोइम्यून' },
  },
];

export const CLINICAL_CASES: ClinicalCase[] = [
  {
    id: 'case-diabetes-hba1c',
    category: 'medicine',
    visualType: 'hba1c',
    title: {
      en: 'Type-2 Diabetes & Sugar Control',
      hi: 'टाइप-2 मधुमेह एवं शुगर नियंत्रण',
    },
    procedure: {
      en: 'Evidence-Based Glycemic Titration',
      hi: 'वैज्ञानिक शुगर प्रबंधन प्रोटोकॉल',
    },
    timeline: {
      en: '12 Weeks Follow-Up',
      hi: '12 सप्ताह का फॉलो-अप',
    },
    outcomeMetric: {
      en: 'HbA1c 9.4% → 6.5%',
      hi: 'HbA1c 9.4% → 6.5%',
    },
    baselineLabel: { en: 'Initial Lab', hi: 'प्रारंभिक जांच' },
    postLabel: { en: 'Week 12', hi: '12 सप्ताह बाद' },
    baselineValue: '9.4%',
    postValue: '6.5%',
    summary: {
      en: 'Structured fasting/PP monitoring, affordable generic-aligned prescriptions, and organ-protective titration led by Dr. S. K. Maurya.',
      hi: 'डॉ. एस. के. मौर्य के मार्गदर्शन में नियमित फास्टिंग/पीपी जांच, किफायती दवाइयाँ और सुरक्षित शुगर नियंत्रण।',
    },
    keywords: [
      'diabetes',
      'sugar',
      'hba1c',
      'glucose',
      'insulin',
      'blood sugar',
      'medicine',
      'madhumeh',
      'शुगर',
    ],
    departmentId: 'internal-medicine',
  },
  {
    id: 'case-dengue-recovery',
    category: 'medicine',
    visualType: 'dengue',
    title: {
      en: 'Acute Dengue & Platelet Stabilization',
      hi: 'तीव्र डेंगू एवं प्लेटलेट स्थिरता',
    },
    procedure: {
      en: '24×7 Fluid & CBC Protocol',
      hi: '24×7 फ्लूइड एवं सीबीसी प्रोटोकॉल',
    },
    timeline: {
      en: '7 Days Observation',
      hi: '7 दिन निगरानी',
    },
    outcomeMetric: {
      en: '42k → 1.85L Platelets',
      hi: '42k → 1.85L प्लेटलेट्स',
    },
    baselineLabel: { en: 'Day 2 Acute', hi: 'दिन 2 गंभीर' },
    postLabel: { en: 'Day 7 Recovery', hi: 'दिन 7 स्वस्थ' },
    baselineValue: '42,000',
    postValue: '1,85,000',
    summary: {
      en: 'Round-the-clock hydration balancing, warning-sign screening, and serial hematocrit tracking without unnecessary hospitalizations.',
      hi: 'लगातार फ्लूइड संतुलन, चेतावनी संकेतों की जांच और समय पर सीबीसी मॉनिटरिंग।',
    },
    keywords: [
      'dengue',
      'fever',
      'platelet',
      'cbc',
      'emergency',
      'heart',
      'viral',
      'डेंगू',
      'बुखार',
    ],
    departmentId: 'dengue-acute',
  },
  {
    id: 'case-vitiligo-graft',
    category: 'dermatology',
    visualType: 'vitiligo',
    title: {
      en: 'Stable Vitiligo Repigmentation',
      hi: 'विटिलिगो (सफेद दाग) पुनर्पिगमेंटेशन',
    },
    procedure: {
      en: 'Micro-Punch Grafting Protocol',
      hi: 'माइक्रो-पंच ग्राफ्टिंग प्रोटोकॉल',
    },
    timeline: {
      en: '4 Months Post-Op',
      hi: '4 माह पश्चात',
    },
    outcomeMetric: {
      en: '92% Tone Integration',
      hi: '92% त्वचा रंग सुधार',
    },
    baselineLabel: { en: 'Baseline', hi: 'प्रारंभिक' },
    postLabel: { en: '4 Months', hi: '4 माह' },
    baselineValue: 'Depigmented',
    postValue: '92% Match',
    summary: {
      en: 'Stability-confirmed melanocyte transfer paired with ethical phototherapy counseling and uniform follow-up checks.',
      hi: 'स्थिर विटिलिगो मामलों में सुरक्षित ग्राफ्टिंग एवं फोटोथेरेपी मार्गदर्शन।',
    },
    keywords: [
      'vitiligo',
      'skin',
      'white patch',
      'dermatology',
      'pigment',
      'grafting',
      'त्वचा',
    ],
    departmentId: 'dermatology',
  },
  {
    id: 'case-micro-fue',
    category: 'hair',
    visualType: 'hair-fue',
    title: {
      en: 'Grade IV Hairline Restoration',
      hi: 'ग्रेड IV हेयरलाइन पुनर्स्थापना',
    },
    procedure: {
      en: 'Micro-FUE Follicular Mapping',
      hi: 'माइक्रो-FUE फॉलिकुलर मैपिंग',
    },
    timeline: {
      en: '8 Months Post-Op',
      hi: '8 माह पश्चात',
    },
    outcomeMetric: {
      en: '96% Graft Survival',
      hi: '96% ग्राफ्ट सफलता',
    },
    baselineLabel: { en: 'Day 0 Map', hi: 'दिन 0 मैप' },
    postLabel: { en: '8 Months', hi: '8 माह' },
    baselineValue: '18 U/cm²',
    postValue: '54 U/cm²',
    summary: {
      en: 'Conservative, age-appropriate hairline angulation planned for lasting donor preservation and natural density.',
      hi: 'आयु के अनुरूप प्राकृतिक हेयरलाइन कोण और सुरक्षित डोनर संरक्षण।',
    },
    keywords: [
      'hair',
      'fue',
      'transplant',
      'baldness',
      'hair fall',
      'scalp',
      'बाल',
    ],
    departmentId: 'hair',
  },
  {
    id: 'case-acne-revision',
    category: 'dermatology',
    visualType: 'acne-scar',
    title: {
      en: 'Post-Acne Scar Revision',
      hi: 'मुहांसों के निशान का सुधार',
    },
    procedure: {
      en: 'Layered Dermal Resurfacing',
      hi: 'लेयर्ड डर्मल रीसर्फेसिंग',
    },
    timeline: {
      en: '16 Weeks (4 Sessions)',
      hi: '16 सप्ताह (4 सत्र)',
    },
    outcomeMetric: {
      en: '78% Texture Smoothing',
      hi: '78% सतह सुधार',
    },
    baselineLabel: { en: 'Session 0', hi: 'सत्र 0' },
    postLabel: { en: 'Week 16', hi: '16 सप्ताह' },
    baselineValue: 'Grade 3',
    postValue: 'Grade 1',
    summary: {
      en: 'Gentle medical-grade barrier repair combined with staged resurfacing tailored for Indian skin phototypes.',
      hi: 'भारतीय त्वचा प्रकार के अनुकूल सुरक्षित बैरियर रिपेयर एवं क्रमिक सुधार।',
    },
    keywords: [
      'acne',
      'scar',
      'pimple',
      'skin',
      'glow',
      'texture',
      'मुहांसे',
    ],
    departmentId: 'dermatology',
  },
  {
    id: 'case-joint-pain',
    category: 'rheumatology',
    visualType: 'joint-mobility',
    title: {
      en: 'Shoulder & Back Pain Remission',
      hi: 'कंधे एवं कमर दर्द में सुधार',
    },
    procedure: {
      en: 'Targeted Anti-Inflammatory Protocol',
      hi: 'लक्षित सूजन-रोधी प्रोटोकॉल',
    },
    timeline: {
      en: '8 Weeks Recovery',
      hi: '8 सप्ताह सुधार',
    },
    outcomeMetric: {
      en: 'Pain Score 8/10 → 2/10',
      hi: 'दर्द स्तर 8/10 → 2/10',
    },
    baselineLabel: { en: 'Week 0', hi: 'सप्ताह 0' },
    postLabel: { en: 'Week 8', hi: 'सप्ताह 8' },
    baselineValue: 'VAS 8/10',
    postValue: 'VAS 2/10',
    summary: {
      en: 'Diagnostic workup identifying inflammatory vs mechanical causes, enabling safe long-term relief and restored daily range of motion.',
      hi: 'सटीक जांच द्वारा दर्द के मूल कारण की पहचान और सुरक्षित दीर्घकालिक राहत।',
    },
    keywords: [
      'shoulder',
      'back pain',
      'joint',
      'arthritis',
      'rheumatology',
      'autoimmune',
      'pain',
      'कंधा',
      'कमर दर्द',
    ],
    departmentId: 'rheumatology',
  },
];

export interface DoctorProfile {
  id: string;
  name: string;
  role: BilingualText;
  credentials: string;
  departmentId: string;
  isLead?: boolean;
  highlights: BilingualText[];
  specialties: BilingualText[];
  availability: BilingualText;
}

export const DOCTORS: DoctorProfile[] = [
  {
    id: 'dr-sk-maurya',
    name: 'Dr. S. K. Maurya',
    role: {
      en: 'Founder & Chief Physician',
      hi: 'संस्थापक एवं मुख्य चिकित्सक',
    },
    credentials: 'MBBS, MD (Medicine)',
    departmentId: 'internal-medicine',
    isLead: true,
    highlights: [
      {
        en: '4.8★ Rated across 772 Gorakhpur Patient Reviews',
        hi: '772 गोरखपुर रोगी समीक्षाओं में 4.8★ रेटिंग',
      },
      {
        en: 'Known for calm, friendly diagnostics & reliable pricing',
        hi: 'सरल संवाद, सटीक निदान एवं किफायती दवाओं हेतु विश्वसनीय',
      },
    ],
    specialties: [
      { en: 'Diabetes & Sugar Control', hi: 'मधुमेह व शुगर नियंत्रण' },
      { en: 'Dengue & Acute Fevers', hi: 'डेंगू व तीव्र बुखार' },
      { en: 'Cardiac Risk & Chest Care', hi: 'हृदय एवं आपातकालीन देखभाल' },
      { en: 'Shoulder, Back & Chronic Pain', hi: 'कंधे, कमर व पुराना दर्द' },
    ],
    availability: {
      en: '24-Hour Support · Main Centre OPD',
      hi: '24 घंटे सेवा · मुख्य केंद्र ओपीडी',
    },
  },
  {
    id: 'dr-ananya-sharma',
    name: 'Dr. Ananya Sharma',
    role: {
      en: 'Visiting Consultant Dermatologist',
      hi: 'विजिटिंग त्वचा रोग विशेषज्ञ',
    },
    credentials: 'MBBS, MD (Dermatology) · Fellowship in Dermatosurgery',
    departmentId: 'dermatology',
    highlights: [
      {
        en: 'Clinical Dermatosurgery & Pigment Protocols',
        hi: 'क्लिनिकल डर्मेटोसर्जरी एवं पिगमेंट प्रोटोकॉल',
      },
      {
        en: 'Evidence-based care tailored to Indian skin types',
        hi: 'भारतीय त्वचा प्रकारों के अनुकूल वैज्ञानिक उपचार',
      },
    ],
    specialties: [
      { en: 'Vitiligo Micro-Punch Grafting', hi: 'विटिलिगो ग्राफ्टिंग' },
      { en: 'Acne & Scar Revision', hi: 'मुहांसे व निशान सुधार' },
      { en: 'Micro-FUE Hair Counseling', hi: 'माइक्रो-FUE हेयर परामर्श' },
    ],
    availability: {
      en: 'Tue, Thu, Sat · Specialty Wing',
      hi: 'मंगल, गुरु, शनि · विशेषज्ञ विंग',
    },
  },
  {
    id: 'dr-r-verma',
    name: 'Dr. R. Verma',
    role: {
      en: 'Visiting Rheumatology Consultant',
      hi: 'विजिटिंग रूमेटोलॉजी विशेषज्ञ',
    },
    credentials: 'MBBS, MD, DM (Clinical Immunology & Rheumatology)',
    departmentId: 'rheumatology',
    highlights: [
      {
        en: 'Autoimmune & Biologic Remission Protocols',
        hi: 'ऑटोइम्यून एवं बायोलॉजिक उपचार प्रोटोकॉल',
      },
      {
        en: 'Joint preservation & conservative pain relief',
        hi: 'जोड़ संरक्षण एवं सुरक्षित दर्द प्रबंधन',
      },
    ],
    specialties: [
      { en: 'Rheumatoid & Joint Care', hi: 'गठिया एवं जोड़ रोग' },
      { en: 'Chronic Shoulder & Back Pain', hi: 'पुराना कंधा व कमर दर्द' },
      { en: 'Autoimmune Diagnostics', hi: 'ऑटोइम्यून निदान' },
    ],
    availability: {
      en: 'Mon, Wed, Fri · Specialty Wing',
      hi: 'सोम, बुध, शुक्र · विशेषज्ञ विंग',
    },
  },
];

export const REVIEW_TOPICS: {
  id: ReviewTopic;
  label: BilingualText;
  count: number;
}[] = [
  { id: 'all', label: { en: 'All Topics', hi: 'सभी समीक्षाएँ' }, count: 772 },
  {
    id: 'dengue',
    label: { en: 'Dengue Treatment', hi: 'डेंगू उपचार' },
    count: 14,
  },
  {
    id: 'diabetes',
    label: { en: 'Diabetes & Sugar Control', hi: 'मधुमेह व शुगर' },
    count: 26,
  },
  {
    id: 'heart',
    label: { en: 'Cardiac Care', hi: 'हृदय उपचार' },
    count: 8,
  },
  {
    id: 'pain',
    label: { en: 'Shoulder & Back Pain', hi: 'कंधे व कमर दर्द' },
    count: 11,
  },
];

export const RATING_DISTRIBUTION = [
  { stars: 5, percent: 87 },
  { stars: 4, percent: 8 },
  { stars: 3, percent: 3 },
  { stars: 2, percent: 1 },
  { stars: 1, percent: 1 },
];

export const PATIENT_REVIEWS: PatientReview[] = [
  {
    id: 'rev-asha-singh',
    author: 'Asha Singh',
    rating: 5,
    dateLabel: { en: '6 months ago', hi: '6 माह पूर्व' },
    topic: 'pain',
    text: 'Main Asha Singh apne patient ke shoulder pain aur back pain se bahut pareshan thi jo main ortho ke Dr. se bhi consult ki, par mujhe koi relief nahi mila. Jabse maine Dr. S. K. Maurya sir ka treatment start kiya waise hi mujhe relief milna start ho gaya.',
    translationEn:
      'We were very troubled by shoulder and back pain despite prior consultations. Since starting treatment with Dr. S. K. Maurya, steady relief began promptly.',
    meta: { en: 'Google Review · Verified', hi: 'गूगल समीक्षा · सत्यापित' },
  },
  {
    id: 'rev-ramdhyan',
    author: 'Ramdhyan Gupta',
    rating: 5,
    dateLabel: { en: '1 month ago', hi: '1 माह पूर्व' },
    topic: 'diabetes',
    text: 'Sir bahut achhe hain. Sabse achha mujhe yeh laga ki sir ka baat karne ka tarika bahut sahi hai, ekdum friend ki tarah. Sir ka diagnostic karne ka tarika bhi bahut sahi hai.',
    translationEn:
      'Dr. Maurya is genuinely kind. What stood out most is how warmly he listens—like a trusted friend—along with his thorough diagnostic approach.',
    meta: { en: 'Google Review · Verified', hi: 'गूगल समीक्षा · सत्यापित' },
  },
  {
    id: 'rev-waiting-area',
    author: 'Verified Patient Summary',
    rating: 5,
    dateLabel: { en: 'Gorakhpur Local Guide', hi: 'गोरखपुर स्थानीय समीक्षक' },
    topic: 'dengue',
    text: 'Best doctor in town for reliable medication at a fair price. The waiting area is clean and well-organized with minimal wait time, and dengue fever follow-ups are closely tracked.',
    meta: {
      en: 'Highlighted across 14 dengue mentions',
      hi: '14 डेंगू समीक्षाओं में उल्लेखित',
    },
  },
  {
    id: 'rev-cardiac-care',
    author: 'Verified Family Review',
    rating: 5,
    dateLabel: { en: 'Recent Visit', hi: 'हालिया विज़िट' },
    topic: 'heart',
    text: 'Round-the-clock availability on Medical College Road gave our family immediate reassurance during a late-evening cardiac emergency and blood sugar spike.',
    meta: {
      en: 'Highlighted across 8 cardiac care mentions',
      hi: '8 हृदय देखभाल समीक्षाओं में उल्लेखित',
    },
  },
  {
    id: 'rev-sugar-control',
    author: 'Verified Diabetes Follow-up',
    rating: 5,
    dateLabel: { en: 'Regular Patient', hi: 'नियमित रोगी' },
    topic: 'diabetes',
    text: 'Clear explanation of fasting and post-meal glucose charts without overwhelming jargon. Affordable prescriptions and steady sugar stability over three months.',
    meta: {
      en: 'Highlighted across 26 diabetes & sugar mentions',
      hi: '26 मधुमेह व शुगर समीक्षाओं में उल्लेखित',
    },
  },
];

export const TIME_SLOTS = [
  '09:30 AM',
  '10:30 AM',
  '12:00 PM',
  '02:30 PM',
  '05:00 PM',
  '06:30 PM',
  '08:00 PM',
];
