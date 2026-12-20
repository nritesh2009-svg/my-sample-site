import { useEffect, useState } from 'react';
import { AppointmentModal } from './components/AppointmentModal';
import { DoctorsSection } from './components/DoctorsSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HomeSection } from './components/HomeSection';
import { LocationsSection } from './components/LocationsSection';
import { MobileBottomBar } from './components/MobileBottomBar';
import { ResultsGallery } from './components/ResultsGallery';
import { ReviewsSection } from './components/ReviewsSection';
import { SpecialtiesSection } from './components/SpecialtiesSection';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import type { DoctorProfile } from './data/clinicData';
import type { Language, SavedBooking } from './utils/clinicLogic';

const BOOKINGS_STORAGE_KEY = 'ekanshi_bookings_v1';
const THEME_STORAGE_KEY = 'ekanshi_theme';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
    } catch {
      return false;
    }
  });
  const [selectedBranchId, setSelectedBranchId] = useState('basharatpur-main');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingPreset, setBookingPreset] = useState<{
    department?: string;
    doctor?: string;
    branch?: string;
  }>({});
  const [recentBookings, setRecentBookings] = useState<SavedBooking[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKINGS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedBooking[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // ignore storage failure
    }
  }, [isDark]);

  const handleSaveBooking = (booking: SavedBooking) => {
    setRecentBookings((prev) => {
      const updated = [booking, ...prev].slice(0, 10);
      try {
        localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // ignore storage failure
      }
      return updated;
    });
  };

  const openBooking = (preset?: {
    department?: string;
    doctor?: string;
    branch?: string;
  }) => {
    setBookingPreset({
      department: preset?.department,
      doctor: preset?.doctor,
      branch: preset?.branch || selectedBranchId,
    });
    setBookingOpen(true);
  };

  const handleBookDoctor = (doc: DoctorProfile) => {
    openBooking({
      department: doc.departmentId,
      doctor: doc.name,
      branch: doc.isLead ? 'basharatpur-main' : 'specialty-wing',
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-[#0B1218] dark:text-slate-100">
      <Header
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'hi' : 'en'))}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        selectedBranchId={selectedBranchId}
        onSelectBranch={setSelectedBranchId}
        onOpenBooking={openBooking}
      />

      <main>
        <HomeSection lang={lang} onOpenBooking={() => openBooking()} />

        <Hero lang={lang} onOpenBooking={() => openBooking()} />

        <ResultsGallery
          lang={lang}
          onBookSimilar={(departmentId) =>
            openBooking({ department: departmentId })
          }
        />

        <SpecialtiesSection
          lang={lang}
          onSelectDepartment={(departmentId) =>
            openBooking({ department: departmentId })
          }
        />

        <DoctorsSection lang={lang} onBookDoctor={handleBookDoctor} />

        <ReviewsSection lang={lang} />

        <LocationsSection
          lang={lang}
          selectedBranchId={selectedBranchId}
          onSelectBranch={setSelectedBranchId}
          onOpenBooking={(branchId) => openBooking({ branch: branchId })}
        />
      </main>

      <Footer lang={lang} onOpenBooking={() => openBooking()} />

      <WhatsAppWidget lang={lang} />

      <MobileBottomBar lang={lang} onOpenBooking={() => openBooking()} />

      <AppointmentModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        lang={lang}
        initialDepartment={bookingPreset.department}
        initialDoctor={bookingPreset.doctor}
        initialBranch={bookingPreset.branch}
        recentBookings={recentBookings}
        onSaveBooking={handleSaveBooking}
      />
    </div>
  );
}
