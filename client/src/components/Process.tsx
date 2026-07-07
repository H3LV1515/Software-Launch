import { useState } from 'react';
import { motion } from 'motion/react';
import { Database, Cpu, MapPin, TrendingUp } from 'lucide-react';
import { Language, translations } from '../lib/translations';

interface ProcessProps {
  language: Language;
  theme: 'light' | 'dark';
}

export default function Process({ language, theme }: ProcessProps) {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  const t = translations[language];
  const isLight = theme === 'light';

  const steps = [
    {
      num: '01',
      icon: <Database className="w-5 h-5" />,
      title: language === 'pt' ? 'Integração de Dados e IA' : 'Geological AI & Integration',
      desc: language === 'pt'
        ? 'Processamento avançado de dados sísmicos 2D/3D e dados de perfuração estruturados pelo nosso pipeline inteligente para identificar reservas potenciais.'
        : 'Advanced processing of 2D/3D seismic lines and wellbore logs structured by our intelligent pipelines to identify promising reservoir targets.',
    },
    {
      num: '02',
      icon: <Cpu className="w-5 h-5" />,
      title: language === 'pt' ? 'Simulação Termodinâmica' : 'Thermodynamic Simulation',
      desc: language === 'pt'
        ? 'Modelagem preditiva dinâmica de reservatórios de gás natural e óleo sob alta pressão, utilizando análises PVT avançadas para prever vazões.'
        : 'Dynamic predictive modeling of high-pressure natural gas and oil reservoirs, utilizing premium PVT analysis to simulate multi-phase flows.',
    },
    {
      num: '03',
      icon: <MapPin className="w-5 h-5" />,
      title: language === 'pt' ? 'Georreferenciamento Resiliente' : 'Offline Field GIS GIS',
      desc: language === 'pt'
        ? 'Monitoramento e georreferenciamento de ativos em campo com sincronização inteligente e total resiliência offline para equipes onshore/offshore.'
        : 'Field asset mapping and survey coordination with dynamic intelligent synchronization and complete offline durability for field teams.',
    },
    {
      num: '04',
      icon: <TrendingUp className="w-5 h-5" />,
      title: language === 'pt' ? 'Otimização e Eficiência' : 'Operational Yield & ROI',
      desc: language === 'pt'
        ? 'Redução drástica no tempo de decisão, minimização de falhas de sondagem, maior segurança operacional e mitigação inteligente de custos.'
        : 'Drastic reduction in decision times, minimized drilling hazards, maximized operational safety, and smart operational cost mitigation.',
    },
  ];

  return (
    <section id="process" className={`py-24 relative overflow-hidden transition-colors duration-500 ${
      isLight ? 'bg-neutral-100/30' : 'bg-[#090909]'
    }`}>
      {/* Background radial effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="font-mono text-xs text-amber-500 uppercase tracking-widest font-semibold block mb-4">
            {language === 'pt' ? 'Benefícios e Fluxo de Trabalho' : 'Benefits & Operational Workflow'}
          </span>
          <h2 className={`font-display font-bold text-4xl md:text-[44px] leading-tight tracking-tight transition-colors ${
            isLight ? 'text-neutral-900' : 'text-white'
          }`}>
            {language === 'pt' ? 'Como impulsionamos ' : 'How we maximize '}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-500 to-orange-600 font-extrabold">
              {language === 'pt' ? 'a produção energética.' : 'energy intelligence.'}
            </span>
          </h2>
          <p className={`text-base mt-4 leading-relaxed ${isLight ? 'text-neutral-600' : 'text-neutral-400'}`}>
            {language === 'pt' 
              ? 'Uma engenharia rigorosa focada em precisão científica, simulação termodinâmica avançada e segurança ambiental.'
              : 'Rigorous engineering focusing on high scientific precision, advanced thermodynamics, and secure field exploration.'}
          </p>
        </div>

        {/* The Timeline Steps Container */}
        <div className="relative mt-16">
          
          {/* Connecting Line Track */}
          <div className="absolute top-1/2 left-8 right-8 h-[2px] bg-gradient-to-r from-amber-500/10 via-amber-500/30 to-orange-500/10 -translate-y-1/2 hidden lg:block" />

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, idx) => {
              const isHovered = activeStep === idx;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  onMouseEnter={() => setActiveStep(idx)}
                  onMouseLeave={() => setActiveStep(null)}
                  className={`relative group flex flex-col items-start text-left border p-6 rounded-2xl transition-all duration-300 shadow-xl hover:-translate-y-1.5 ${
                    isLight 
                      ? 'bg-white border-neutral-200 hover:border-amber-500/30 shadow-neutral-100' 
                      : 'bg-neutral-900/60 hover:bg-[#151515] border-white/5 hover:border-amber-500/30'
                  }`}
                >
                  
                  {/* Step Num Icon bubble */}
                  <div className="flex items-center justify-between w-full mb-6">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
                      isHovered
                        ? 'bg-amber-500 text-black shadow-lg shadow-orange-500/20'
                        : isLight 
                          ? 'bg-neutral-100 border border-neutral-250 text-neutral-600'
                          : 'bg-[#101010] border border-white/10 text-neutral-400'
                    }`}>
                      {step.icon}
                    </div>
                    
                    <span className="font-mono text-xs font-bold text-neutral-400 group-hover:text-amber-500/60 transition-colors">
                      {step.num}
                    </span>
                  </div>

                  {/* Title & Desc */}
                  <div className="space-y-3">
                    <h3 className={`font-display font-bold text-lg transition-colors ${
                      isLight 
                        ? 'text-neutral-900 group-hover:text-amber-600' 
                        : 'text-white group-hover:text-amber-400'
                    }`}>
                      {step.title}
                    </h3>
                    <p className={`text-xs leading-relaxed font-sans ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`}>
                      {step.desc}
                    </p>
                  </div>

                  {/* Subtle Glowing Pulse Ring on Active Hover */}
                  {isHovered && (
                    <span className="absolute inset-x-0 bottom-0 h-1 bg-linear-to-r from-amber-500 to-orange-500 rounded-b-2xl" />
                  )}

                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
