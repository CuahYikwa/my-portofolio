import { useState } from 'react';
import { motion } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';

export default function Process() {
  const [activeStep, setActiveStep] = useState('01');

  return (
    <section
      id="proses"
      className="py-20 sm:py-24 bg-[#F8FAFC] dark:bg-[#080B12] border-b border-slate-200/80 dark:border-slate-800/80"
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
            ALUR KERJA
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
            Proses Pengerjaan Terstruktur
          </h2>
          <p className="text-base text-slate-600 dark:text-[#94A3B8] leading-relaxed">
            Setiap proyek dikerjakan melalui enam tahapan yang transparan agar hasil akhir sesuai
            dengan kebutuhan dan target waktu Anda.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {siteConfig.processSteps.map((step, index) => {
            const isSelected = activeStep === step.number;
            return (
              <motion.button
                key={step.number}
                type="button"
                onClick={() => setActiveStep(step.number)}
                onMouseEnter={() => setActiveStep(step.number)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.45,
                  delay: (index % 3) * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                aria-pressed={isSelected}
                className={`text-left p-6 rounded-2xl border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${
                  isSelected
                    ? 'border-[#2563EB] dark:border-[#3B82F6] bg-white dark:bg-[#101521] shadow-md shadow-slate-900/5 dark:shadow-black/30 -translate-y-0.5'
                    : 'border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-[#101521]/70 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`font-mono text-sm font-bold tabular-nums ${
                      isSelected
                        ? 'text-[#2563EB] dark:text-[#3B82F6]'
                        : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {step.number}
                  </span>
                  <span
                    className={`h-[2px] transition-all duration-300 rounded-full ${
                      isSelected
                        ? 'w-10 bg-[#2563EB] dark:bg-[#3B82F6]'
                        : 'w-5 bg-slate-200 dark:bg-slate-800'
                    }`}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="font-display text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC] mb-2">
                  {step.number}. {step.title}
                </h3>

                <p className="text-sm text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                  {step.description}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
