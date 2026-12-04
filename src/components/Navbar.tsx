import React, { useState, useEffect } from 'react';
import { Menu, X, Globe, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CLINIC_INFO, Language, NAV_ITEMS } from '../data/clinicData';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
}

export function Navbar({ lang, onToggleLang }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/85 backdrop-blur-xl border-b border-[#8365A3]/15 shadow-sm'
          : 'bg-[#FAF7FD]/70 backdrop-blur-md border-b border-[#8365A3]/10'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3 sm:px-6 lg:px-10">
        {/* Zone 1: Original Brand Logo */}
        <a
          href="#top"
          className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-[#8365A3] rounded-md"
          aria-label={CLINIC_INFO.brandName[lang]}
        >
          <img
            src="/images/fathia-logo-purple.png"
            alt={CLINIC_INFO.brandName[lang]}
            className="h-10 w-auto object-contain sm:h-11"
          />
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary Navigation'}
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="group relative py-1 text-sm font-medium text-[#3C2D52] transition-colors hover:text-[#8365A3] whitespace-nowrap shrink-0"
            >
              <span>{item.label[lang]}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-center scale-x-0 bg-[#8365A3] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher & Primary Contact Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#8365A3]/25 bg-white/80 px-3 py-2 text-xs font-semibold text-[#5A3E7A] transition-colors hover:border-[#8365A3] hover:bg-[#F5EFFB] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#6B4C8C] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#573B75] hover:-translate-y-0.5 whitespace-nowrap shrink-0"
          >
            <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{lang === 'ar' ? 'احجز موعداً' : 'Book Consultation'}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={lang === 'ar' ? 'القائمة' : 'Toggle menu'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#8365A3]/20 bg-white/80 text-[#3C2D52] lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="border-t border-[#8365A3]/15 bg-white/95 px-5 py-5 backdrop-blur-xl lg:hidden"
          >
            <nav
              aria-label={lang === 'ar' ? 'قائمة الجوال' : 'Mobile Navigation'}
              className="flex flex-col gap-3"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className="rounded-lg px-3 py-2.5 text-base font-medium text-[#2B1D3D] transition-colors hover:bg-[#F5EFFB]"
                >
                  {item.label[lang]}
                </a>
              ))}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('contact');
                }}
                className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#6B4C8C] px-4 py-3 text-sm font-semibold text-white"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>{lang === 'ar' ? 'تواصل واحجز استشارة' : 'Contact & Book Consultation'}</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
