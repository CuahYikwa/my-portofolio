import { motion } from 'framer-motion';
import {
  Check,
  FileText,
  Globe,
  GraduationCap,
  LayoutDashboard,
  MessageCircle,
  MonitorCog,
  Wrench,
} from 'lucide-react';
import { servicesData } from '../data/services';
import { siteConfig } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../utils/siteLogic';

const iconMap = {
  GraduationCap,
  LayoutDashboard,
  FileText,
  MonitorCog,
  Wrench,
  Globe,
};

export default function Services() {
  return (
    <section
      id="layanan"
      className="py-20 sm:py-24 bg-white dark:bg-[#0B0F19] border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl space-y-3 mb-12 sm:mb-14"
        >
          <span className="text-xs font-mono tracking-widest text-[#2563EB] dark:text-[#3B82F6] font-medium">
            LAYANAN JASA
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
            Solusi Digital & Teknologi Terpadu
          </h2>
          <p className="text-base text-slate-600 dark:text-[#94A3B8] leading-relaxed">
            Layanan pengembangan website, sistem informasi, dashboard administrasi, pendampingan
            dokumen akademik, serta perawatan perangkat komputer di Wamena.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service, index) => {
            const Icon = iconMap[service.iconName] || Globe;
            const waUrl = buildWhatsAppUrl(
              siteConfig.contact.whatsappDisplay,
              service.whatsappQuery
            );

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.45,
                  delay: (index % 3) * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col justify-between p-6 sm:p-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#101521] transition-all duration-200 hover:-translate-y-1 hover:border-[#2563EB]/60 dark:hover:border-[#3B82F6]/60 hover:shadow-lg hover:shadow-slate-900/5 dark:hover:shadow-black/30"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-[#2563EB]/10 dark:bg-[#3B82F6]/15 flex items-center justify-center text-[#2563EB] dark:text-[#3B82F6] transition-transform duration-200 group-hover:scale-105">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs font-medium text-slate-400 dark:text-slate-500 tabular-nums">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#0F172A] dark:text-[#F8FAFC] leading-snug">
                    {service.title}
                  </h3>

                  <p className="text-sm text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="space-y-2 pt-2 border-t border-slate-200/80 dark:border-slate-800/80">
                    {service.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-700 dark:text-slate-300"
                      >
                        <Check className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#3B82F6] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {service.note && (
                    <p className="text-xs text-slate-600 dark:text-[#94A3B8] bg-slate-200/60 dark:bg-[#080B12]/70 rounded-lg p-3 leading-relaxed border border-slate-200 dark:border-slate-800">
                      {service.note}
                    </p>
                  )}
                </div>

                <div className="pt-6 mt-6 border-t border-slate-200/80 dark:border-slate-800/80">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B0F19] text-xs sm:text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC] hover:bg-[#2563EB] hover:border-[#2563EB] hover:text-white dark:hover:bg-[#3B82F6] dark:hover:border-[#3B82F6] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>Konsultasi WhatsApp</span>
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
