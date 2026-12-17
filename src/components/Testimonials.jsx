import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export default function Testimonials() {
  return (
    <section
      id="testimoni"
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
            TESTIMONI
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
            Ulasan Pengguna Layanan
          </h2>
          <p className="text-base text-slate-600 dark:text-[#94A3B8] leading-relaxed">
            Bagian ini disiapkan menggunakan template testimoni agar mudah diperbarui dengan ulasan
            asli dari klien setelah proyek selesai.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {siteConfig.testimonials.map((item, index) => (
            <motion.blockquote
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#101521] space-y-6"
            >
              <div className="space-y-4">
                <Quote className="w-6 h-6 text-[#2563EB]/70 dark:text-[#3B82F6]/70" />
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {item.quote}
                </p>
              </div>

              <footer className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80">
                <div className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                  {item.author}
                </div>
                <div className="text-xs text-slate-500 dark:text-[#94A3B8] mt-0.5">
                  {item.role} · {item.project}
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
