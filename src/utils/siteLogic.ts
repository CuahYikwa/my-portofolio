export type ThemeMode = 'dark' | 'light';

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'Website' | 'Dashboard' | 'Sistem Informasi' | 'UI/UX';
  summary: string;
  description: string;
  technologies: string[];
  image: string;
  year: string;
  clientType: string;
  highlights: string[];
  isTemplateSample?: boolean;
}

export interface ContactFormInput {
  name: string;
  contact: string;
  service: string;
  message: string;
}

export interface ContactValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export function resolveInitialTheme(
  savedTheme: string | null | undefined,
  prefersDark: boolean
): ThemeMode {
  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme;
  }
  return prefersDark ? 'dark' : 'light';
}

export function filterPortfolioItems<T extends Pick<PortfolioItem, 'category'>>(
  items: T[],
  activeCategory: string
): T[] {
  if (!activeCategory || activeCategory === 'Semua') {
    return items;
  }
  return items.filter((item) => item.category === activeCategory);
}

export function normalizeWhatsAppNumber(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('0')) {
    return `62${digits.slice(1)}`;
  }
  if (digits.startsWith('62')) {
    return digits;
  }
  return digits;
}

export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  const normalized = normalizeWhatsAppNumber(phoneNumber);
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${normalized}?text=${encoded}`;
}

export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};
  const name = input.name.trim();
  const contact = input.contact.trim();
  const service = input.service.trim();
  const message = input.message.trim();

  if (name.length < 2) {
    errors.name = 'Nama lengkap minimal 2 karakter.';
  }

  if (contact.length < 6) {
    errors.contact = 'Masukkan nomor WhatsApp atau email yang valid.';
  } else {
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
    const digitsCount = contact.replace(/\D/g, '').length;
    const isPhone = /^[+\d\s()-]+$/.test(contact) && digitsCount >= 9;
    if (!isEmail && !isPhone) {
      errors.contact = 'Format harus berupa nomor WhatsApp aktif atau alamat email yang valid.';
    }
  }

  if (!service) {
    errors.service = 'Pilih jenis layanan yang dibutuhkan.';
  }

  if (message.length < 10) {
    errors.message = 'Jelaskan kebutuhan Anda minimal 10 karakter agar mudah dipahami.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildConsultMessage(input: ContactFormInput): string {
  return [
    'Halo CuahD3v, saya ingin berkonsultasi mengenai layanan yang tersedia.',
    '',
    `Nama: ${input.name.trim()}`,
    `Kontak: ${input.contact.trim()}`,
    `Layanan: ${input.service.trim()}`,
    `Detail Kebutuhan: ${input.message.trim()}`,
  ].join('\n');
}
