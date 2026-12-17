import { motion } from 'framer-motion';
import { Code2, Database, GitBranch } from 'lucide-react';
import { skillCategories } from '../data/skills';

const categoryIcons = {
  frontend: Code2,
  'backend-db': Database,
  workflow: GitBranch,
};

export default function Skills() {
  return (
    <section
      id="keahlian"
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
            KEAHLIAN TEKNOLOGI
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
            Teknologi yang Dikuasai & Dipelajari
          </h2>
          <p className="text-base text-slate-600 dark:text-[#94A3B8] leading-relaxed">
            Kombinasi teknologi frontend, pengembangan sistem informasi backend, basis data
            relasional, dan perangkat kontrol versi untuk menghasilkan aplikasi web yang andal.
          </p>
        </motion.div>

        <div className="space-y-10">
          {skillCategories.map((category, catIdx) => {
            const CategoryIcon = categoryIcons[category.id] || Code2;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.5,
                  delay: catIdx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
                  <div className="flex items-center gap-2.5">
                    <CategoryIcon className="w-4 h-4 text-[#2563EB] dark:text-[#3B82F6]" />
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                      {category.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-[#94A3B8]">
                    {category.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {category.items.map((skill, idx) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{
                        duration: 0.38,
                        delay: idx * 0.04,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="group flex items-center gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#101521] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/60 dark:hover:border-[#3B82F6]/60"
                    >
                      <div className="w-11 h-11 rounded-lg border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#080B12] flex items-center justify-center font-mono text-xs font-bold text-[#2563EB] dark:text-[#3B82F6] shrink-0 transition-colors group-hover:bg-[#2563EB] group-hover:text-white dark:group-hover:bg-[#3B82F6]">
                        {skill.code}
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                          {skill.name}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-[#94A3B8] truncate">
                          {skill.role}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
