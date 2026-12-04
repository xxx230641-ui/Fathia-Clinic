import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Expand, X } from 'lucide-react';
import {
  GALLERY_FRAMES,
  GalleryFrame,
  Language,
  WHY_CHOOSE_ITEMS,
} from '../data/clinicData';
import { FourPetalMotif, SectionBackdrop } from './ArtisticAtmosphere';
import { Reveal } from './Reveal';

interface GalleryAndWhySectionProps {
  lang: Language;
}

export function GalleryAndWhySection({ lang }: GalleryAndWhySectionProps) {
  const [lightboxFrame, setLightboxFrame] = useState<GalleryFrame | null>(null);

  return (
    <>
      {/* Section 6: Real Clinic Visual Gallery */}
      <section
        id="gallery"
        className="surface-soft-silk relative overflow-hidden py-16 sm:py-24"
      >
        <SectionBackdrop variant="silk" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <Reveal className="max-w-2xl">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-wide text-[#6B4C8C] sm:text-sm">
              <FourPetalMotif className="h-4 w-4 text-[#8365A3]" />
              <span>{lang === 'ar' ? 'مساحة العيادة' : 'Clinic Space & Identity'}</span>
            </div>
            <h2 className="font-editorial text-balance text-3xl font-bold leading-snug text-[#211630] sm:text-4xl lg:text-[2.6rem]">
              {lang === 'ar'
                ? 'لقطات حقيقية من استقبال عيادة د. فتحية العواضي'
                : 'Authentic Perspectives from Fathia Clinic'}
            </h2>
            <p className="mt-3 text-base text-[#524564]">
              {lang === 'ar'
                ? 'تصميم داخلي هادئ يجمع بين الرخام الأبيض واللمسات الذهبية وهوية اللافندر الرسمية للعيادة.'
                : 'A calm interior defined by warm illumination, gold emblem detailing, and the official lavender identity.'}
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {GALLERY_FRAMES.map((frame, index) => {
              const spanClass =
                index === 0
                  ? 'lg:col-span-7'
                  : index === 1
                    ? 'lg:col-span-5'
                    : index === 2
                      ? 'lg:col-span-5'
                      : 'lg:col-span-7';

              if (frame.type === 'composition') {
                return (
                  <Reveal key={frame.id} delay={0.12} className={spanClass}>
                    <div className="surface-brand-plum relative flex h-full min-h-[280px] flex-col justify-between overflow-hidden rounded-3xl p-8 text-white shadow-lg">
                      <svg
                        viewBox="0 0 600 320"
                        fill="none"
                        className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
                        aria-hidden="true"
                      >
                        <path
                          d="M-30 250C120 150 240 280 390 160C480 88 560 55 640 70"
                          stroke="rgba(255,255,255,0.45)"
                          strokeWidth="1.2"
                        />
                        <circle
                          cx="470"
                          cy="115"
                          r="95"
                          stroke="rgba(198,169,108,0.55)"
                          strokeDasharray="4 6"
                        />
                      </svg>

                      <div className="relative flex items-center justify-between gap-4">
                        <img
                          src="/images/fathia-logo-white.png"
                          alt="FATHIA CLINIC Identity"
                          className="h-14 w-auto object-contain"
                        />
                        <FourPetalMotif className="h-10 w-10 text-[#C6A96C]" />
                      </div>

                      <div className="relative mt-8">
                        <h3 className="font-editorial text-2xl font-bold">
                          {frame.title[lang]}
                        </h3>
                        <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#EFE7F7]">
                          {frame.caption[lang]}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              }

              return (
                <Reveal key={frame.id} delay={index * 0.08} className={spanClass}>
                  <div className="group relative overflow-hidden rounded-3xl border border-[#8365A3]/20 bg-white/75 p-2.5 shadow-sm backdrop-blur-md">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
                      <div className="h-full w-full transition-transform duration-700 group-hover:scale-[1.04]">
                        <img
                          src={frame.imageSrc}
                          alt={frame.title[lang]}
                          style={{ objectPosition: frame.objectPosition }}
                          className={`h-full w-full object-cover ${frame.imageTransformClass ?? ''}`}
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#211630]/80 via-[#211630]/15 to-transparent"
                      />

                      <button
                        type="button"
                        onClick={() => setLightboxFrame(frame)}
                        aria-label={`${lang === 'ar' ? 'تكبير الصورة:' : 'View photo:'} ${frame.title[lang]}`}
                        className="absolute top-3 end-3 inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg bg-white/85 text-[#2B1D3D] shadow-sm backdrop-blur-md transition-transform hover:scale-105 cursor-pointer"
                      >
                        <Expand className="h-4 w-4" aria-hidden="true" />
                      </button>

                      <div className="absolute inset-x-4 bottom-4 text-white">
                        <h3 className="font-editorial text-xl font-bold">
                          {frame.title[lang]}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#E9DCF7] sm:text-sm">
                          {frame.caption[lang]}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 7: Why Choose FATHIA CLINIC */}
      <section className="surface-pearl-lavender relative overflow-hidden py-16 sm:py-24">
        <SectionBackdrop variant="light" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <Reveal className="max-w-2xl">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-wide text-[#6B4C8C] sm:text-sm">
              <FourPetalMotif className="h-4 w-4 text-[#8365A3]" />
              <span>
                {lang === 'ar' ? 'لماذا عيادة د. فتحية العواضي' : 'Why Fathia Clinic'}
              </span>
            </div>
            <h2 className="font-editorial text-balance text-3xl font-bold leading-snug text-[#211630] sm:text-4xl lg:text-[2.6rem]">
              {lang === 'ar'
                ? 'تفاصيل العناية التي تمنحكِ الطمأنينة من الزيارة الأولى'
                : 'Care Standards Designed for Trust from Your Very First Visit'}
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-x-10 gap-y-8 border-t border-[#8365A3]/20 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <Reveal key={item.number} delay={idx * 0.08}>
                <div className="flex flex-col">
                  <div className="mb-4 flex items-center justify-between border-b border-[#8365A3]/15 pb-3">
                    <span className="font-editorial text-3xl font-bold tabular-nums text-[#8365A3]">
                      {item.number}
                    </span>
                    <FourPetalMotif className="h-4 w-4 text-[#C6A96C]" />
                  </div>
                  <h3 className="font-editorial text-2xl font-bold text-[#211630]">
                    {item.title[lang]}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#524564] sm:text-base">
                    {item.description[lang]}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Lightbox Modal */}
      <AnimatePresence>
        {lightboxFrame && lightboxFrame.imageSrc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxFrame(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1026]/85 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={lightboxFrame.title[lang]}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-[#241734] p-3 text-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxFrame(null)}
                aria-label={lang === 'ar' ? 'إغلاق المعاينة' : 'Close preview'}
                className="absolute top-5 end-5 z-10 inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-xl bg-black/50 text-white backdrop-blur-md hover:bg-black/75 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="aspect-[16/10] max-h-[72vh] w-full overflow-hidden rounded-2xl">
                <img
                  src={lightboxFrame.imageSrc}
                  alt={lightboxFrame.title[lang]}
                  style={{ objectPosition: lightboxFrame.objectPosition }}
                  className={`h-full w-full object-cover ${lightboxFrame.imageTransformClass ?? ''}`}
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="px-4 py-4">
                <h3 className="font-editorial text-2xl font-bold">
                  {lightboxFrame.title[lang]}
                </h3>
                <p className="mt-1 text-sm text-[#DFCEF3]">{lightboxFrame.caption[lang]}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
