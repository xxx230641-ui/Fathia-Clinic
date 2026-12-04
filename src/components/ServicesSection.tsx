import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, X, MessageCircle } from 'lucide-react';
import {
  CLINIC_INFO,
  CLINIC_SERVICES,
  ClinicService,
  Language,
  SERVICE_CATEGORIES,
  ServiceCategory,
} from '../data/clinicData';
import { filterServicesByCategory } from '../utils/clinicHelpers';
import { FourPetalMotif, SectionBackdrop } from './ArtisticAtmosphere';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  lang: Language;
  onBookService: (serviceId: string) => void;
}

export function ServicesSection({ lang, onBookService }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [selectedService, setSelectedService] = useState<ClinicService | null>(null);

  const visibleServices = filterServicesByCategory(CLINIC_SERVICES, activeCategory);

  return (
    <section
      id="services"
      className="surface-pearl-lavender relative overflow-hidden py-16 sm:py-24"
    >
      <SectionBackdrop variant="light" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-wide text-[#6B4C8C] sm:text-sm">
              <FourPetalMotif className="h-4 w-4 text-[#8365A3]" />
              <span>
                {lang === 'ar' ? 'الخدمات الطبية والتجميلية' : 'Medical & Aesthetic Services'}
              </span>
            </div>
            <h2 className="font-editorial text-balance text-3xl font-bold leading-snug text-[#211630] sm:text-4xl lg:text-[2.6rem]">
              {lang === 'ar'
                ? 'رعاية جلدية وتجميلية متخصصة وفق تقييم استشاري'
                : 'Specialized Dermatology & Aesthetic Care Guided by Clinical Precision'}
            </h2>
          </div>

          {/* Interactive Filter Bar (Functional Buttons) */}
          <div
            role="group"
            aria-label={lang === 'ar' ? 'تصنيف الخدمات' : 'Filter Services'}
            className="flex flex-wrap gap-1.5 rounded-xl border border-[#8365A3]/20 bg-white/75 p-1.5 backdrop-blur-md"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  aria-pressed={isActive}
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#6B4C8C] text-white shadow-sm'
                      : 'text-[#4C3F5E] hover:bg-[#F5EFFB] hover:text-[#211630]'
                  }`}
                >
                  {category.label[lang]}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Asymmetric Editorial Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map((service, index) => {
            const isFeatured = index === 0 && activeCategory === 'all';
            return (
              <motion.article
                key={service.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.55,
                  delay: Math.min(index * 0.05, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#8365A3]/18 bg-white/75 p-6 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#8365A3]/45 hover:shadow-xl hover:shadow-[#8365A3]/10 sm:p-7 ${
                  isFeatured ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                {/* Decorative corner wash */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -end-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br from-[#8365A3]/15 to-transparent transition-transform duration-500 group-hover:scale-125"
                />

                <div>
                  <div className="mb-4 flex items-center justify-between gap-4 text-xs text-[#6B4C8C]">
                    <div className="flex items-center gap-2 font-medium">
                      <span className="tabular-nums font-semibold">{service.number}</span>
                      <span aria-hidden="true">·</span>
                      <span>{service.categoryLabel[lang]}</span>
                    </div>
                    <FourPetalMotif className="h-4 w-4 text-[#8365A3]/60 transition-transform duration-300 group-hover:rotate-45 group-hover:text-[#8365A3]" />
                  </div>

                  <h3 className="font-editorial text-2xl font-bold leading-snug text-[#211630]">
                    {service.title[lang]}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#524564] sm:text-base">
                    {service.summary[lang]}
                  </p>

                  {/* Clean typographic focus areas (no pill sandwiches) */}
                  <p className="mt-4 text-xs leading-relaxed text-[#6B4C8C]">
                    {service.focusAreas[lang].join(' · ')}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#8365A3]/12 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#6B4C8C] transition-colors hover:text-[#2B1D3D] cursor-pointer"
                  >
                    <span>{lang === 'ar' ? 'تفاصيل الخدمة' : 'Service Details'}</span>
                    {lang === 'ar' ? (
                      <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                    ) : (
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#211630]/65 p-4 backdrop-blur-sm"
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="service-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="surface-pearl-lavender relative w-full max-w-xl overflow-hidden rounded-3xl border border-[#8365A3]/25 p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#6B4C8C]">
                    {selectedService.number} · {selectedService.categoryLabel[lang]}
                  </p>
                  <h3
                    id="service-modal-title"
                    className="font-editorial mt-1 text-2xl font-bold text-[#211630] sm:text-3xl"
                  >
                    {selectedService.title[lang]}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
                  className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[#8365A3]/20 bg-white/80 text-[#3C2D52] hover:bg-[#F4EEF9] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <p className="mt-4 text-base leading-relaxed text-[#4C3F5E]">
                {selectedService.details[lang]}
              </p>

              <div className="mt-6 rounded-2xl border border-[#8365A3]/15 bg-white/75 p-4">
                <p className="mb-3 text-xs font-semibold text-[#6B4C8C]">
                  {lang === 'ar' ? 'ما تشمله الرعاية:' : 'Key Focus Areas:'}
                </p>
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {selectedService.focusAreas[lang].map((area, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 text-sm text-[#2B1D3D]"
                    >
                      <FourPetalMotif className="h-3.5 w-3.5 shrink-0 text-[#8365A3]" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const id = selectedService.id;
                    setSelectedService(null);
                    onBookService(id);
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#6B4C8C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#573B75] cursor-pointer"
                >
                  <span>{lang === 'ar' ? 'طلب موعد لهذه الخدمة' : 'Request Appointment'}</span>
                </button>
                <a
                  href={CLINIC_INFO.phones[0].whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#8365A3]/30 bg-white px-5 py-2.5 text-sm font-semibold text-[#3C2D52] hover:bg-[#F5EFFB]"
                >
                  <MessageCircle className="h-4 w-4 text-[#6B4C8C]" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'استفسار عبر واتساب' : 'Ask on WhatsApp'}</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
