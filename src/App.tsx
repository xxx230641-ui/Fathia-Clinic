import React, { useState, useEffect, useCallback } from 'react';
import { Language } from './data/clinicData';
import { getDocumentDirection } from './utils/clinicHelpers';
import { IntroScreen } from './components/IntroScreen';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutAndDoctorSection } from './components/AboutAndDoctorSection';
import { ServicesSection } from './components/ServicesSection';
import { GalleryAndWhySection } from './components/GalleryAndWhySection';
import { FaqAndContactSection } from './components/FaqAndContactSection';

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      return params.get('autostart') !== '1';
    }
    return true;
  });
  const [preselectedServiceId, setPreselectedServiceId] = useState<string | undefined>(
    undefined
  );

  useEffect(() => {
    const dir = getDocumentDirection(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang]);

  const handleToggleLang = useCallback(() => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  }, []);

  const handleEnterClinic = useCallback(() => {
    setShowIntro(false);
  }, []);

  const handleBookService = useCallback((serviceId: string) => {
    setPreselectedServiceId(serviceId);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF8FC] text-[#211630]">
      <IntroScreen visible={showIntro} lang={lang} onEnter={handleEnterClinic} />

      <Navbar lang={lang} onToggleLang={handleToggleLang} />

      <main>
        <HeroSection lang={lang} />
        <AboutAndDoctorSection lang={lang} />
        <ServicesSection lang={lang} onBookService={handleBookService} />
        <GalleryAndWhySection lang={lang} />
        <FaqAndContactSection
          lang={lang}
          preselectedServiceId={preselectedServiceId}
        />
      </main>
    </div>
  );
}
