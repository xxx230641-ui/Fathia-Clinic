import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronDown,
  MapPin,
  Phone,
  MessageCircle,
  Instagram,
  Facebook,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';
import {
  CLINIC_INFO,
  CLINIC_SERVICES,
  FAQ_ITEMS,
  Language,
} from '../data/clinicData';
import {
  buildWhatsAppBookingUrl,
  validateConsultationForm,
} from '../utils/clinicHelpers';
import { FourPetalMotif, SectionBackdrop } from './ArtisticAtmosphere';
import { Reveal } from './Reveal';

interface FaqAndContactSectionProps {
  lang: Language;
  preselectedServiceId?: string;
}

export function FaqAndContactSection({
  lang,
  preselectedServiceId,
}: FaqAndContactSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  // Consultation Request Form state
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceId, setServiceId] = useState(
    preselectedServiceId || CLINIC_SERVICES[0].id
  );
  const [notes, setNotes] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{
    fullName?: boolean;
    phone?: boolean;
  }>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedServiceId) {
      setServiceId(preselectedServiceId);
      setSubmittedUrl(null);
    }
  }, [preselectedServiceId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateConsultationForm({
      fullName,
      phone,
      serviceId,
      notes,
    });

    if (!result.valid) {
      setFieldErrors(result.errors);
      setSubmittedUrl(null);
      return;
    }

    setFieldErrors({});
    const url = buildWhatsAppBookingUrl(
      { fullName, phone, serviceId, notes },
      lang
    );
    setSubmittedUrl(url);
  };

  return (
    <>
      {/* Section 8: Frequently Asked Questions */}
      <section
        id="faq"
        className="surface-soft-silk relative overflow-hidden py-16 sm:py-24"
      >
        <SectionBackdrop variant="silk" />

        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
          <Reveal className="text-center">
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#6B4C8C] sm:text-sm">
              <FourPetalMotif className="h-4 w-4 text-[#8365A3]" />
              <span>{lang === 'ar' ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}</span>
            </div>
            <h2 className="font-editorial text-balance text-3xl font-bold text-[#211630] sm:text-4xl">
              {lang === 'ar'
                ? 'إجابات واضحة حول المواعيد والخدمات'
                : 'Clear Answers About Visits & Services'}
            </h2>
          </Reveal>

          <div className="mt-10 space-y-3.5">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className="glass-lavender overflow-hidden rounded-2xl transition-colors duration-200"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    className="flex w-full min-h-[56px] items-center justify-between gap-4 px-5 py-4 text-start font-semibold text-[#211630] sm:px-6 cursor-pointer"
                  >
                    <span className="font-editorial text-lg sm:text-xl">
                      {item.question[lang]}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#8365A3] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#8365A3]/12 px-5 pb-5 pt-3 text-sm leading-relaxed text-[#524564] sm:px-6 sm:text-base">
                          {item.answer[lang]}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 9: Contact, Consultation Form & Google Maps */}
      <section
        id="contact"
        className="surface-pearl-lavender relative overflow-hidden py-16 sm:py-24"
      >
        <SectionBackdrop variant="light" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left / Contact Info + Verified Map */}
            <Reveal className="flex flex-col justify-between gap-8 lg:col-span-6">
              <div>
                <div className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-wide text-[#6B4C8C] sm:text-sm">
                  <FourPetalMotif className="h-4 w-4 text-[#8365A3]" />
                  <span>{lang === 'ar' ? 'التواصل والموقع' : 'Contact & Location'}</span>
                </div>
                <h2 className="font-editorial text-balance text-3xl font-bold leading-snug text-[#211630] sm:text-4xl">
                  {lang === 'ar'
                    ? 'نسعد باستقبال استفساراتكم وحجوزاتكم'
                    : 'Visit Fathia Clinic or Reach Us Directly'}
                </h2>

                {/* Verified Contact Cards */}
                <div className="mt-7 space-y-4">
                  <div className="glass-lavender flex items-start gap-4 rounded-2xl p-5">
                    <MapPin
                      className="mt-1 h-5 w-5 shrink-0 text-[#8365A3]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold text-[#6B4C8C]">
                        {lang === 'ar' ? 'عنوان العيادة المعتمد' : 'Verified Clinic Address'}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[#211630] sm:text-base">
                        {CLINIC_INFO.address[lang]}
                      </p>
                      <a
                        href={CLINIC_INFO.maps.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B4C8C] hover:underline"
                      >
                        <span>
                          {lang === 'ar' ? 'فتح الموقع في خرائط جوجل' : 'Open in Google Maps'}
                        </span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    {CLINIC_INFO.phones.map((phoneItem) => (
                      <div
                        key={phoneItem.display}
                        className="glass-lavender rounded-2xl p-5"
                      >
                        <p className="text-xs font-semibold text-[#6B4C8C]">
                          {phoneItem.label[lang]}
                        </p>
                        <p
                          dir="ltr"
                          className="mt-1 text-lg font-bold tabular-nums text-[#211630]"
                        >
                          {phoneItem.display}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <a
                            href={phoneItem.href}
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#8365A3]/25 bg-white px-3 py-1.5 text-xs font-semibold text-[#3C2D52] hover:bg-[#F5EFFB]"
                          >
                            <Phone className="h-3.5 w-3.5 text-[#6B4C8C]" aria-hidden="true" />
                            <span>{lang === 'ar' ? 'اتصال' : 'Call'}</span>
                          </a>
                          <a
                            href={phoneItem.whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#6B4C8C] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#573B75]"
                          >
                            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{lang === 'ar' ? 'واتساب' : 'WhatsApp'}</span>
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Verified Social Links */}
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={CLINIC_INFO.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass-lavender inline-flex min-h-[44px] items-center gap-2.5 rounded-xl px-4 py-2.5 text-sm font-semibold text-[#2B1D3D] transition-colors hover:border-[#8365A3]"
                    >
                      <Instagram className="h-4 w-4 text-[#8365A3]" aria-hidden="true" />
                      <span dir="ltr">{CLINIC_INFO.social.instagramHandle}</span>
                    </a>
                    <a
                      href={CLINIC_INFO.social.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass-lavender inline-flex min-h-[44px] items-center gap-2.5 rounded-xl px-4 py-2.5 text-sm font-semibold text-[#2B1D3D] transition-colors hover:border-[#8365A3]"
                    >
                      <Facebook className="h-4 w-4 text-[#8365A3]" aria-hidden="true" />
                      <span>{CLINIC_INFO.social.facebookName[lang]}</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Embedded Google Map */}
              <div className="overflow-hidden rounded-3xl border border-[#8365A3]/20 bg-white/80 p-2 shadow-sm">
                <iframe
                  title={
                    lang === 'ar'
                      ? 'موقع عيادة د. فتحية العواضي على خرائط جوجل'
                      : 'Fathia Clinic Location on Google Maps'
                  }
                  src={CLINIC_INFO.maps.embedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-64 w-full rounded-2xl border-0 sm:h-72"
                />
              </div>
            </Reveal>

            {/* Right / Consultation Request Form */}
            <Reveal delay={0.12} className="lg:col-span-6">
              <div className="glass-lavender rounded-3xl p-6 shadow-lg shadow-[#8365A3]/10 sm:p-8 lg:p-10">
                <h3 className="font-editorial text-2xl font-bold text-[#211630] sm:text-3xl">
                  {lang === 'ar'
                    ? 'طلب حجز موعد استشارة'
                    : 'Request a Consultation Appointment'}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#524564]">
                  {lang === 'ar'
                    ? 'أدخلي بياناتكِ وسيتم تجهيز رسالة الحجز لإرسالها مباشرة إلى واتساب استقبال العيادة.'
                    : 'Enter your details below to prepare a direct appointment request for our reception team via WhatsApp.'}
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div>
                    <label
                      htmlFor="clinic-full-name"
                      className="mb-1.5 block text-sm font-semibold text-[#2B1D3D]"
                    >
                      {lang === 'ar' ? 'الاسم الكامل *' : 'Full Name *'}
                    </label>
                    <input
                      id="clinic-full-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={lang === 'ar' ? 'مثال: سارة أحمد' : 'e.g. Sarah Ahmed'}
                      aria-invalid={Boolean(fieldErrors.fullName)}
                      className={`w-full rounded-xl border bg-white/90 px-4 py-3 text-sm text-[#211630] outline-none transition-colors ${
                        fieldErrors.fullName
                          ? 'border-rose-600 focus:border-rose-600'
                          : 'border-[#8365A3]/25 focus:border-[#6B4C8C]'
                      }`}
                    />
                    {fieldErrors.fullName && (
                      <p className="mt-1.5 text-xs font-medium text-rose-700">
                        {lang === 'ar'
                          ? 'يرجى إدخال الاسم الكامل (حرفين على الأقل).'
                          : 'Please enter your full name (at least 2 characters).'}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="clinic-phone"
                      className="mb-1.5 block text-sm font-semibold text-[#2B1D3D]"
                    >
                      {lang === 'ar' ? 'رقم الهاتف / الواتساب *' : 'Phone / WhatsApp Number *'}
                    </label>
                    <input
                      id="clinic-phone"
                      type="tel"
                      dir="ltr"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+967 7XX XXX XXX"
                      aria-invalid={Boolean(fieldErrors.phone)}
                      className={`w-full rounded-xl border bg-white/90 px-4 py-3 text-sm text-[#211630] outline-none transition-colors ${
                        fieldErrors.phone
                          ? 'border-rose-600 focus:border-rose-600'
                          : 'border-[#8365A3]/25 focus:border-[#6B4C8C]'
                      }`}
                    />
                    {fieldErrors.phone && (
                      <p className="mt-1.5 text-xs font-medium text-rose-700">
                        {lang === 'ar'
                          ? 'يرجى إدخال رقم هاتف صحيح (7 أرقام على الأقل).'
                          : 'Please enter a valid phone number (7–15 digits).'}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="clinic-service"
                      className="mb-1.5 block text-sm font-semibold text-[#2B1D3D]"
                    >
                      {lang === 'ar' ? 'الخدمة المطلوبة' : 'Selected Service'}
                    </label>
                    <select
                      id="clinic-service"
                      value={serviceId}
                      onChange={(e) => setServiceId(e.target.value)}
                      className="w-full rounded-xl border border-[#8365A3]/25 bg-white/90 px-4 py-3 text-sm text-[#211630] outline-none transition-colors focus:border-[#6B4C8C]"
                    >
                      {CLINIC_SERVICES.map((srv) => (
                        <option key={srv.id} value={srv.id}>
                          {srv.number} — {srv.title[lang]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="clinic-notes"
                      className="mb-1.5 block text-sm font-semibold text-[#2B1D3D]"
                    >
                      {lang === 'ar'
                        ? 'ملاحظات أو الوقت المفضل (اختياري)'
                        : 'Preferred Time or Notes (Optional)'}
                    </label>
                    <textarea
                      id="clinic-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={
                        lang === 'ar'
                          ? 'اذكري أي استفسار مبدئي أو الفترة المفضلة للزيارة...'
                          : 'Share any initial question or preferred time of visit...'
                      }
                      className="w-full rounded-xl border border-[#8365A3]/25 bg-white/90 px-4 py-3 text-sm text-[#211630] outline-none transition-colors focus:border-[#6B4C8C]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#6B4C8C] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#6B4C8C]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#573B75] cursor-pointer"
                  >
                    <span>
                      {lang === 'ar' ? 'تجهيز طلب الموعد' : 'Prepare Appointment Request'}
                    </span>
                  </button>
                </form>

                {submittedUrl && (
                  <div
                    role="status"
                    className="mt-6 rounded-2xl border border-emerald-700/25 bg-emerald-50/90 p-5 text-emerald-950"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-bold">
                          {lang === 'ar'
                            ? 'تم تجهيز طلب الحجز بنجاح'
                            : 'Your consultation request is ready'}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-emerald-900">
                          {lang === 'ar'
                            ? 'اضغطي أدناه لإرسال تفاصيل الطلب مباشرة إلى واتساب استقبال العيادة أو اتصلي بنا مباشرة.'
                            : 'Select below to send your prepared details directly to Fathia Clinic reception on WhatsApp.'}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2.5">
                          <a
                            href={submittedUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
                          >
                            <MessageCircle className="h-4 w-4" aria-hidden="true" />
                            <span>
                              {lang === 'ar' ? 'إرسال عبر واتساب الآن' : 'Send via WhatsApp Now'}
                            </span>
                          </a>
                          <a
                            href={CLINIC_INFO.phones[0].href}
                            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-emerald-700/30 bg-white px-4 py-2 text-xs font-semibold text-emerald-900 hover:bg-emerald-100"
                          >
                            <Phone className="h-4 w-4" aria-hidden="true" />
                            <span>{lang === 'ar' ? 'اتصال مباشر' : 'Call Reception'}</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 10: Luxury Plum Footer */}
      <footer className="surface-royal-velvet relative overflow-hidden border-t border-white/10 pt-14 pb-24 text-white sm:pb-14">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 border-b border-white/15 pb-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <img
                src="/images/fathia-logo-white.png"
                alt={CLINIC_INFO.brandName[lang]}
                className="h-16 w-auto object-contain"
              />
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#DFCEF3]">
                {CLINIC_INFO.officialBio[lang]}
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#C6A96C]">
                {lang === 'ar' ? 'روابط العيادة' : 'Navigation'}
              </p>
              <ul className="space-y-2.5 text-sm text-[#EFE7F7]">
                <li>
                  <a href="#about" className="hover:text-white">
                    {lang === 'ar' ? 'عن العيادة' : 'About Clinic'}
                  </a>
                </li>
                <li>
                  <a href="#doctor" className="hover:text-white">
                    {lang === 'ar' ? 'د. فتحية العواضي' : 'Dr. Fathia Al-Awadhi'}
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white">
                    {lang === 'ar' ? 'الخدمات الطبية والتجميلية' : 'Services'}
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-white">
                    {lang === 'ar' ? 'مساحة العيادة' : 'Clinic Space'}
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white">
                    {lang === 'ar' ? 'الموقع والتواصل' : 'Contact & Map'}
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#C6A96C]">
                {lang === 'ar' ? 'العنوان وأرقام التواصل' : 'Address & Direct Lines'}
              </p>
              <p className="text-sm leading-relaxed text-[#EFE7F7]">
                {CLINIC_INFO.address[lang]}
              </p>
              <div className="mt-4 space-y-1.5 text-sm tabular-nums" dir="ltr">
                <a
                  href={CLINIC_INFO.phones[0].href}
                  className="block font-medium text-white hover:text-[#C6A96C]"
                >
                  {CLINIC_INFO.phones[0].display}
                </a>
                <a
                  href={CLINIC_INFO.phones[1].href}
                  className="block font-medium text-white hover:text-[#C6A96C]"
                >
                  {CLINIC_INFO.phones[1].display}
                </a>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <a
                  href={CLINIC_INFO.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white hover:bg-white/20"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={CLINIC_INFO.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white hover:bg-white/20"
                >
                  <Facebook className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-3 text-xs text-[#CBB8E0] sm:flex-row">
            <p>
              © {new Date().getFullYear()} {CLINIC_INFO.brandName[lang]}
            </p>
            <p>{CLINIC_INFO.specialty[lang]}</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp & Direct Call Quick Actions (Compact, <=15% Mobile Cap) */}
      <div className="fixed bottom-3 end-3 z-40 flex items-center gap-2 sm:bottom-5 sm:end-5">
        <a
          href={CLINIC_INFO.phones[0].href}
          aria-label={lang === 'ar' ? 'اتصال هاتفي بالعيادة' : 'Call Clinic'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#8365A3]/35 bg-white/95 text-[#5A3E7A] shadow-lg ring-2 ring-white/80 backdrop-blur-md transition-transform hover:scale-105"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
        </a>
        <a
          href={CLINIC_INFO.phones[0].whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={lang === 'ar' ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#6B4C8C] px-4 py-2.5 text-xs font-semibold text-white shadow-xl ring-2 ring-white/85 transition-transform hover:scale-105 hover:bg-[#573B75]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">
            {lang === 'ar' ? 'واتساب العيادة' : 'WhatsApp'}
          </span>
        </a>
      </div>
    </>
  );
}
