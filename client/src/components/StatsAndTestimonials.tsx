import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Star, Quote, ShieldCheck } from 'lucide-react';
import { Language, translations } from '../lib/translations';

interface TestimonialCardProps {
  key?: any;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  stars: number;
  theme: 'light' | 'dark';
}

function TestimonialCard({ quote, author, role, company, avatar, stars, theme }: TestimonialCardProps) {
  const isLight = theme === 'light';

  return (
    <motion.div
      className={`p-8 rounded-[24px] border transition-all duration-300 relative group flex flex-col justify-between hover:border-amber-500/20 shadow-lg hover:-translate-y-2 ${
        isLight 
          ? 'bg-[#F9F6F0] border-neutral-200 shadow-neutral-100/50' 
          : 'bg-[#151515] border-white/5 shadow-2xl'
      }`}
    >
      {/* Absolute watermark logo */}
      <div className={`absolute top-6 right-8 pointer-events-none select-none ${isLight ? 'text-neutral-200' : 'text-neutral-800'}`}>
        <Quote className="w-10 h-10 stroke-1" />
      </div>

      <div className="space-y-4 text-left">
        {/* Star Rating */}
        <div className="flex items-center gap-1">
          {Array.from({ length: stars }).map((_, idx) => (
            <Star key={idx} className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
          ))}
        </div>

        {/* Quote text */}
        <p className={`text-sm md:text-base leading-relaxed font-sans italic relative z-10 ${
          isLight ? 'text-neutral-700' : 'text-neutral-300'
        }`}>
          "{quote}"
        </p>
      </div>

      {/* Author Profiler */}
      <div className={`flex items-center gap-4 mt-8 pt-6 border-t ${isLight ? 'border-neutral-200' : 'border-white/5'}`}>
        <img
          src={avatar}
          alt={author}
          referrerPolicy="no-referrer"
          className="w-11 h-11 rounded-full border border-white/10 object-cover"
        />
        <div className="text-left">
          <h4 className={`text-sm font-bold transition-colors ${
            isLight ? 'text-neutral-900 group-hover:text-amber-650' : 'text-white group-hover:text-amber-400'
          }`}>
            {author}
          </h4>
          <p className={`text-xs ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`}>
            {role}, <span className="text-amber-500 font-mono font-bold">{company}</span>
          </p>
        </div>
      </div>
    </motion.div>
  );
}

interface StatsAndTestimonialsProps {
  language: Language;
  theme: 'light' | 'dark';
}

export default function StatsAndTestimonials({ language, theme }: StatsAndTestimonialsProps) {
  const [usersCount, setUsersCount] = useState(12840);
  const [uptimePercent, setUptimePercent] = useState(99.9);

  const t = translations[language];
  const isLight = theme === 'light';

  // Animated counters tick-up effect on mount
  useEffect(() => {
    const usersInterval = setInterval(() => {
      setUsersCount((prev) => {
        if (prev >= 14820) {
          clearInterval(usersInterval);
          return 14820;
        }
        return prev + Math.floor(Math.random() * 200 + 100);
      });
    }, 80);

    const uptimeInterval = setInterval(() => {
      setUptimePercent((prev) => {
        if (prev >= 99.98) {
          clearInterval(uptimeInterval);
          return 99.98;
        }
        return parseFloat((prev + 0.01).toFixed(2));
      });
    }, 150);

    return () => {
      clearInterval(usersInterval);
      clearInterval(uptimeInterval);
    };
  }, []);

  const testimonialsList = [
    {
      quote: language === 'pt'
        ? "A atenção aos detalhes tipográficos e bordas iluminadas é fantástica. A COPIA transformou nossa interface padrão em um design nível Awwwards no primeiro dia de deploy."
        : "The attention to typographic details and glowing borders is incredible. COPIA transformed our startup interface from looking standard to Awwwards-level on our first deployment.",
      author: "Juliana Mercer",
      role: language === 'pt' ? "Arquiteta de Interfaces Chefe" : "Lead Interface Architect",
      company: "Vercel Labs",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80",
      stars: 5,
    },
    {
      quote: language === 'pt'
        ? "Conectamos todo o estado de nossos servidores ao layout reativo da COPIA em poucas horas. Animações extremamente fluidas e adaptabilidade impecável."
        : "We connected our entire server state to COPIA's React layout parameters in a few hours. Absolutely fluid animations and stunning responsive capabilities natively out-of-the-box.",
      author: "Marcus Vance",
      role: language === 'pt' ? "Diretor de Produto" : "Director of Product",
      company: "Linear Devs",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
      stars: 5,
    },
    {
      quote: language === 'pt'
        ? "Nenhuma outra solução oferece esse nível de design minimalista e micro-interações. Passa uma sensação altamente customizada de estúdio de luxo."
        : "No other dashboard kit provides this level of minimal 3D design and micro-animations. It feels highly tailored, like hiring a luxury digital agency for a fraction of the cost.",
      author: "Aria Thorne",
      role: language === 'pt' ? "Co-Fundadora & CTO" : "Co-Founder & CTO",
      company: "Raycast Core",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
      stars: 5,
    },
  ];

  return (
    <section id="pricing" className={`py-24 relative overflow-hidden border-b transition-colors duration-500 ${
      isLight ? 'bg-white border-neutral-200' : 'bg-[#090909] border-white/5'
    }`}>
      {/* Background radial soft orange element */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-orange-600/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* STATISTICS SUB-SECTION */}
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 mb-32 border-b pb-20 ${
          isLight ? 'border-neutral-200' : 'border-white/5'
        }`}>
          
          <div className="text-center md:text-left space-y-2">
            <span className="text-[11px] font-mono text-neutral-500 uppercase tracking-widest block">
              {language === 'pt' ? 'Ecossistema Ativo' : 'Active Ecosystem'}
            </span>
            <div className={`text-4xl md:text-5xl font-extrabold font-display flex items-center justify-center md:justify-start gap-2 ${
              isLight ? 'text-neutral-900' : 'text-white'
            }`}>
              <span>{usersCount.toLocaleString()}+</span>
              <span className="text-[10px] font-mono text-amber-600 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded font-bold">
                Syncing
              </span>
            </div>
            <p className={`text-xs ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`}>
              {language === 'pt' ? 'Terminais ativos de clientes conectados aos nossos canais de produção.' : 'Unique active client endpoints connected to production channels.'}
            </p>
          </div>

          <div className="text-center md:text-left space-y-2">
            <span className="text-[11px] font-mono text-neutral-500 uppercase tracking-widest block">
              {language === 'pt' ? 'Disponibilidade do Sistema' : 'System Availability'}
            </span>
            <div className={`text-4xl md:text-5xl font-extrabold font-display flex items-center justify-center md:justify-start gap-2 ${
              isLight ? 'text-neutral-900' : 'text-white'
            }`}>
              <span>{uptimePercent}%</span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <p className={`text-xs ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`}>
              {language === 'pt' ? 'Uptime total de API monitorado em tempo real por balanceadores de carga.' : 'Total API uptime monitored across dual-layer load balancers.'}
            </p>
          </div>

          <div className="text-center md:text-left space-y-2">
            <span className="text-[11px] font-mono text-neutral-500 uppercase tracking-widest block">
              {language === 'pt' ? 'Compilação de Recursos' : 'Asset Compilation'}
            </span>
            <div className={`text-4xl md:text-5xl font-extrabold font-display flex items-center justify-center md:justify-start gap-2 ${
              isLight ? 'text-neutral-900' : 'text-white'
            }`}>
              <span>0.12s</span>
              <span className="text-[10px] font-mono text-amber-600 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded font-bold">
                esbuild
              </span>
            </div>
            <p className={`text-xs ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`}>
              {language === 'pt' ? 'Bundles compilados em frações de segundo graças às amarrações em C++.' : 'Assets compiled in milliseconds using native high-speed esbuild bindings.'}
            </p>
          </div>

        </div>

        {/* TESTIMONIALS SUB-SECTION */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="font-mono text-xs text-amber-500 uppercase tracking-widest font-semibold block mb-4">
            {language === 'pt' ? 'Feedbacks e Parcerias' : 'Customer Endorsements'}
          </span>
          <h2 className={`font-display font-bold text-4xl md:text-[44px] leading-tight tracking-tight transition-colors ${
            isLight ? 'text-neutral-900' : 'text-white'
          }`}>
            {language === 'pt' ? 'Aprovado pelos times mais exigentes.' : 'Trusted by the most elite teams.'}
          </h2>
          <p className={`text-base mt-4 leading-relaxed ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`}>
            {language === 'pt' 
              ? 'Veja o que designers de produtos e arquitetos de software dizem sobre os padrões de design da COPIA.'
              : 'Read reviews from product designers, founders, and engineers utilizing the COPIA system.'}
          </p>
        </div>

        {/* Testimonials Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonialsList.map((test, idx) => (
            <TestimonialCard
              key={idx}
              quote={test.quote}
              author={test.author}
              role={test.role}
              company={test.company}
              avatar={test.avatar}
              stars={test.stars}
              theme={theme}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
