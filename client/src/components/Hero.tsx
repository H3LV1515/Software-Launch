import React, { useState, useRef, MouseEvent } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'motion/react';
import { Sparkles, ArrowRight, Play, DollarSign, Users, ShieldCheck, Cpu, Database, Activity, Mail } from 'lucide-react';
import CopiaLogo from './CopiaLogo';
import { Language, translations } from '../lib/translations';

interface HeroProps {
  language: Language;
  theme: 'light' | 'dark';
}

export default function Hero({ language, theme }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const t = translations[language];

  // Parallax Tilt Effects using Framer Motion values
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Soft spring config for elegant, buttery-smooth movement
  const springConfig = { damping: 25, stiffness: 120, mass: 0.5 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [12, -12]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), springConfig);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    
    // Calculate normal coordinate values between -0.5 and 0.5
    const width = rect.width;
    const height = rect.height;
    const mouseX = (e.clientX - rect.left) / width - 0.5;
    const mouseY = (e.clientY - rect.top) / height - 0.5;
    
    x.set(mouseX);
    y.set(mouseY);

    // Save actual pixel position relative to current container for the spotlight cursor glow
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  const isLight = theme === 'light';

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className={`relative min-h-screen pt-32 pb-24 overflow-hidden flex items-center justify-center transition-colors duration-500 ${
        isLight ? 'bg-[#F9F6F0]' : 'bg-[#090909]'
      }`}
      id="hero-section"
    >
      {/* Background Noise & Grid Mesh Overlay */}
      <div className={`absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.01)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none`} />
      
      {/* Dynamic Cursor Spotlight Effect */}
      {isHovered && (
        <div
          className="absolute pointer-events-none rounded-full blur-[120px] transition-opacity duration-300 bg-orange-500/10 dark:bg-orange-500/15"
          style={{
            left: `${mousePosition.x - 300}px`,
            top: `${mousePosition.y - 300}px`,
            width: '600px',
            height: '600px',
          }}
        />
      )}

      {/* Static Orange Glow and Ambient Elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/5 dark:bg-amber-500/10 rounded-full blur-[140px] pointer-events-none animate-pulse-slow" />

      {/* Gentle Floating Light Beams */}
      <div className="absolute -top-[10%] left-[10%] w-[1px] h-[60%] bg-linear-to-b from-amber-500/10 to-transparent rotate-12 blur-[1px] pointer-events-none" />
      <div className="absolute -top-[5%] right-[20%] w-[1px] h-[70%] bg-linear-to-b from-orange-500/8 to-transparent -rotate-12 blur-[1px] pointer-events-none" />

      {/* Primary Layout Container */}
      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left: Copy & Text Content */}
        <div className="lg:col-span-6 text-left flex flex-col gap-8">
          
          {/* Accent Label Pill */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={`self-start inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full border text-xs font-semibold backdrop-blur-md transition-colors ${
              isLight 
                ? 'bg-neutral-100/80 border-neutral-200 text-neutral-800' 
                : 'bg-white/5 border-white/10 text-neutral-200'
            }`}
          >
            <CopiaLogo size={24} showTextSides={false} />
            <span className="font-mono text-[11px] tracking-wider text-amber-500 uppercase font-bold">{t.heroPill}</span>
            <span className="w-[1px] h-3 bg-neutral-300 dark:bg-white/10 mx-1" />
            <span className="text-neutral-500 dark:text-neutral-400 flex items-center gap-1">
              {t.heroPillText} <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            </span>
          </motion.div>

          {/* Epic Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={`font-display font-extrabold text-5xl md:text-6xl lg:text-[56px] leading-[1.08] tracking-tight transition-colors ${
              isLight ? 'text-neutral-900' : 'text-white'
            }`}
          >
            COPIA DPDT <br />
            <span className="relative inline-block text-transparent bg-clip-text bg-linear-to-r from-amber-500 via-orange-600 to-amber-700">
              {language === 'pt' ? 'Sistemas Robustos.' : 'Robust Systems.'}
              <span className="absolute -bottom-1.5 left-0 right-0 h-[3px] bg-linear-to-r from-amber-500 to-orange-600 rounded-full" />
            </span>
          </motion.h1>

          {/* Subtitle with premium line spacing */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`text-base md:text-[17px] font-sans leading-relaxed max-w-xl transition-colors ${
              isLight ? 'text-neutral-600' : 'text-neutral-400'
            }`}
          >
            {t.heroSubtitle}
          </motion.p>

          {/* Premium Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4 items-center"
          >
            <motion.a
              href="#software-hub"
              whileHover={{ scale: 1.03, boxShadow: '0 0 25px rgba(245, 158, 11, 0.3)' }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-4 rounded-xl bg-amber-500 text-sm font-bold text-black flex items-center gap-2 group shadow-xl shadow-orange-500/10 transition-all duration-300"
            >
              <span>{t.heroBtnPrimary}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </motion.a>
            
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03, backgroundColor: isLight ? 'rgba(0,0,0,0.05)' : 'rgba(255, 255, 255, 0.08)' }}
              whileTap={{ scale: 0.97 }}
              className={`px-8 py-4 rounded-xl border text-sm font-semibold flex items-center gap-2 transition-all duration-300 ${
                isLight 
                  ? 'bg-neutral-100 border-neutral-300 text-neutral-800' 
                  : 'bg-white/5 border-white/10 text-white hover:border-white/20'
              }`}
            >
              <Mail className="w-4 h-4 text-amber-500" />
              <span>{t.heroBtnSecondary}</span>
            </motion.a>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-6 pt-6 border-t border-neutral-200 dark:border-white/5 flex flex-wrap items-center gap-x-8 gap-y-3"
          >
            <div className="flex items-center gap-2 text-xs text-neutral-500 font-mono">
              <ShieldCheck className="w-4 h-4 text-amber-500" />
              <span>SOC2 TYPE II SECURITY</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-neutral-500 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>CORE PORTAL ACTIVE</span>
            </div>
          </motion.div>

        </div>

        {/* Right: Floating Premium 3D Dashboard Mockup */}
        <div className="lg:col-span-6 relative flex items-center justify-center h-full">
          
          <div className="absolute inset-0 bg-orange-500/5 rounded-full blur-[90px] pointer-events-none animate-pulse-slow" />

          {/* Transform Frame with infinite vertical floating animation */}
          <motion.div
            style={{
              rotateX: rotateX,
              rotateY: rotateY,
              transformStyle: 'preserve-3d',
              perspective: 1200,
            }}
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className={`w-full max-w-[480px] aspect-[4/3] rounded-2xl p-5 md:p-6 shadow-2xl relative overflow-hidden group select-none animate-float border transition-colors ${
              isLight 
                ? 'bg-white border-neutral-200 shadow-neutral-200/60 text-neutral-800' 
                : 'bg-[#121212]/90 border-white/8 shadow-black/80 text-white'
            }`}
          >
            
            {/* Top Gloss Highlight Effect */}
            <div className="absolute inset-x-0 top-0 h-[100px] bg-linear-to-b from-white/[0.04] to-transparent pointer-events-none rounded-t-2xl" />
            
            {/* Window Controls Decorator */}
            <div className={`flex items-center justify-between pb-4 border-b mb-5 ${
              isLight ? 'border-neutral-100' : 'border-white/5'
            }`}>
              <div className="flex items-center gap-1.5">
                <span className={`w-3 h-3 rounded-full ${isLight ? 'bg-neutral-300' : 'bg-neutral-800'}`} />
                <span className={`w-3 h-3 rounded-full ${isLight ? 'bg-neutral-300' : 'bg-neutral-800'}`} />
                <span className={`w-3 h-3 rounded-full ${isLight ? 'bg-neutral-300' : 'bg-neutral-800'}`} />
              </div>
              <div className={`px-3 py-1 rounded-md text-[10px] font-mono tracking-wider ${
                isLight ? 'bg-neutral-100 text-neutral-500 border border-neutral-200' : 'bg-white/5 text-neutral-500 border border-white/5'
              }`}>
                {t.heroTerminalHeader}
              </div>
              <div className="w-3 h-3" />
            </div>

            {/* Inner Dashboard Grid Layout */}
            <div className="grid grid-cols-6 gap-3">
              
              {/* Analytics Summary Stats Card */}
              <div className={`col-span-3 border rounded-xl p-3 shadow-inner ${
                isLight ? 'bg-neutral-50/80 border-neutral-150' : 'bg-neutral-950/80 border-white/5'
              }`}>
                <div className="flex justify-between items-start">
                  <span className="text-[9px] font-mono text-neutral-400">COPIA LICENSES</span>
                  <Database className="w-3.5 h-3.5 text-amber-500" />
                </div>
                <div className="mt-1 flex items-baseline gap-1">
                  <span className={`text-base font-bold font-display ${isLight ? 'text-neutral-900' : 'text-white'}`}>8.5M</span>
                  <span className="text-[9px] font-mono text-emerald-500 font-semibold">
                    +32%
                  </span>
                </div>
              </div>

              {/* Conversion Statistics Card */}
              <div className={`col-span-3 border rounded-xl p-3 shadow-inner ${
                isLight ? 'bg-neutral-50/80 border-neutral-150' : 'bg-neutral-950/80 border-white/5'
              }`}>
                <div className="flex justify-between items-start">
                  <span className="text-[9px] font-mono text-neutral-400">ACTIVE CLIENTS</span>
                  <Users className="w-3.5 h-3.5 text-amber-500" />
                </div>
                <div className="mt-1 flex items-baseline gap-1">
                  <span className={`text-base font-bold font-display ${isLight ? 'text-neutral-900' : 'text-white'}`}>12,840</span>
                  <span className="text-[9px] font-mono text-emerald-500 font-semibold">
                    +15%
                  </span>
                </div>
              </div>

              {/* Custom SVG Glowing Line Chart - Large Span */}
              <div className={`col-span-6 border rounded-xl p-4 shadow-inner flex flex-col gap-3 relative overflow-hidden ${
                isLight ? 'bg-neutral-50/80 border-neutral-150' : 'bg-neutral-950/80 border-white/5'
              }`}>
                <div className="flex justify-between items-center z-10">
                  <div className="flex flex-col text-left">
                    <span className="text-[9px] font-mono text-neutral-400">VIRTUAL UPTIME CORE</span>
                    <span className={`text-lg font-bold font-display mt-0.5 ${isLight ? 'text-neutral-900' : 'text-white'}`}>99.998%</span>
                  </div>
                  <Activity className="w-4 h-4 text-amber-500 animate-pulse" />
                </div>

                {/* SVG Graph rendering */}
                <div className="h-16 w-full relative mt-1">
                  <svg className="w-full h-full overflow-visible" viewBox="0 0 400 100" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 0 80 Q 40 20, 80 50 T 160 30 T 240 70 T 320 20 T 400 10 L 400 100 L 0 100 Z"
                      fill="url(#chartGlow)"
                    />
                    <path
                      d="M 0 80 Q 40 20, 80 50 T 160 30 T 240 70 T 320 20 T 400 10"
                      fill="none"
                      stroke="#F59E0B"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>

              {/* Dynamic Status indicators */}
              <div className="col-span-6 flex items-center justify-between mt-1 text-[10px] font-mono text-neutral-400">
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  {t.heroStatsSpeed}: <b className="text-neutral-300 dark:text-neutral-200">12ms</b>
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                  {t.heroStatsUptime}: <b className="text-neutral-300 dark:text-neutral-200">99.99%</b>
                </span>
              </div>

            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
