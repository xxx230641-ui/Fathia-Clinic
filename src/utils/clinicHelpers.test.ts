import test from 'node:test';
import assert from 'node:assert/strict';
import { CLINIC_SERVICES } from '../data/clinicData';
import {
  buildWhatsAppBookingUrl,
  filterServicesByCategory,
  getDocumentDirection,
  validateConsultationForm,
} from './clinicHelpers';

test('filterServicesByCategory returns all services for all and filters accurately', () => {
  assert.equal(filterServicesByCategory(CLINIC_SERVICES, 'all').length, CLINIC_SERVICES.length);
  const medical = filterServicesByCategory(CLINIC_SERVICES, 'medical');
  assert.ok(medical.length > 0);
  assert.ok(medical.every((s) => s.category === 'medical'));

  const cosmetic = filterServicesByCategory(CLINIC_SERVICES, 'cosmetic');
  assert.ok(cosmetic.length > 0);
  assert.ok(cosmetic.every((s) => s.category === 'cosmetic'));

  const hair = filterServicesByCategory(CLINIC_SERVICES, 'hair');
  assert.equal(hair.length, 1);
  assert.equal(hair[0].id, 'hair-nail-care');
});

test('validateConsultationForm enforces non-empty name and valid phone digits', () => {
  const empty = validateConsultationForm({
    fullName: ' ',
    phone: '123',
    serviceId: 'laser-therapy',
    notes: '',
  });
  assert.equal(empty.valid, false);
  assert.equal(empty.errors.fullName, true);
  assert.equal(empty.errors.phone, true);

  const valid = validateConsultationForm({
    fullName: 'سارة محمد',
    phone: '+967 776 353 530',
    serviceId: 'laser-therapy',
    notes: 'استشارة مسائية',
  });
  assert.equal(valid.valid, true);
  assert.equal(valid.errors.fullName, false);
  assert.equal(valid.errors.phone, false);
});

test('buildWhatsAppBookingUrl targets verified clinic WhatsApp number and includes bilingual payload', () => {
  const arUrl = buildWhatsAppBookingUrl(
    {
      fullName: 'أمل علي',
      phone: '776353530',
      serviceId: 'prp-meso-biofiller',
      notes: 'موعد صباحي',
    },
    'ar'
  );
  assert.ok(arUrl.startsWith('https://wa.me/967776353530?text='));
  assert.ok(decodeURIComponent(arUrl).includes('أمل علي'));
  assert.ok(decodeURIComponent(arUrl).includes('البلازما والميزوثيرابي والبايو فيلر'));

  const enUrl = buildWhatsAppBookingUrl(
    {
      fullName: 'Amal Ali',
      phone: '776353530',
      serviceId: 'laser-therapy',
      notes: '',
    },
    'en'
  );
  assert.ok(decodeURIComponent(enUrl).includes('Medical & Aesthetic Laser Therapy'));
});

test('getDocumentDirection maps ar to rtl and en to ltr', () => {
  assert.equal(getDocumentDirection('ar'), 'rtl');
  assert.equal(getDocumentDirection('en'), 'ltr');
});
