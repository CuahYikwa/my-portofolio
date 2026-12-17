import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Code2, Layers, Terminal } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../utils/siteLogic';

const headlineWords = ['Membangun', 'Ide', 'Menjadi', 'Solusi', 'Digital.'];

const typingPhrases = [
  'Sistem Informasi Tugas Akhir',
  'Dashboard Administrasi Modern',
  'Website Bisnis & Komunitas',
  'Solusi Teknologi Wamena',
];

export default function Hero() {
  const heroRef = useRef(null);
  const [imageError, setImageError] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCharCount(typingPhrases[0].length);
      return;
    }

    const currentPhrase = typingPhrases[phraseIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (charCount < currentPhrase.length) {
            setCharCount((prev) => prev + 1);
          } else {
            setTimeout(() => setIsDeleting(true), 1400);
          }
        } else {
          if (charCount > 0) {
            setCharCount((prev) => prev - 1);
          } else {
            setIsDeleting(false);
            setPhraseIndex((prev) => (prev + 1) % typingPhrases.length);
          }
        }
      },
      isDeleting ? 34 : 58
    );

    return () => clearTimeout(timeout);
  }, [charCount, isDeleting, phraseIndex]);

  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsappDisplay,
    siteConfig.contact.defaultWhatsAppMessage
  );

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="beranda"
      ref={heroRef}
      className="relative overflow-hidden bg-[#F8FAFC] dark:bg-[#080B12] border-b border-slate-200/80 dark:border-slate-800/80"
    >
      {/* Background Photo Layer (Ganti public/images/hero-bg.jpg dengan foto Anda sendiri) */}
      <motion.div
        style={{ y: bgY }}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none select-none"
      >
        {!imageError && (
          <img
            src={siteConfig.photos.heroBackground}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover object-center opacity-35 dark:opacity-35 scale-105"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#F8FAFC]/82 via-[#F8FAFC]/76 to-[#F8FAFC] dark:from-[#080B12]/78 dark:via-[#080B12]/76 dark:to-[#080B12]" />
        <div className="absolute inset-0 bg-tech-grid opacity-60 dark:opacity-45" />
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Core Typography & Actions */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3"
            >
              <span className="h-[1px] w-8 bg-[#2563EB] dark:bg-[#3B82F6]" aria-hidden="true" />
              <span className="font-mono text-xs tracking-widest text-[#2563EB] dark:text-[#3B82F6] font-medium">
                AVAILABLE FOR PROJECTS
              </span>
            </motion.div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight leading-[1.08] text-[#0F172A] dark:text-[#F8FAFC] max-w-2xl">
              {headlineWords.map((word, index) => (
                <motion.span
                  key={word + index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.08 + index * 0.07,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`inline-block mr-[0.26em] ${
                    index >= 3
                      ? 'text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] to-[#7C3AED] dark:from-[#3B82F6] dark:to-[#8B5CF6]'
                      : ''
                  }`}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg text-slate-600 dark:text-[#94A3B8] leading-relaxed max-w-xl"
            >
              Saya membantu Anda membangun website profesional, sistem informasi, dashboard
              administrasi, serta menyediakan solusi teknologi digital untuk kebutuhan akademik
              dan bisnis.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm font-medium text-slate-800 dark:text-slate-200"
            >
              Creative Developer from{' '}
              <span className="text-[#2563EB] dark:text-[#3B82F6] font-semibold">
                Wamena, Papua Pegunungan.
              </span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.56, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <button
                type="button"
                onClick={() => scrollToSection('portofolio')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#2563EB] dark:bg-[#3B82F6] text-white text-sm font-semibold hover:bg-[#1D4ED8] dark:hover:bg-[#2563EB] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#3B82F6]"
              >
                <span>Lihat Portofolio</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white/85 dark:bg-[#101521]/85 text-[#0F172A] dark:text-[#F8FAFC] text-sm font-semibold hover:border-[#2563EB] dark:hover:border-[#3B82F6] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
              >
                <span>Hubungi Saya</span>
                <ArrowUpRight className="w-4 h-4 text-[#2563EB] dark:text-[#3B82F6]" />
              </a>
            </motion.div>

            {/* Concise Focus Areas (Unboxed metadata discipline) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.68 }}
              className="pt-6 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-slate-600 dark:text-[#94A3B8]"
            >
              <span className="font-medium text-[#0F172A] dark:text-[#F8FAFC]">Web Development</span>
              <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">·</span>
              <span className="font-medium text-[#0F172A] dark:text-[#F8FAFC]">Dashboard System</span>
              <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">·</span>
              <span className="font-medium text-[#0F172A] dark:text-[#F8FAFC]">Digital Solutions</span>
            </motion.div>
          </div>

          {/* Right Column: Floating Developer Terminal / Architecture Preview */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/92 dark:bg-[#101521]/92 shadow-xl shadow-slate-900/5 dark:shadow-black/40 overflow-hidden"
            >
              {/* Window Top Bar */}
              <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/80 dark:bg-[#0B0F19]">
                <div className="flex items-center gap-2 text-xs font-mono text-slate-600 dark:text-[#94A3B8]">
                  <Terminal className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#3B82F6]" />
                  <span>cuahd3v-workspace.jsx</span>
                </div>
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  Wamena · ID
                </span>
              </div>

              {/* Code & Typing Preview */}
              <div className="p-5 sm:p-6 space-y-5">
                <div className="font-mono text-xs sm:text-[13px] leading-relaxed bg-slate-950 text-slate-200 rounded-xl p-4 border border-slate-800">
                  <div className="text-slate-400">const developerProfile = {'{'}</div>
                  <div className="pl-4">
                    <span className="text-[#3B82F6]">brand</span>:{' '}
                    <span className="text-emerald-400">'CuahD3v'</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-[#3B82F6]">location</span>:{' '}
                    <span className="text-emerald-400">'Wamena, Papua Pegunungan'</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-[#3B82F6]">focus</span>:{' '}
                    <span className="text-violet-300">
                      '{typingPhrases[phraseIndex].slice(0, charCount)}'
                    </span>
                    <span className="inline-block w-1.5 h-3.5 bg-[#3B82F6] align-middle ml-0.5 animate-pulse" />
                  </div>
                  <div className="text-slate-400">{'};'}</div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToSection('layanan')}
                    className="text-left p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-[#2563EB]/60 dark:hover:border-[#3B82F6]/60 bg-slate-50/70 dark:bg-[#0B0F19]/80 transition-colors cursor-pointer group"
                  >
                    <Code2 className="w-4 h-4 text-[#2563EB] dark:text-[#3B82F6] mb-2 transition-transform group-hover:scale-110" />
                    <div className="text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                      Web & Tugas Akhir
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-[#94A3B8] mt-0.5">
                      Sistem informasi terstruktur
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('layanan')}
                    className="text-left p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-[#8B5CF6]/60 dark:hover:border-[#8B5CF6]/60 bg-slate-50/70 dark:bg-[#0B0F19]/80 transition-colors cursor-pointer group"
                  >
                    <Layers className="w-4 h-4 text-[#7C3AED] dark:text-[#8B5CF6] mb-2 transition-transform group-hover:scale-110" />
                    <div className="text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                      Dashboard & IT
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-[#94A3B8] mt-0.5">
                      Administrasi & perawatan PC
                    </div>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
