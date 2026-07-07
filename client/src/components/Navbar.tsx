import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronDown, Sparkles, ExternalLink, Sun, Moon, Globe, Terminal } from 'lucide-react';
import CopiaLogo from './CopiaLogo';
import { Language, translations } from '../lib/translations';

interface NavbarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  theme: 'light' | 'dark';
  onThemeChange: (theme: 'light' | 'dark') => void;
  onOpenAdmin: () => void;
}

export default function Navbar({ 
  language,
  onLanguageChange,
  theme,
  onThemeChange,
  onOpenAdmin
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);

  const t = translations[language];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isLight = theme === 'light';

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
        scrolled
          ? isLight
            ? 'bg-white/85 backdrop-blur-xl border-neutral-200 py-4 shadow-lg shadow-neutral-100/50'
            : 'bg-[#090909]/85 backdrop-blur-xl border-white/5 py-4 shadow-2xl shadow-black/40'
          : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between">
        
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-3 group" id="nav-logo">
          <CopiaLogo size={42} showTextSides={false} className="transition-all duration-300 group-hover:scale-105 group-hover:rotate-3" />
          <div className="flex flex-col text-left">
            <span className={`font-display font-extrabold text-lg tracking-wider transition-colors uppercase leading-none ${
              isLight ? 'text-neutral-900 group-hover:text-amber-600' : 'text-white group-hover:text-amber-400'
            }`}>
              COPIA
            </span>
            <span className={`text-[10px] font-mono tracking-widest mt-0.5 ${
              isLight ? 'text-neutral-500' : 'text-neutral-400'
            }`}>{t.navEst}</span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8" id="nav-links">
          <a
            href="#"
            className={`text-sm tracking-wide font-semibold transition-colors ${
              isLight ? 'text-amber-600' : 'text-amber-500'
            }`}
          >
            {t.navHome}
          </a>
          
          <a
            href="#about"
            className={`text-sm tracking-wide font-semibold transition-colors ${
              isLight ? 'text-neutral-600 hover:text-neutral-900' : 'text-neutral-400 hover:text-white'
            }`}
          >
            {t.navAbout}
          </a>
          <a
            href="#features"
            className={`text-sm tracking-wide font-semibold transition-colors ${
              isLight ? 'text-neutral-600 hover:text-neutral-900' : 'text-neutral-400 hover:text-white'
            }`}
          >
            {t.navFeatures}
          </a>
          <a
            href="#software-hub"
            className={`text-sm tracking-wide font-semibold transition-colors ${
              isLight ? 'text-neutral-600 hover:text-neutral-900' : 'text-neutral-400 hover:text-white'
            }`}
          >
            {t.navSoftware}
          </a>
          <a
            href="#faq"
            className={`text-sm tracking-wide font-semibold transition-colors ${
              isLight ? 'text-neutral-600 hover:text-neutral-900' : 'text-neutral-400 hover:text-white'
            }`}
          >
            {t.navFaq}
          </a>
          <a
            href="#contact"
            className={`text-sm tracking-wide font-semibold transition-colors ${
              isLight ? 'text-neutral-600 hover:text-neutral-900' : 'text-neutral-400 hover:text-white'
            }`}
          >
            {t.navContact}
          </a>
        </div>

        {/* Action Buttons & Switches */}
        <div className="hidden lg:flex items-center gap-4">
          
          {/* Language Selector Trigger */}
          <button
            onClick={() => onLanguageChange(language === 'pt' ? 'en' : 'pt')}
            className={`p-2 rounded-xl border transition-all flex items-center gap-1.5 active:scale-95 hover:border-amber-500/30 ${
              isLight 
                ? 'bg-neutral-100 border-neutral-200 text-neutral-800' 
                : 'bg-white/5 border-white/10 text-neutral-300 hover:bg-white/10'
            }`}
            title={t.languageLabel}
          >
            <Globe className="w-4 h-4 text-amber-500" />
            <span className="text-xs font-mono font-bold uppercase">{language}</span>
          </button>

          {/* Theme Switcher Trigger */}
          <button
            onClick={() => onThemeChange(theme === 'dark' ? 'light' : 'dark')}
            className={`p-2 rounded-xl border transition-all active:scale-95 hover:border-amber-500/30 ${
              isLight 
                ? 'bg-neutral-100 border-neutral-200 text-neutral-800' 
                : 'bg-white/5 border-white/10 text-neutral-300 hover:bg-white/10'
            }`}
            title={theme === 'dark' ? t.themeLight : t.themeDark}
          >
            {isLight ? (
              <Moon className="w-4 h-4 text-amber-600" />
            ) : (
              <Sun className="w-4 h-4 text-amber-400" />
            )}
          </button>
          
          {/* Admin Dashboard Trigger */}
          <button
            onClick={onOpenAdmin}
            className={`p-2 rounded-xl border transition-all active:scale-95 hover:border-amber-500/30 flex items-center gap-1.5 ${
              isLight 
                ? 'bg-neutral-100 border-neutral-200 text-neutral-850 hover:text-amber-600' 
                : 'bg-white/5 border-white/10 text-neutral-300 hover:bg-white/10 hover:text-amber-400'
            }`}
            title="Painel Administrativo"
          >
            <Terminal className="w-4 h-4 text-amber-500" />
            <span className="text-xs font-semibold">Admin</span>
          </button>

          {/* Core Launch Button */}
          <motion.a
            href="#software-hub"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="relative overflow-hidden rounded-xl bg-amber-500 hover:bg-amber-400 px-5 py-2.5 text-xs font-bold text-black shadow-lg shadow-amber-500/10 group flex items-center gap-1"
          >
            <span>{t.heroBtnPrimary}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </motion.a>
        </div>

        {/* Mobile menu switches & toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          {/* Quick Lang Switch */}
          <button
            onClick={() => onLanguageChange(language === 'pt' ? 'en' : 'pt')}
            className={`p-2 rounded-xl border text-xs font-mono font-bold uppercase ${
              isLight ? 'bg-neutral-100 border-neutral-200 text-neutral-800' : 'bg-white/5 border-white/10 text-neutral-300'
            }`}
          >
            {language}
          </button>

          {/* Quick Theme Switch */}
          <button
            onClick={() => onThemeChange(theme === 'dark' ? 'light' : 'dark')}
            className={`p-2 rounded-xl border ${
              isLight ? 'bg-neutral-100 border-neutral-200 text-neutral-800' : 'bg-white/5 border-white/10 text-neutral-300'
            }`}
          >
            {isLight ? <Moon className="w-4 h-4 text-amber-600" /> : <Sun className="w-4 h-4 text-amber-400" />}
          </button>

          {/* Drawer trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-colors ${
              isLight 
                ? 'bg-neutral-100 border-neutral-200 text-neutral-800' 
                : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
            }`}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`lg:hidden border-b overflow-hidden transition-colors ${
              isLight ? 'bg-white border-neutral-200' : 'bg-[#090909]/95 border-white/5 backdrop-blur-2xl'
            }`}
          >
            <div className="px-6 py-8 flex flex-col gap-6 text-left">
              <a
                href="#"
                onClick={() => setMobileMenuOpen(false)}
                className={`text-base font-bold ${
                  isLight ? 'text-amber-600' : 'text-amber-500'
                }`}
              >
                {t.navHome}
              </a>

              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className={`text-base font-semibold ${
                  isLight ? 'text-neutral-600 hover:text-neutral-900' : 'text-neutral-300 hover:text-white'
                }`}
              >
                {t.navAbout}
              </a>
              <a
                href="#features"
                onClick={() => setMobileMenuOpen(false)}
                className={`text-base font-semibold ${
                  isLight ? 'text-neutral-600 hover:text-neutral-900' : 'text-neutral-300 hover:text-white'
                }`}
              >
                {t.navFeatures}
              </a>
              <a
                href="#software-hub"
                onClick={() => setMobileMenuOpen(false)}
                className={`text-base font-semibold ${
                  isLight ? 'text-neutral-600 hover:text-neutral-900' : 'text-neutral-300 hover:text-white'
                }`}
              >
                {t.navSoftware}
              </a>
              <a
                href="#faq"
                onClick={() => setMobileMenuOpen(false)}
                className={`text-base font-semibold ${
                  isLight ? 'text-neutral-600 hover:text-neutral-900' : 'text-neutral-300 hover:text-white'
                }`}
              >
                {t.navFaq}
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className={`text-base font-semibold ${
                  isLight ? 'text-neutral-600 hover:text-neutral-900' : 'text-neutral-300 hover:text-white'
                }`}
              >
                {t.navContact}
              </a>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAdmin();
                }}
                className="text-base font-bold flex items-center gap-2 text-left text-amber-500 mt-2 cursor-pointer"
              >
                <Terminal className="w-4 h-4" />
                <span>Painel Administrativo</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
