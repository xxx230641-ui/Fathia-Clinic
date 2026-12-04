import React, { useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CLINIC_INFO, Language } from '../data/clinicData';
import { FourPetalMotif } from './ArtisticAtmosphere';

interface IntroScreenProps {
  visible: boolean;
  lang: Language;
  onEnter: () => void;
}

export function IntroScreen({ visible, lang, onEnter }: IntroScreenProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!visible) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        onEnter();
      }
    };

    const handleWheel = (e: WheelEvent) => {
      if (e.deltaY > 24) {
        onEnter();
      }
    };

    window.addEventListener('keydown', handleKey);
    window.addEventListener('wheel', handleWheel, { passive: true });

    return () => {
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('wheel', handleWheel);
    };
  }, [visible, onEnter]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={CLINIC_INFO.brandName[lang]}
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: prefersReduced ? 0 : -28,
            transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#241734] px-6 text-white"
        >
          {/* Real clinic reception photograph with slow cinematic motion */}
          <motion.div
            initial={prefersReduced ? false : { scale: 1.09, opacity: 0.3 }}
            animate={{ scale: 1.0, opacity: 0.45 }}
            transition={{ duration: 3.6, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
          >
            <img
              src="/images/fathia-reception.jpg"
              alt=""
              className="h-full w-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {/* Royal lavender & plum gradient veil */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, rgba(131, 101, 163, 0.56) 0%, rgba(49, 32, 71, 0.84) 58%, rgba(28, 17, 42, 0.94) 100%)',
            }}
            aria-hidden="true"
          />

          {/* Subtle organic curved SVG frame */}
          <svg
            viewBox="0 0 1440 900"
            fill="none"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
            aria-hidden="true"
          >
            <circle
              cx="720"
              cy="450"
              r="340"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="1"
            />
            <circle
              cx="720"
              cy="450"
              r="430"
              stroke="rgba(198,169,108,0.22)"
              strokeWidth="0.9"
              strokeDasharray="5 9"
            />
          </svg>

          <div className="pointer-events-none absolute top-10 start-10 text-white/15 animate-petal-slow">
            <FourPetalMotif className="h-16 w-16" />
          </div>
          <div className="pointer-events-none absolute bottom-12 end-12 text-[#C6A96C]/25 animate-petal-reverse">
            <FourPetalMotif className="h-14 w-14" />
          </div>

          {/* Centerpiece Content */}
          <div className="relative z-10 flex max-w-2xl flex-col items-center text-center">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="mb-8 rounded-3xl bg-[#8365A3]/45 px-8 py-6 backdrop-blur-md border border-white/20 shadow-2xl"
            >
              <img
                src="/images/fathia-logo-white.png"
                alt="Fathia Clinic — Dermatology consultant & cosmetic"
                className="mx-auto h-24 w-auto object-contain sm:h-32"
              />
            </motion.div>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mb-3 text-xs font-medium tracking-[0.22em] text-[#E6D9F5] uppercase sm:text-sm"
            >
              {CLINIC_INFO.introSubtitle.en} · {CLINIC_INFO.introSubtitle.ar}
            </motion.p>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="font-editorial text-balance text-3xl font-semibold leading-tight text-white sm:text-5xl"
            >
              {CLINIC_INFO.introTagline[lang]}
            </motion.h1>

            {lang === 'ar' && (
              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 0.85, y: 0 }}
                transition={{ duration: 0.85, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="font-editorial-en mt-2 text-lg italic text-[#EADFF7] sm:text-2xl"
              >
                {CLINIC_INFO.introTagline.en}
              </motion.p>
            )}

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-col items-center gap-4"
            >
              <button
                type="button"
                onClick={onEnter}
                className="inline-flex min-h-[44px] items-center gap-3 rounded-xl bg-white px-7 py-3 text-sm font-semibold text-[#2B1D3D] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#F5EFFB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
              >
                <span>{lang === 'ar' ? 'دخول الموقع' : 'Enter Clinic'}</span>
                {lang === 'ar' ? (
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                )}
              </button>

              {/* Delicate champagne-gold hairline accent */}
              <div className="h-px w-28 bg-gradient-to-r from-transparent via-[#C6A96C] to-transparent opacity-80" />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
