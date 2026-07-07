import { motion } from 'motion/react';
import { ArrowRight, Sparkles, Mail } from 'lucide-react';
import { Language, translations } from '../lib/translations';

interface CTASectionProps {
  language: Language;
  theme: 'light' | 'dark';
}

export default function CTASection({ language, theme }: CTASectionProps) {
  const t = translations[language];
  const isLight = theme === 'light';

  return (
    <section className={`py-32 relative overflow-hidden transition-colors duration-500 ${
      isLight ? 'bg-[#F9F6F0]' : 'bg-[#090909]'
    }`} id="cta-section">
      {/* Heavy orange glow centered on CTA block */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-amber-500/10 dark:bg-amber-500/15 rounded-full blur-[150px] pointer-events-none animate-pulse-slow" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.01)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Core CTA Box card container */}
        <div className={`rounded-[32px] p-10 md:p-16 text-center relative overflow-hidden shadow-2xl backdrop-blur-md border transition-all duration-500 ${
          isLight 
            ? 'bg-white border-neutral-200' 
            : 'bg-linear-to-b from-neutral-900/80 to-neutral-950/90 border-white/5'
        }`}>
          
          {/* Accent decoration inside CTA Card */}
          <div className="absolute top-0 inset-x-0 h-[1px] bg-linear-to-r from-transparent via-amber-500/40 to-transparent" />
          <div className="absolute bottom-0 inset-x-0 h-[1px] bg-linear-to-r from-transparent via-orange-500/20 to-transparent" />

          {/* Floating Sparkle Pill */}
          <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md mb-8 border ${
            isLight 
              ? 'bg-neutral-100 border-neutral-250 text-neutral-800' 
              : 'bg-white/5 border-white/10 text-neutral-200'
          }`}>
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span className="font-mono text-[10px] tracking-widest text-amber-600 dark:text-amber-400 uppercase font-bold">
              {language === 'pt' ? 'PORTFÓLIO DE SOFTWARES ATIVO' : 'ACTIVE SOFTWARE PORTAL'}
            </span>
          </div>

          {/* Large Header */}
          <h2 className={`font-display font-extrabold text-4xl md:text-5xl leading-tight tracking-tight max-w-2xl mx-auto transition-colors ${
            isLight ? 'text-neutral-900' : 'text-white'
          }`}>
            {language === 'pt' ? 'Pronto para lançar a sua ' : 'Ready to design the next '}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-500 via-orange-600 to-amber-400 font-extrabold">
              {language === 'pt' ? 'próxima obra-prima?' : 'legendary platform?'}
            </span>
          </h2>

          {/* Subtitle description */}
          <p className={`text-sm md:text-base mt-6 max-w-xl mx-auto leading-relaxed transition-colors ${
            isLight ? 'text-neutral-600' : 'text-neutral-400'
          }`}>
            {language === 'pt'
              ? 'Obtenha acesso imediato às nossas soluções de Inteligência Artificial para geociências, simulação dinâmica de reservatórios de gás e coleta de campo georreferenciada de alta precisão.'
              : 'Request direct evaluation access to our advanced AI seismic interpretation tools, dynamic PVT gas reservoir simulators, and robust offline field GIS PWAs.'}
          </p>

          {/* Action Row */}
          <div className="flex flex-wrap gap-4 items-center justify-center mt-10">
            
            <motion.a
              href="#software-hub"
              whileHover={{ scale: 1.03, boxShadow: '0 0 25px rgba(245, 158, 11, 0.45)' }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-sm font-bold text-black flex items-center gap-2 group shadow-xl shadow-orange-500/15"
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

          </div>

          {/* Small print note */}
          <p className={`text-[11px] font-mono mt-8 ${isLight ? 'text-neutral-500' : 'text-neutral-600'}`}>
            {language === 'pt' ? 'Inovação e conformidade tecnológica para exploração de Petróleo, Gás Natural e Biocombustíveis.' : 'Technological innovation and absolute compliance for Oil, Natural Gas, and Biofuels.'}
          </p>

        </div>

      </div>
    </section>
  );
}
