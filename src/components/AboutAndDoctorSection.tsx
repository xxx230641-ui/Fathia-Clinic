import React from 'react';
import { CLINIC_INFO, Language } from '../data/clinicData';
import { FourPetalMotif, SectionBackdrop } from './ArtisticAtmosphere';
import { Reveal } from './Reveal';

interface AboutAndDoctorSectionProps {
  lang: Language;
}

export function AboutAndDoctorSection({ lang }: AboutAndDoctorSectionProps) {
  const clinicalPillars =
    lang === 'ar'
      ? [
          'الأمراض الجلدية السريرية ومشاكل البشرة',
          'التجميل غير الجراحي والعلاج بالليزر',
          'صحة الشعر وفروة الرأس والأظافر',
          'جلدية الأطفال والحوامل والعناية بالجروح',
        ]
      : [
          'Clinical dermatology & skin conditions',
          'Aesthetic care & laser therapy',
          'Hair, scalp & nail health',
          'Pediatric, pregnancy & wound dermatology',
        ];

  return (
    <>
      {/* Section 3: About FATHIA CLINIC */}
      <section
        id="about"
        className="surface-soft-silk relative overflow-hidden py-16 sm:py-24"
      >
        <SectionBackdrop variant="silk" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Official Brand Card Composition */}
            <Reveal className="lg:col-span-5">
              <div className="relative mx-auto max-w-md">
                <div className="surface-brand-plum relative overflow-hidden rounded-3xl p-8 shadow-2xl shadow-[#8365A3]/25 sm:p-10">
                  <svg
                    viewBox="0 0 400 400"
                    fill="none"
                    className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
                    aria-hidden="true"
                  >
                    <circle
                      cx="200"
                      cy="200"
                      r="165"
                      stroke="rgba(255,255,255,0.45)"
                      strokeWidth="0.9"
                    />
                    <circle
                      cx="200"
                      cy="200"
                      r="130"
                      stroke="rgba(198,169,108,0.65)"
                      strokeWidth="0.9"
                      strokeDasharray="4 6"
                    />
                  </svg>

                  <div className="relative flex flex-col items-center text-center text-white">
                    <img
                      src="/images/fathia-logo-card.png"
                      alt="FATHIA CLINIC Official Brand Identity"
                      className="w-full max-w-[290px] rounded-2xl object-contain shadow-lg"
                    />
                    <div className="mt-6 h-px w-20 bg-white/30" aria-hidden="true" />
                    <p className="mt-4 text-sm font-medium text-[#F5EFFB]">
                      {CLINIC_INFO.brandName[lang]}
                    </p>
                    <p className="mt-1 text-xs text-white/80">
                      {lang === 'ar'
                        ? 'عناية طبية وتجميلية متكاملة · صنعاء'
                        : "Integrated Medical & Aesthetic Care · Sana'a"}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Editorial Narrative */}
            <Reveal delay={0.12} className="lg:col-span-7">
              <div className="space-y-6">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#6B4C8C] sm:text-sm">
                  <FourPetalMotif className="h-4 w-4 text-[#8365A3]" />
                  <span>{lang === 'ar' ? 'عن العيادة' : 'About Fathia Clinic'}</span>
                </div>

                <h2 className="font-editorial text-balance text-3xl font-bold leading-snug text-[#211630] sm:text-4xl lg:text-[2.6rem]">
                  {lang === 'ar'
                    ? 'هوية طبية وتجميلية تجمع بين الدقة السريرية والرفاهية الهادئة'
                    : 'A Clinical & Aesthetic Identity Built on Precision and Calm Care'}
                </h2>

                <p className="text-base leading-relaxed text-[#4C3F5E] sm:text-lg">
                  {lang === 'ar'
                    ? 'في عيادة د. فتحية العواضي، تبدأ كل رحلة علاجية أو تجميلية بفهم عميق لصحة الجلد والشعر. صُممت العيادة لتكون مساحة مريحة وخاصة تجمع بين الاستشارة الطبية المتخصصة في الأمراض الجلدية وأساليب التجميل والعلاج بالليزر الحديثة.'
                    : 'At Fathia Clinic, every medical or aesthetic journey begins with an attentive understanding of skin and hair health. The clinic brings together specialized clinical dermatology with modern cosmetic and laser care in a calm, respectful environment.'}
                </p>

                <div className="grid gap-4 border-t border-[#8365A3]/20 pt-6 sm:grid-cols-2">
                  <div className="glass-lavender rounded-2xl p-5">
                    <h3 className="font-editorial text-xl font-bold text-[#2B1D3D]">
                      {lang === 'ar' ? 'العناية الطبية' : 'Clinical Dermatology'}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#524564]">
                      {lang === 'ar'
                        ? 'تشخيص وعلاج مختلف الأمراض الجلدية للبالغين والأطفال والحوامل وفق متابعة استشارية دقيقة.'
                        : 'Diagnosis and medical treatment for adult, pediatric, and pregnancy dermatological conditions.'}
                    </p>
                  </div>

                  <div className="glass-lavender rounded-2xl p-5">
                    <h3 className="font-editorial text-xl font-bold text-[#2B1D3D]">
                      {lang === 'ar' ? 'الطب التجميلي والليزر' : 'Aesthetic & Laser Care'}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#524564]">
                      {lang === 'ar'
                        ? 'جلسات الليزر الطبي والتجميلي، البلازما، الميزوثيرابي، والبايو فيلر بأسلوب متوازن يبرز النضارة الطبيعية.'
                        : 'Medical and cosmetic laser sessions, PRP, mesotherapy, and bio-filler calibrated for natural-looking vitality.'}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 4: Dr. Fathia Al-Awadhi Profile */}
      <section
        id="doctor"
        className="surface-royal-velvet relative overflow-hidden py-16 text-white sm:py-24"
      >
        <SectionBackdrop variant="dark" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Editorial Bio */}
            <Reveal className="lg:col-span-7">
              <div className="space-y-6">
                <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-[#DFCEF3] sm:text-sm">
                  <FourPetalMotif className="h-4 w-4 text-[#C6A96C]" />
                  <span>{lang === 'ar' ? 'الطبيبة الاستشارية' : 'Consultant Profile'}</span>
                </div>

                <h2 className="font-editorial text-balance text-3xl font-bold leading-snug text-white sm:text-4xl lg:text-[2.75rem]">
                  {CLINIC_INFO.doctorName[lang]}
                </h2>

                <p className="text-base font-medium text-[#E8DAF7] sm:text-lg">
                  {CLINIC_INFO.specialty[lang]}
                </p>

                <p className="max-w-2xl text-base leading-relaxed text-[#D8CAE8]">
                  {lang === 'ar'
                    ? 'تُشرف الدكتورة فتحية جازم العواضي بشكل مباشر على تقييم الحالات الجلدية والتجميلية في العيادة، مع التركيز على وضع خطط علاجية واضحة تراعي صحة البشرة والشعر والأظافر على المدى الطويل.'
                    : 'Dr. Fathia Jazem Al-Awadhi directly leads clinical consultations and cosmetic procedures at the clinic, focusing on clear, individualized treatment plans that prioritize long-term skin, hair, and nail health.'}
                </p>

                <div className="border-t border-white/15 pt-6">
                  <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#C6A96C]">
                    {lang === 'ar' ? 'نطاق الممارسة السريرية والتجميلية' : 'Scope of Clinical & Aesthetic Practice'}
                  </p>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {clinicalPillars.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-3 text-sm text-[#EFE7F7]"
                      >
                        <FourPetalMotif className="h-3.5 w-3.5 shrink-0 text-[#C6A96C]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            {/* Bespoke Architectural Monogram Composition (No fabricated/AI portrait) */}
            <Reveal delay={0.15} className="lg:col-span-5">
              <div className="glass-royal relative overflow-hidden rounded-3xl p-8 sm:p-10">
                <div className="relative flex flex-col items-center text-center">
                  <div className="relative mb-6 flex h-36 w-36 items-center justify-center rounded-full border border-[#C6A96C]/40 bg-[#8365A3]/30 shadow-inner">
                    <svg
                      viewBox="0 0 120 120"
                      fill="none"
                      className="absolute inset-0 h-full w-full"
                      aria-hidden="true"
                    >
                      <circle
                        cx="60"
                        cy="60"
                        r="54"
                        stroke="rgba(255,255,255,0.2)"
                        strokeDasharray="3 5"
                      />
                    </svg>
                    <FourPetalMotif className="h-14 w-14 text-[#EDE1F9]" />
                  </div>

                  <p className="font-editorial text-2xl font-bold text-white">
                    {CLINIC_INFO.doctorName[lang]}
                  </p>
                  <p className="mt-2 text-sm text-[#DFCEF3]">
                    {CLINIC_INFO.specialty[lang]}
                  </p>

                  <div className="my-6 h-px w-full bg-white/15" aria-hidden="true" />

                  <div className="w-full space-y-3 text-start text-sm text-[#E5D7F6]">
                    <div className="flex items-start justify-between gap-4">
                      <span className="text-white/65">
                        {lang === 'ar' ? 'العيادة' : 'Practice'}
                      </span>
                      <span className="font-medium text-white">
                        {CLINIC_INFO.brandName[lang]}
                      </span>
                    </div>
                    <div className="flex items-start justify-between gap-4">
                      <span className="text-white/65">
                        {lang === 'ar' ? 'المقر' : 'Location'}
                      </span>
                      <span className="font-medium text-white text-end">
                        {lang === 'ar' ? 'صنعاء — شارع الزبيري' : "Sana'a — Al-Zubairi St."}
                      </span>
                    </div>
                    <div className="flex items-start justify-between gap-4">
                      <span className="text-white/65">
                        {lang === 'ar' ? 'الحجز' : 'Appointments'}
                      </span>
                      <span dir="ltr" className="font-medium tabular-nums text-[#C6A96C]">
                        +967 776 353 530
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
