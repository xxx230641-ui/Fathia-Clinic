import React from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';
import { CLINIC_INFO, Language } from '../data/clinicData';
import { FourPetalMotif, SectionBackdrop } from './ArtisticAtmosphere';

interface HeroSectionProps {
  lang: Language;
}

export function HeroSection({ lang }: HeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();
  const photoY = useTransform(scrollY, [0, 600], [0, prefersReduced ? 0 : 40]);

  const highlights =
    lang === 'ar'
      ? [
          { term: 'إشراف استشاري', desc: 'تشخيص مباشر من د. فتحية العواضي' },
          { term: 'جلدية وتجميل', desc: 'بروتوكولات طبية وليزر متكاملة' },
          { term: 'بيئة خاصة', desc: 'استقبال هادئ يحترم راحتك' },
          { term: 'موقع مركزي', desc: 'صنعاء — جولة كنتاكي، شارع الزبيري' },
        ]
      : [
          { term: 'Consultant-Led', desc: 'Direct evaluation by Dr. Fathia Al-Awadhi' },
          { term: 'Medical & Aesthetic', desc: 'Integrated dermatology & laser care' },
          { term: 'Private Setting', desc: 'Calm reception tailored for patient comfort' },
          { term: "Central Sana'a", desc: 'Kentucky Roundabout, Al-Zubairi St.' },
        ];

  return (
    <section
      id="top"
      className="surface-pearl-lavender relative overflow-hidden pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <SectionBackdrop variant="light" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy Column */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <div className="mb-5 flex items-center gap-2.5 text-xs font-medium text-[#6B4C8C] sm:text-sm">
              <FourPetalMotif className="h-4 w-4 shrink-0 text-[#8365A3]" />
              <span>{CLINIC_INFO.specialty[lang]}</span>
              <span aria-hidden="true">·</span>
              <span>{lang === 'ar' ? 'صنعاء، اليمن' : "Sana'a, Yemen"}</span>
            </div>

            <h1 className="font-editorial text-balance text-4xl font-bold leading-[1.18] text-[#211630] sm:text-5xl lg:text-[3.5rem]">
              {CLINIC_INFO.introTagline[lang]}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#524564] sm:text-lg">
              {CLINIC_INFO.officialBio[lang]}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={CLINIC_INFO.phones[0].whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-xl bg-[#6B4C8C] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#6B4C8C]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#573B75] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{lang === 'ar' ? 'احجز عبر واتساب' : 'Book via WhatsApp'}</span>
              </a>

              <a
                href="#services"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#8365A3]/30 bg-white/80 px-6 py-3 text-sm font-semibold text-[#3C2D52] backdrop-blur-sm transition-colors duration-200 hover:border-[#8365A3] hover:bg-[#F4EEF9] whitespace-nowrap"
              >
                <span>{lang === 'ar' ? 'تصفح الخدمات الطبية' : 'Explore Services'}</span>
                {lang === 'ar' ? (
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                )}
              </a>
            </div>
          </motion.div>

          {/* Real Reception Photograph & Official Logo Composition */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col justify-center lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-3xl border border-[#8365A3]/20 bg-white/60 p-2.5 shadow-xl shadow-[#8365A3]/10 backdrop-blur-md">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl lg:aspect-[16/11]">
                <motion.img
                  style={{ y: photoY }}
                  src="/images/fathia-reception.jpg"
                  alt={
                    lang === 'ar'
                      ? 'الاستقبال الحقيقي لعيادة د. فتحية العواضي في صنعاء'
                      : 'Authentic reception interior of Fathia Clinic in Sanaa'
                  }
                  className="h-[108%] w-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#211630]/60 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4">
                  <div className="glass-royal rounded-xl px-4 py-2.5 text-white">
                    <p className="text-xs font-medium text-[#E5D7F6]">
                      {lang === 'ar' ? 'صورة واقعية من داخل العيادة' : 'Authentic Clinic Interior'}
                    </p>
                    <p className="text-sm font-semibold">
                      {CLINIC_INFO.brandName[lang]}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Official Brand Stamp Card nestled cleanly at corner on desktop */}
            <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-[#8365A3]/20 bg-[#8365A3] p-4 text-white shadow-lg sm:mt-5">
              <img
                src="/images/fathia-logo-white.png"
                alt="FATHIA CLINIC Official Logo"
                className="h-12 w-auto object-contain shrink-0"
              />
              <div className="h-8 w-px bg-white/25 shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">
                  {CLINIC_INFO.doctorName[lang]}
                </p>
                <p className="truncate text-xs text-[#EFE7F7]">
                  {CLINIC_INFO.shortAddress[lang]}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Editorial Summary Strip Below Hero Split */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#8365A3]/18 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item, idx) => (
            <div key={idx} className="space-y-1">
              <p className="font-editorial text-xl font-semibold text-[#2B1D3D]">
                {item.term}
              </p>
              <p className="text-sm leading-relaxed text-[#5A4C6E]">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
