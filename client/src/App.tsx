import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import Features from './components/Features';
import Showcase from './components/Showcase';
import SoftwareHub from './components/SoftwareHub';
import Process from './components/Process';
import StatsAndTestimonials from './components/StatsAndTestimonials';
import FAQ from './components/FAQ';
import CTASection from './components/CTASection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminDashboard from './components/AdminDashboard';
import { Language } from './lib/translations';

export default function App() {
  const [showAdmin, setShowAdmin] = useState(false);
  const [language, setLanguage] = useState<Language>('pt');
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  // Apply light/dark styling classes to document element for Tailwind flexibility
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
      root.classList.remove('light');
    }
  }, [theme]);

  const fadeUpTransition = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-100px' },
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  };

  const isLight = theme === 'light';

  return (
    <div className={`min-h-screen font-sans selection:bg-amber-500/30 selection:text-white antialiased transition-colors duration-500 ${
      isLight 
        ? 'bg-[#F9F6F0] text-neutral-900' 
        : 'bg-[#090909] text-white'
    }`}>
      
      {/* Sticky Top Navigation */}
      <Navbar 
        language={language}
        onLanguageChange={setLanguage}
        theme={theme}
        onThemeChange={setTheme}
        onOpenAdmin={() => setShowAdmin(true)}
      />

      {/* Main Core Layouts */}
      <>
        {/* 1. Hero Section (Includes floating dashboard mockup, spotlight cursor & parallax tilt) */}
        <Hero language={language} theme={theme} />

        {/* About Us (CGC & DPDT high-impact section) */}
        <motion.div {...fadeUpTransition}>
          <AboutUs language={language} theme={theme} />
        </motion.div>

        {/* 2. Feature Section (Includes 2-col cards & why choose us feature matrix) */}
        <motion.div {...fadeUpTransition}>
          <Features language={language} theme={theme} />
        </motion.div>

        {/* 3. Showcase Section (Includes mobile floating mockups, code screenshots & orbital graphics) */}
        <motion.div {...fadeUpTransition}>
          <Showcase language={language} theme={theme} />
        </motion.div>

        {/* 4. COPIA Software Catalog and Publishing Hub */}
        <motion.div {...fadeUpTransition}>
          <SoftwareHub language={language} theme={theme} />
        </motion.div>

        {/* 5. Process Section (Includes 4-step timeline) */}
        <motion.div {...fadeUpTransition}>
          <Process language={language} theme={theme} />
        </motion.div>

        {/* 6. Statistics & Customer Testimonials */}
        <motion.div {...fadeUpTransition}>
          <StatsAndTestimonials language={language} theme={theme} />
        </motion.div>

        {/* 7. FAQ Accordion Grid */}
        <motion.div {...fadeUpTransition}>
          <FAQ language={language} theme={theme} />
        </motion.div>

        {/* 9. Large Glowing Call to Action */}
        <motion.div {...fadeUpTransition}>
          <CTASection language={language} theme={theme} />
        </motion.div>

        {/* 10. Contact Form Area */}
        <motion.div {...fadeUpTransition}>
          <Contact language={language} theme={theme} />
        </motion.div>
      </>

      {/* Global Footer Column Layout */}
      <Footer language={language} theme={theme} />

      {/* Admin Dashboard Overlay */}
      <AnimatePresence>
        {showAdmin && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-hidden"
          >
            <AdminDashboard 
              language={language} 
              theme={theme} 
              onClose={() => setShowAdmin(false)} 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
