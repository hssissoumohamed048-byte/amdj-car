import { useCallback, useEffect, useState } from 'react';
import {
  DEFAULT_CARS,
  DEFAULT_FAQS,
  DEFAULT_SETTINGS,
  DEFAULT_TERMS,
  REAL_GALLERY_IMAGES,
} from './data/defaultData';
import { TRANSLATIONS } from './i18n/translations';
import type { Language, PublicSiteData } from './types/rental';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FleetSection } from './components/FleetSection';
import { BranchesAndAboutSection } from './components/BranchesAndAboutSection';
import { TermsAndFaqSection } from './components/TermsAndFaqSection';
import { BookingSection } from './components/BookingSection';
import { ContactAndFooter } from './components/ContactAndFooter';
import { AdminModal } from './components/AdminModal';

function formatIsoDate(offsetDays: number): string {
  const date = new Date(Date.now() + offsetDays * 86400000);
  return date.toISOString().slice(0, 10);
}

export default function App() {
  const [language, setLanguage] = useState<Language>('ar');
  const [siteData, setSiteData] = useState<PublicSiteData>({
    cars: DEFAULT_CARS,
    settings: DEFAULT_SETTINGS,
    faqs: DEFAULT_FAQS,
    terms: DEFAULT_TERMS,
    gallery: REAL_GALLERY_IMAGES,
  });

  const [selectedCarId, setSelectedCarId] = useState<string>(
    DEFAULT_CARS[0]?.id || ''
  );
  const [branchId, setBranchId] = useState<string>('ouarzazate');
  const [pickupDate, setPickupDate] = useState<string>(() => formatIsoDate(1));
  const [returnDate, setReturnDate] = useState<string>(() => formatIsoDate(4));
  const [adminOpen, setAdminOpen] = useState<boolean>(false);

  const t = TRANSLATIONS[language];

  // Sync HTML lang and dir attributes for proper RTL/LTR layout
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const fetchPublicData = useCallback(async () => {
    try {
      const res = await fetch('/api/public-data');
      if (!res.ok) return;
      const data = (await res.json()) as PublicSiteData;
      if (data && Array.isArray(data.cars) && data.settings) {
        setSiteData(data);
        setSelectedCarId((prev) =>
          data.cars.some((c) => c.id === prev) ? prev : data.cars[0]?.id || ''
        );
      }
    } catch {
      // Keep default preloaded data if network fetch is temporarily unavailable
    }
  }, []);

  useEffect(() => {
    fetchPublicData();
  }, [fetchPublicData]);

  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCarForBooking = (carId: string) => {
    setSelectedCarId(carId);
    scrollToBooking();
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        brandName={siteData.settings.brandName}
        logoUrl={siteData.settings.logoUrl}
        language={language}
        onLanguageChange={setLanguage}
        t={t}
      />

      <main className="flex-1">
        <HeroSection
          settings={siteData.settings}
          language={language}
          t={t}
          quickBranch={branchId}
          quickPickup={pickupDate}
          quickReturn={returnDate}
          onQuickBranchChange={setBranchId}
          onQuickPickupChange={(next) => {
            setPickupDate(next);
            if (returnDate && next > returnDate) {
              setReturnDate(next);
            }
          }}
          onQuickReturnChange={setReturnDate}
          onQuickContinue={scrollToBooking}
        />

        <FleetSection
          cars={siteData.cars}
          language={language}
          t={t}
          onSelectCarForBooking={handleSelectCarForBooking}
        />

        <BranchesAndAboutSection
          settings={siteData.settings}
          language={language}
          t={t}
        />

        <TermsAndFaqSection
          terms={siteData.terms}
          termsNote={siteData.settings.termsNote[language]}
          faqs={siteData.faqs}
          language={language}
          t={t}
        />

        <BookingSection
          cars={siteData.cars}
          settings={siteData.settings}
          language={language}
          t={t}
          selectedCarId={selectedCarId}
          onSelectedCarChange={setSelectedCarId}
          branchId={branchId}
          onBranchChange={setBranchId}
          pickupDate={pickupDate}
          onPickupDateChange={setPickupDate}
          returnDate={returnDate}
          onReturnDateChange={setReturnDate}
        />

        <ContactAndFooter
          settings={siteData.settings}
          t={t}
          onOpenAdmin={() => setAdminOpen(true)}
        />
      </main>

      <AdminModal
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        language={language}
        t={t}
        onPublicDataUpdated={fetchPublicData}
      />
    </div>
  );
}
