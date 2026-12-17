import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Eye, Layers, MessageCircle, X } from 'lucide-react';
import { portfolioCategories, portfolioData } from '../data/portfolio';
import { siteConfig } from '../data/siteConfig';
import { buildWhatsAppUrl, filterPortfolioItems } from '../utils/siteLogic';

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [selectedProject, setSelectedProject] = useState(null);
  const [failedImages, setFailedImages] = useState({});

  const filteredProjects = filterPortfolioItems(portfolioData, activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const markImageFailed = (id) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="portofolio"
      className="py-20 sm:py-24 bg-[#F8FAFC] dark:bg-[#080B12] border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl space-y-3"
          >
            <span className="text-xs font-mono tracking-widest text-[#2563EB] dark:text-[#3B82F6] font-medium">
              PORTOFOLIO
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
              Hasil Pekerjaan & Studi Kasus Konsep
            </h2>
            <p className="text-base text-slate-600 dark:text-[#94A3B8] leading-relaxed">
              Kumpulan sampel rancangan website, dashboard administrasi, dan sistem informasi yang
              dapat disesuaikan dengan kebutuhan proyek Anda.
            </p>
          </motion.div>

          {/* Interactive Filter Controls */}
          <div
            role="group"
            aria-label="Filter Kategori Portofolio"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101521] self-start lg:self-auto"
          >
            {portfolioCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isActive}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${
                    isActive
                      ? 'bg-[#2563EB] dark:bg-[#3B82F6] text-white'
                      : 'text-slate-600 dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101521] transition-all duration-200 hover:-translate-y-1 hover:border-[#2563EB]/60 dark:hover:border-[#3B82F6]/60 hover:shadow-xl hover:shadow-slate-900/5 dark:hover:shadow-black/35"
              >
                {/* Image Preview with Reveal & Hover Zoom */}
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-[#0B0F19]">
                  {!failedImages[project.id] ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() => markImageFailed(project.id)}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-200 to-slate-300 dark:from-[#101521] dark:to-[#080B12]">
                      <Layers className="w-8 h-8 text-[#2563EB] dark:text-[#3B82F6] mb-2" />
                      <span className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                        {project.title}
                      </span>
                    </div>
                  )}
                </div>

                {/* Card Content */}
                <div className="flex-1 flex flex-col justify-between p-6 space-y-5">
                  <div className="space-y-3">
                    {/* Unboxed Metadata */}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-[#94A3B8]">
                      <span className="font-semibold text-[#2563EB] dark:text-[#3B82F6]">
                        {project.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.clientType}</span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[#0F172A] dark:text-[#F8FAFC] leading-snug">
                      {project.title}
                    </h3>

                    <p className="text-sm text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="text-xs font-mono text-slate-600 dark:text-[#94A3B8]">
                      {project.technologies.join(' · ')}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Lihat Detail ${project.title}`}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#0F172A] dark:bg-[#F8FAFC] text-white dark:text-[#0F172A] text-xs font-semibold hover:bg-[#2563EB] dark:hover:bg-[#3B82F6] dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Lihat Detail</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101521] shadow-2xl"
            >
              <div className="relative h-52 sm:h-64 bg-slate-100 dark:bg-[#080B12]">
                {!failedImages[selectedProject.id] ? (
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Layers className="w-10 h-10 text-[#3B82F6]" />
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Tutup Detail Proyek"
                  className="absolute top-4 right-4 w-10 h-10 rounded-lg bg-black/70 text-white hover:bg-black/90 inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-[#94A3B8]">
                  <span className="font-semibold text-[#2563EB] dark:text-[#3B82F6]">
                    {selectedProject.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedProject.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedProject.clientType}</span>
                </div>

                <h3
                  id="portfolio-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-[#F8FAFC]"
                >
                  {selectedProject.title}
                </h3>

                <p className="text-sm sm:text-base text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                  {selectedProject.description}
                </p>

                <div className="space-y-2.5 pt-2">
                  <h4 className="text-xs font-mono tracking-wider text-slate-500 dark:text-slate-400">
                    POIN UTAMA ARSITEKTUR
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#2563EB] dark:text-[#3B82F6] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      TEKNOLOGI
                    </div>
                    <div className="text-xs sm:text-sm font-medium text-[#0F172A] dark:text-[#F8FAFC] mt-0.5">
                      {selectedProject.technologies.join(' · ')}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(null)}
                      className="px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                    >
                      Tutup
                    </button>
                    <a
                      href={buildWhatsAppUrl(
                        siteConfig.contact.whatsappDisplay,
                        `Halo CuahD3v, saya tertarik berdiskusi mengenai proyek serupa "${selectedProject.title}".`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#2563EB] dark:bg-[#3B82F6] text-white text-xs sm:text-sm font-semibold hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Diskusikan Proyek</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
