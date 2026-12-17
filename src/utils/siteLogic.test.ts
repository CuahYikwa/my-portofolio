import test from 'node:test';
import assert from 'node:assert/strict';
import {
  resolveInitialTheme,
  filterPortfolioItems,
  normalizeWhatsAppNumber,
  buildWhatsAppUrl,
  validateContactForm,
  buildConsultMessage,
} from './siteLogic';

test('resolveInitialTheme prioritizes saved preference and falls back to system preference', () => {
  assert.equal(resolveInitialTheme('light', true), 'light');
  assert.equal(resolveInitialTheme('dark', false), 'dark');
  assert.equal(resolveInitialTheme(null, true), 'dark');
  assert.equal(resolveInitialTheme(undefined, false), 'light');
  assert.equal(resolveInitialTheme('invalid', true), 'dark');
});

test('filterPortfolioItems returns all items for Semua and filters accurately by category', () => {
  const sample = [
    { id: '1', category: 'Website' as const },
    { id: '2', category: 'Dashboard' as const },
    { id: '3', category: 'Sistem Informasi' as const },
    { id: '4', category: 'UI/UX' as const },
  ];

  assert.equal(filterPortfolioItems(sample, 'Semua').length, 4);
  assert.deepEqual(
    filterPortfolioItems(sample, 'Dashboard').map((item) => item.id),
    ['2']
  );
  assert.deepEqual(
    filterPortfolioItems(sample, 'Sistem Informasi').map((item) => item.id),
    ['3']
  );
});

test('normalizeWhatsAppNumber and buildWhatsAppUrl format Indonesian numbers correctly', () => {
  assert.equal(normalizeWhatsAppNumber('082197649748'), '6282197649748');
  assert.equal(normalizeWhatsAppNumber('+62 821-9764-9748'), '6282197649748');

  const url = buildWhatsAppUrl('082197649748', 'Halo CuahD3v');
  assert.equal(url, 'https://wa.me/6282197649748?text=Halo%20CuahD3v');
});

test('validateContactForm catches empty/invalid fields and accepts valid input', () => {
  const invalid = validateContactForm({
    name: 'A',
    contact: '123',
    service: '',
    message: 'singkat',
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.contact);
  assert.ok(invalid.errors.service);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Yosua Yikwa',
    contact: '082197649748',
    service: 'Pembuatan Dashboard Administrasi',
    message: 'Saya membutuhkan dashboard pengelolaan data siswa di Wamena.',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildConsultMessage produces formatted consultation message', () => {
  const msg = buildConsultMessage({
    name: 'Budi',
    contact: 'budi@example.com',
    service: 'Pembuatan Website Tugas Akhir',
    message: 'Butuh konsultasi sistem informasi perpustakaan.',
  });
  assert.ok(msg.includes('Nama: Budi'));
  assert.ok(msg.includes('Layanan: Pembuatan Website Tugas Akhir'));
});
