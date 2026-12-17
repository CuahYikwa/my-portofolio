import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { servicesData } from '../data/services';
import { siteConfig } from '../data/siteConfig';
import {
  buildConsultMessage,
  buildWhatsAppUrl,
  validateContactForm,
} from '../utils/siteLogic';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    contact: '',
    service: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [copied, setCopied] = useState(false);
  const [preparedWhatsApp, setPreparedWhatsApp] = useState(null);

  const directWhatsAppUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsappDisplay,
    siteConfig.contact.defaultWhatsAppMessage
  );

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contact.whatsappDisplay);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback clipboard copy for restricted contexts
      const textArea = document.createElement('textarea');
      textArea.value = siteConfig.contact.whatsappDisplay;
      textArea.style.position = 'fixed';
      textArea.style.opacity = '0';
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      } finally {
        document.body.removeChild(textArea);
      }
    }
  };

  const handleChange = (field, value) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (preparedWhatsApp) {
      setPreparedWhatsApp(null);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validation = validateContactForm(formState);
    if (!validation.isValid) {
      setErrors(validation.errors);
      setPreparedWhatsApp(null);
      return;
    }

    const composedMessage = buildConsultMessage(formState);
    const url = buildWhatsAppUrl(siteConfig.contact.whatsappDisplay, composedMessage);
    setErrors({});
    setPreparedWhatsApp({
      url,
      preview: composedMessage,
    });
  };

  return (
    <section
      id="kontak"
      className="py-20 sm:py-24 bg-[#F8FAFC] dark:bg-[#080B12] border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Contact Info & Direct WhatsApp */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-7"
          >
            <div className="space-y-3">
              <span className="text-xs font-mono tracking-widest text-[#2563EB] dark:text-[#3B82F6] font-medium">
                HUBUNGI SAYA
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                Ada Ide atau Proyek yang Ingin Dibangun?
              </h2>
              <p className="text-base text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                Diskusikan kebutuhan website, sistem informasi, tugas akademik, maupun solusi
                teknologi Anda bersama CuahD3v.
              </p>
            </div>

            <div className="space-y-4">
              <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101521] space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#2563EB]/10 dark:bg-[#3B82F6]/15 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-[#2563EB] dark:text-[#3B82F6]" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-slate-500 dark:text-[#94A3B8]">
                      WHATSAPP
                    </div>
                    <div className="text-base font-bold font-mono tabular-nums text-[#0F172A] dark:text-[#F8FAFC] mt-0.5">
                      {siteConfig.contact.whatsappDisplay}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#2563EB] dark:bg-[#3B82F6] text-white text-sm font-semibold hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>Hubungi WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-[#F8FAFC] dark:bg-[#080B12] text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC] hover:border-[#2563EB] dark:hover:border-[#3B82F6] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        <span>Nomor Disalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Salin Nomor WhatsApp</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101521] flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#8B5CF6]/10 dark:bg-[#8B5CF6]/15 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#7C3AED] dark:text-[#8B5CF6]" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-500 dark:text-[#94A3B8]">LOKASI</div>
                  <div className="text-sm sm:text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC] mt-0.5">
                    {siteConfig.brand.fullLocation}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Frontend Contact Form that composes WhatsApp message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101521] space-y-5"
            >
              <div className="space-y-1">
                <h3 className="font-display text-xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                  Susun Pesan Konsultasi
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-[#94A3B8]">
                  Isi formulir singkat di bawah ini untuk menyusun pesan terstruktur dan
                  melanjutkan langsung ke WhatsApp CuahD3v.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={formState.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Contoh: Yosua Yikwa"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-[#F8FAFC] dark:bg-[#080B12] text-sm text-[#0F172A] dark:text-[#F8FAFC] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent"
                  />
                  {errors.name && (
                    <p role="alert" className="text-xs text-rose-600 dark:text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-info"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Nomor WhatsApp atau Email
                  </label>
                  <input
                    id="contact-info"
                    type="text"
                    value={formState.contact}
                    onChange={(e) => handleChange('contact', e.target.value)}
                    placeholder="0821xxxx atau nama@email.com"
                    aria-invalid={Boolean(errors.contact)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-[#F8FAFC] dark:bg-[#080B12] text-sm text-[#0F172A] dark:text-[#F8FAFC] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent"
                  />
                  {errors.contact && (
                    <p role="alert" className="text-xs text-rose-600 dark:text-rose-400">
                      {errors.contact}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-service"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Pilih Layanan
                </label>
                <select
                  id="contact-service"
                  value={formState.service}
                  onChange={(e) => handleChange('service', e.target.value)}
                  aria-invalid={Boolean(errors.service)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-[#F8FAFC] dark:bg-[#080B12] text-sm text-[#0F172A] dark:text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent"
                >
                  <option value="">-- Pilih layanan yang dibutuhkan --</option>
                  {servicesData.map((srv) => (
                    <option key={srv.id} value={srv.title}>
                      {srv.title}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p role="alert" className="text-xs text-rose-600 dark:text-rose-400">
                    {errors.service}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Detail Kebutuhan Proyek / Pertanyaan
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={formState.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Ceritakan singkat kebutuhan website, sistem informasi, atau layanan teknis Anda..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-[#F8FAFC] dark:bg-[#080B12] text-sm text-[#0F172A] dark:text-[#F8FAFC] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent resize-y"
                />
                {errors.message && (
                  <p role="alert" className="text-xs text-rose-600 dark:text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#2563EB] dark:bg-[#3B82F6] text-white text-sm font-semibold hover:bg-[#1D4ED8] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#3B82F6]"
              >
                <Send className="w-4 h-4" />
                <span>Siapkan Pesan WhatsApp</span>
              </button>

              {preparedWhatsApp && (
                <div
                  role="status"
                  className="p-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                      Pesan WhatsApp siap dikirim
                    </span>
                  </div>
                  <pre className="text-xs font-mono whitespace-pre-wrap text-slate-700 dark:text-slate-200 bg-white/80 dark:bg-[#080B12]/80 p-3 rounded-lg border border-slate-200 dark:border-slate-800">
                    {preparedWhatsApp.preview}
                  </pre>
                  <a
                    href={preparedWhatsApp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Buka WhatsApp Sekarang</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
