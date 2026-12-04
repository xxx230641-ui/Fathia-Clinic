import {
  CLINIC_INFO,
  CLINIC_SERVICES,
  ClinicService,
  Language,
  ServiceCategory,
} from '../data/clinicData';

export interface ConsultationFormInput {
  fullName: string;
  phone: string;
  serviceId: string;
  notes: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: {
    fullName?: boolean;
    phone?: boolean;
  };
}

export function filterServicesByCategory(
  services: ClinicService[],
  category: ServiceCategory
): ClinicService[] {
  if (category === 'all') {
    return services;
  }
  return services.filter((service) => service.category === category);
}

export function normalizePhoneDigits(phone: string): string {
  return phone.replace(/[^\d+]/g, '').trim();
}

export function validateConsultationForm(
  input: ConsultationFormInput
): ValidationResult {
  const nameValid = input.fullName.trim().length >= 2;
  const digits = input.phone.replace(/\D/g, '');
  const phoneValid = digits.length >= 7 && digits.length <= 15;

  return {
    valid: nameValid && phoneValid,
    errors: {
      fullName: !nameValid,
      phone: !phoneValid,
    },
  };
}

export function buildWhatsAppBookingUrl(
  input: ConsultationFormInput,
  lang: Language,
  services: ClinicService[] = CLINIC_SERVICES
): string {
  const selectedService = services.find((s) => s.id === input.serviceId);
  const serviceTitle = selectedService
    ? selectedService.title[lang]
    : lang === 'ar'
      ? 'استشارة جلدية وتجميلية'
      : 'Dermatology & Cosmetic Consultation';

  const lines =
    lang === 'ar'
      ? [
          `مرحباً عيادة د. فتحية العواضي،`,
          `أرغب بحجز موعد استشارة.`,
          `الاسم: ${input.fullName.trim()}`,
          `رقم الهاتف: ${input.phone.trim()}`,
          `الخدمة المطلوبة: ${serviceTitle}`,
          input.notes.trim() ? `ملاحظات: ${input.notes.trim()}` : '',
        ].filter(Boolean)
      : [
          `Hello Fathia Clinic,`,
          `I would like to request a consultation appointment.`,
          `Name: ${input.fullName.trim()}`,
          `Phone: ${input.phone.trim()}`,
          `Service: ${serviceTitle}`,
          input.notes.trim() ? `Notes: ${input.notes.trim()}` : '',
        ].filter(Boolean);

  const encoded = encodeURIComponent(lines.join('\n'));
  return `${CLINIC_INFO.phones[0].whatsappHref}?text=${encoded}`;
}

export function getDocumentDirection(lang: Language): 'rtl' | 'ltr' {
  return lang === 'ar' ? 'rtl' : 'ltr';
}
