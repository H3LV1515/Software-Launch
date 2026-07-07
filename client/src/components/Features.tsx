import React, { useState, ReactNode } from 'react';
import { motion } from 'motion/react';
import { Zap, Droplet, Flame, Leaf, Sparkles, CheckCircle2, Cpu, Layers, Map } from 'lucide-react';
import { Language, translations } from '../lib/translations';

interface FeatureCardProps {
  key?: any;
  icon: ReactNode;
  title: string;
  description: string;
  badge?: string;
  delay: number;
  theme: 'light' | 'dark';
}

function FeatureCard({ icon, title, description, badge, delay, theme }: FeatureCardProps) {
  const [hovered, setHovered] = useState(false);
  const isLight = theme === 'light';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative rounded-[24px] p-8 transition-all duration-500 overflow-hidden group hover:-translate-y-2 border ${
        isLight 
          ? 'bg-white border-neutral-200 hover:border-amber-500/30 shadow-lg shadow-neutral-100/40' 
          : 'bg-[#151515] border-white/5 hover:border-amber-500/30 shadow-2xl'
      }`}
    >
      {/* Background Radial Glow on Hover */}
      <div className="absolute -inset-px bg-radial from-amber-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* Floating Sparkle Animation for Hover visual rhythm */}
      {hovered && (
        <motion.div
          animate={{ y: [0, -10, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute top-6 right-6 text-amber-500/50"
        >
          <Sparkles className="w-4 h-4" />
        </motion.div>
      )}

      {/* Icon Frame with dual glowing effect */}
      <div className="relative mb-6">
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 border ${
          isLight 
            ? 'bg-neutral-100 border-neutral-200 text-neutral-800 group-hover:text-amber-600 group-hover:border-amber-500/40' 
            : 'bg-neutral-900 border-white/10 text-white group-hover:text-amber-500 group-hover:border-amber-500/40'
        }`}>
          <div className="transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
            {icon}
          </div>
        </div>
        {/* Soft back shadow matching the state */}
        <div className="absolute top-2 left-2 w-10 h-10 bg-amber-500/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      {/* Text Blocks */}
      <div className="space-y-3 relative z-10 text-left">
        <div className="flex items-center gap-3">
          <h3 className={`font-display text-xl font-bold transition-colors ${
            isLight 
              ? 'text-neutral-900 group-hover:text-amber-650' 
              : 'text-white group-hover:text-amber-400'
          }`}>
            {title}
          </h3>
          {badge && (
            <span className="px-2 py-0.5 rounded text-[10px] font-mono tracking-wider bg-amber-500/10 text-amber-500 border border-amber-500/20 uppercase font-semibold">
              {badge}
            </span>
          )}
        </div>
        <p className={`text-sm leading-relaxed font-sans ${isLight ? 'text-neutral-600' : 'text-neutral-400'}`}>
          {description}
        </p>
      </div>

      {/* Bottom accent indicator line */}
      <div className="absolute bottom-0 left-8 right-8 h-[2px] bg-linear-to-r from-amber-500 to-orange-600 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
    </motion.div>
  );
}

interface FeaturesProps {
  language: Language;
  theme: 'light' | 'dark';
}

export default function Features({ language, theme }: FeaturesProps) {
  const t = translations[language];
  const isLight = theme === 'light';

  const primaryFeatures = [
    {
      icon: <Cpu className="w-6 h-6 text-amber-500" />,
      title: t.feat1Title,
      description: t.feat1Desc,
      badge: 'AI • SEISMIC',
      delay: 0,
    },
    {
      icon: <Flame className="w-6 h-6 text-amber-500" />,
      title: t.feat2Title,
      description: t.feat2Desc,
      badge: 'PVT • GAS',
      delay: 0.1,
    },
    {
      icon: <Layers className="w-6 h-6 text-amber-500" />,
      title: t.feat3Title,
      description: t.feat3Desc,
      badge: '3D • VISUALS',
      delay: 0.2,
    },
    {
      icon: <Map className="w-6 h-6 text-amber-500" />,
      title: t.feat4Title,
      description: t.feat4Desc,
      badge: 'OFFLINE • GIS',
      delay: 0.3,
    },
  ];

  const chooseUsPoints = [
    {
      title: language === 'pt' ? 'Previsão Termodinâmica Dinâmica' : 'Dynamic Thermodynamic Forecasting',
      desc: language === 'pt' 
        ? 'Simulações dinâmicas PVT com margem de erro inferior a 1%, otimizando o escoamento de fluidos em reservatórios de alta pressão.' 
        : 'High-fidelity PVT dynamic simulations with less than 1% error margins, optimizing multi-phase fluid flows under high-pressure conditions.',
    },
    {
      title: language === 'pt' ? 'Interpretação Sísmica Inteligente' : 'Automated Geological Mapping',
      desc: language === 'pt'
        ? 'Redes neurais profundas aceleram o rastreamento contínuo de horizontes tridimensionais e falhas geográficas complexas.'
        : 'Deep neural networks accelerate the continuous tracking of 3D seismic horizons and complex structural faults.',
    },
    {
      title: language === 'pt' ? 'Mapeamento e Operação Offline' : 'Resilient Field GIS Portability',
      desc: language === 'pt'
        ? 'Mapeamento georreferenciado robusto e registro de dados em campo sem sinal, com total sincronia para equipes offshore e onshore.'
        : 'Robust offline geolocated survey points collection and maps telemetry, with immediate remote server sync once connected.',
    },
    {
      title: language === 'pt' ? 'Segurança e Soberania de Dados' : 'Rigorous Sovereignty & Compliance',
      desc: language === 'pt'
        ? 'Encriptação de nível militar e isolamento de cálculos confidenciais para garantir a total soberania sobre o seu patrimônio de dados.'
        : 'Military-grade encryption and computational isolation to guarantee absolute security over high-value confidential asset data.',
    },
  ];

  return (
    <section id="features" className={`py-24 relative overflow-hidden transition-colors duration-500 ${
      isLight ? 'bg-neutral-100/50' : 'bg-[#090909]'
    }`}>
      {/* Visual Ambient Decorators */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-orange-600/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-amber-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* SECTION 1: 2-COLUMN PRIMARY GRID */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-semibold text-amber-500 font-mono tracking-wider uppercase mb-4"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
            <span>{language === 'pt' ? 'Recursos Premium' : 'Premium Capabilities'}</span>
          </motion.div>
          
          <h2 className={`font-display text-3xl md:text-4xl lg:text-[42px] leading-tight font-extrabold tracking-tight transition-colors ${
            isLight ? 'text-neutral-900' : 'text-white'
          }`}>
            {t.featSubtitle}
          </h2>
        </div>

        {/* 4-Card Feature Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-28">
          {primaryFeatures.map((feat, index) => (
            <FeatureCard
              key={index}
              icon={feat.icon}
              title={feat.title}
              description={feat.description}
              badge={feat.badge}
              delay={feat.delay}
              theme={theme}
            />
          ))}
        </div>

        {/* SECTION 2: BENTO GRID WHY CHOOSE US DETAIL */}
        <div className={`rounded-3xl p-8 md:p-12 border relative overflow-hidden transition-all duration-500 ${
          isLight 
            ? 'bg-white border-neutral-200 shadow-xl' 
            : 'bg-[#121212]/80 border-white/5 shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-md'
        }`}>
          {/* Subtle Orange Glow top corner of details block */}
          <div className="absolute -top-24 -right-24 w-[250px] h-[250px] bg-amber-500/10 rounded-full blur-[80px]" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            
            {/* Left Column: Heading and Context */}
            <div className="lg:col-span-5 space-y-6 text-left">
              <span className="font-mono text-xs text-amber-500 uppercase tracking-widest font-bold block">
                {t.featTitle}
              </span>
              <h2 className={`font-display text-3xl md:text-4xl lg:text-[38px] leading-tight font-extrabold tracking-tight transition-colors ${
                isLight ? 'text-neutral-900' : 'text-white'
              }`}>
                {language === 'pt' ? 'Modelos preditivos de altíssima precisão.' : 'High-fidelity predictive analytics.'}
              </h2>
              <p className={`leading-relaxed font-sans text-sm md:text-base ${
                isLight ? 'text-neutral-600' : 'text-neutral-400'
              }`}>
                {t.featDesc}
              </p>
              
              <div className="pt-4 flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                    <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                  </div>
                  <span className={`text-xs font-semibold ${isLight ? 'text-neutral-700' : 'text-neutral-300'}`}>
                    {language === 'pt' ? 'Redução do tempo de interpretação sísmica de semanas para poucas horas' : 'Reduces seismic interpretation time from weeks to hours'}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                    <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                  </div>
                  <span className={`text-xs font-semibold ${isLight ? 'text-neutral-700' : 'text-neutral-300'}`}>
                    {language === 'pt' ? 'Conformidade operacional absoluta onshore e offshore' : 'Full operational safety standards and regulatory compliance'}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Why Choose Us Points Matrix */}
            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              {chooseUsPoints.map((point, index) => (
                <div 
                  key={index} 
                  className={`p-6 rounded-2xl border transition-colors ${
                    isLight 
                      ? 'bg-neutral-50 border-neutral-200' 
                      : 'bg-neutral-900/40 border-white/5'
                  }`}
                >
                  <span className="font-mono text-xs text-amber-500 font-bold mb-2.5 block">0{index + 1}</span>
                  <h4 className={`text-sm font-bold tracking-tight uppercase mb-2 ${
                    isLight ? 'text-neutral-900' : 'text-white'
                  }`}>
                    {point.title}
                  </h4>
                  <p className={`text-xs leading-relaxed ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`}>
                    {point.desc}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
