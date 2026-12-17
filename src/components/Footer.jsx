import { MapPin, MessageCircle } from 'lucide-react';
import { servicesData } from '../data/services';
import { siteConfig } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../utils/siteLogic';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsappDisplay,
    siteConfig.contact.defaultWhatsAppMessage
  );

  return (
    <footer className="bg-white dark:bg-[#080B12] text-slate-600 dark:text-[#94A3B8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-200 dark:border-slate-800">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#beranda"
              className="inline-block font-display text-2xl font-bold tracking-tight"
            >
              <span className="text-[#0F172A] dark:text-[#F8FAFC]">{siteConfig.brand.prefix}</span>
              <span className="text-[#2563EB] dark:text-[#3B82F6]">{siteConfig.brand.suffix}</span>
            </a>
            <p className="text-sm leading-relaxed max-w-sm">
              Layanan pengembangan website, sistem informasi, dashboard administrasi, dan solusi
              teknologi digital di Wamena, Papua Pegunungan.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <MapPin className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#3B82F6] shrink-0" />
              <span>{siteConfig.brand.location}</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-mono tracking-widest text-[#0F172A] dark:text-[#F8FAFC] font-semibold">
              NAVIGASI
            </h3>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="hover:text-[#2563EB] dark:hover:text-[#3B82F6] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-mono tracking-widest text-[#0F172A] dark:text-[#F8FAFC] font-semibold">
              LAYANAN
            </h3>
            <ul className="space-y-2.5 text-sm">
              {servicesData.map((srv) => (
                <li key={srv.id}>
                  <a
                    href="#layanan"
                    className="hover:text-[#2563EB] dark:hover:text-[#3B82F6] transition-colors"
                  >
                    {srv.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-mono tracking-widest text-[#0F172A] dark:text-[#F8FAFC] font-semibold">
              KONTAK LANGSUNG
            </h3>
            <p className="text-sm leading-relaxed">
              Siap membantu kebutuhan digital Anda melalui konsultasi langsung.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#2563EB] dark:bg-[#3B82F6] text-white text-xs sm:text-sm font-semibold hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>WhatsApp: {siteConfig.contact.whatsappDisplay}</span>
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>
            &copy; {currentYear} {siteConfig.brand.fullName}. All rights reserved.
          </p>
          <p>Designed &amp; Developed by CuahD3v.</p>
        </div>
      </div>
    </footer>
  );
}
