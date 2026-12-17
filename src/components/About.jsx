import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code, Compass, Cpu, Sparkles } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

const roleIcons = [Code, Compass, Cpu, Sparkles];

function AnimatedCounter({ target, suffix }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.05 });
  const [count, setCount] = useState(0);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const startAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) {
        setCount(target);
        return;
      }

      const durationMs = 750;
      const startTime = performance.now();
      let frameId;

      const tick = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / durationMs, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.round(eased * target));
        if (progress < 1) {
          frameId = requestAnimationFrame(tick);
        }
      };

      frameId = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(frameId);
    };

    if (isInView) {
      return startAnimation();
    }

    const checkScrolledPast = () => {
      if (!ref.current || hasAnimatedRef.current) return;
      const rect = ref.current.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        startAnimation();
      }
    };

    checkScrolledPast();
    window.addEventListener('scroll', checkScrolledPast, { passive: true });
    return () => window.removeEventListener('scroll', checkScrolledPast);
  }, [isInView, target]);

  return (
    <span ref={ref} className="font-display text-3xl sm:text-4xl font-bold tabular-nums text-[#0F172A] dark:text-[#F8FAFC]">
      {count}
      <span className="text-[#2563EB] dark:text-[#3B82F6]">{suffix}</span>
    </span>
  );
}

export default function About() {
  const [photoError, setPhotoError] = useState(false);

  return (
    <section
      id="tentang"
      className="relative overflow-hidden py-20 sm:py-24 bg-[#F8FAFC] dark:bg-[#080B12] border-b border-slate-200/80 dark:border-slate-800/80"
    >
      {/* Subtle Photo Background Layer for About Section (Ganti public/images/about-photo.jpg dengan foto Anda sendiri) */}
      {!photoError && (
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none select-none">
          <img
            src={siteConfig.photos.aboutBackground}
            alt=""
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setPhotoError(true)}
            className="w-full h-full object-cover object-center opacity-[0.07] dark:opacity-[0.1]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#F8FAFC] via-[#F8FAFC]/85 to-[#F8FAFC] dark:from-[#080B12] dark:via-[#080B12]/85 dark:to-[#080B12]" />
        </div>
      )}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Portrait Visual Column (Photo slot for user's own photo) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <div className="relative w-full min-h-[340px] lg:min-h-[440px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#101521]">
              {!photoError ? (
                <img
                  src={siteConfig.photos.aboutBackground}
                  alt={siteConfig.photos.aboutPhotoAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setPhotoError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-200 to-slate-300 dark:from-[#101521] dark:to-[#0B0F19]">
                  <span className="font-display text-3xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                    Cuah<span className="text-[#3B82F6]">D3v</span>
                  </span>
                  <span className="text-xs text-slate-600 dark:text-[#94A3B8] mt-2">
                    Wamena, Papua Pegunungan
                  </span>
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
              />
              <div className="absolute bottom-0 inset-x-0 p-6 text-white">
                <p className="font-display text-lg font-semibold">{siteConfig.brand.fullName}</p>
                <p className="text-xs sm:text-sm text-slate-200 mt-0.5">
                  {siteConfig.brand.location}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Content Column */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-3"
            >
              <span className="text-xs font-mono tracking-widest text-[#2563EB] dark:text-[#3B82F6] font-medium">
                TENTANG SAYA
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                Kenali CuahD3v
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg text-slate-600 dark:text-[#94A3B8] leading-relaxed"
            >
              CuahD3v adalah identitas digital yang berfokus pada pengembangan website, sistem
              informasi, dan solusi teknologi. Saya memiliki ketertarikan dalam membangun aplikasi
              web yang tidak hanya menarik secara visual, tetapi juga memiliki fungsi yang jelas,
              mudah digunakan, dan memberikan manfaat nyata.
            </motion.p>

            {/* Role Highlights Grid */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
            >
              {siteConfig.aboutHighlights.map((item, idx) => {
                const Icon = roleIcons[idx % roleIcons.length];
                return (
                  <div
                    key={item}
                    className="flex items-center gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101521] transition-colors hover:border-[#2563EB]/50 dark:hover:border-[#3B82F6]/50"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#2563EB]/10 dark:bg-[#3B82F6]/15 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-[#2563EB] dark:text-[#3B82F6]" />
                    </div>
                    <span className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                      {item}
                    </span>
                  </div>
                );
              })}
            </motion.div>

            {/* Animated Counter Statistics */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {siteConfig.aboutStats.map((stat) => (
                  <div key={stat.id} className="space-y-1">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                    <div className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                      {stat.label}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-[#94A3B8]">{stat.note}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
