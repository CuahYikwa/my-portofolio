import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Marquee from './components/Marquee';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Skills from './components/Skills';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import { useTheme } from './hooks/useTheme';
import { siteConfig } from './data/siteConfig';

const trackedSectionIds = ['beranda', 'tentang', 'layanan', 'portofolio', 'keahlian', 'kontak'];

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('beranda');
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') return false;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return !prefersReduced;
  });

  useEffect(() => {
    if (!showIntro) return;
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 650);
    return () => clearTimeout(timer);
  }, [showIntro]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollOffset = window.scrollY + 140;
      let current = 'beranda';

      for (const id of trackedSectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollOffset) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#080B12] text-[#0F172A] dark:text-[#F8FAFC]">
        {/* Brief Intro Loader */}
        <AnimatePresence>
          {showIntro && (
            <motion.div
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              aria-hidden="true"
              className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#080B12] text-[#F8FAFC]"
            >
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight"
              >
                <span>{siteConfig.brand.prefix}</span>
                <span className="text-[#3B82F6]">{siteConfig.brand.suffix}</span>
              </motion.div>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="mt-3 h-[2px] w-24 origin-left bg-[#3B82F6] rounded-full"
              />
            </motion.div>
          )}
        </AnimatePresence>

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          activeSection={activeSection}
        />

        <Marquee />

        <main>
          <Hero />
          <About />
          <Services />
          <Portfolio />
          <Skills />
          <Process />
          <Testimonials />
          <Contact />
        </main>

        <Footer />
        <ScrollToTop />
      </div>
    </MotionConfig>
  );
}
