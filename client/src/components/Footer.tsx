import React, { useState, FormEvent } from 'react';
import { Github, Twitter, Linkedin, MessageSquare, Send, Check } from 'lucide-react';
import CopiaLogo from './CopiaLogo';
import { Language, translations } from '../lib/translations';

interface FooterProps {
  language: Language;
  theme: 'light' | 'dark';
}

export default function Footer({ language, theme }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const t = translations[language];
  const isLight = theme === 'light';

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 3000);
  };

  const footerLinks = [
    {
      title: language === 'pt' ? 'Produtos' : 'Products',
      links: [
        { label: language === 'pt' ? 'Catálogo de Software' : 'Software Portal', href: '#software-hub' },
        { label: language === 'pt' ? 'Simulador de Reservatórios' : 'Reservoir Simulator', href: '#showcase' },
        { label: language === 'pt' ? 'Análise Sísmica & PVT' : 'Seismic & PVT Analysis', href: '#showcase' },
        { label: language === 'pt' ? 'Copia Colect Geotécnico' : 'Geotechnical Colect', href: '#showcase' },
      ],
    },
    {
      title: language === 'pt' ? 'Suporte' : 'Resources',
      links: [
        { label: language === 'pt' ? 'Documentação Técnica' : 'Technical Docs', href: '#' },
        { label: language === 'pt' ? 'Modelos de Impedância' : 'Impedance Models', href: '#' },
        { label: language === 'pt' ? 'Investigação e Artigos' : 'R&D Publications', href: '#' },
        { label: language === 'pt' ? 'Status dos Solvers' : 'Solvers Status', href: '#' },
      ],
    },
    {
      title: language === 'pt' ? 'Contacto' : 'Get in Touch',
      links: [
        { label: 'DPDT@cgc-angola.com', href: 'mailto:DPDT@cgc-angola.com' },
        { label: '+244 933 51 41 32', href: 'tel:+244933514132' },
        { label: language === 'pt' ? 'Luanda, Angola' : 'Luanda, Angola', href: '#' },
        { label: 'Copia Group CGC, SA', href: '#' },
      ],
    },
  ];

  return (
    <footer className={`border-t pt-20 pb-12 relative overflow-hidden text-left transition-colors duration-500 ${
      isLight ? 'bg-[#F9F6F0] border-neutral-200' : 'bg-[#090909] border-white/5'
    }`} id="main-footer">
      
      {/* Decorative vertical bounds */}
      <div className={`absolute top-0 left-12 bottom-0 w-[1px] hidden lg:block ${isLight ? 'bg-neutral-200/50' : 'bg-white/[0.02]'}`} />
      <div className={`absolute top-0 right-12 bottom-0 w-[1px] hidden lg:block ${isLight ? 'bg-neutral-200/50' : 'bg-white/[0.02]'}`} />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Top block: Links + Newsletter */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16">
          
          {/* Brand Col */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <a href="#" className="flex items-center gap-3 group">
              <CopiaLogo size={36} showTextSides={false} className="transition-transform group-hover:scale-105" />
              <div className="flex flex-col">
                <span className={`font-display font-extrabold text-sm tracking-wider uppercase leading-none ${
                  isLight ? 'text-neutral-900' : 'text-white'
                }`}>
                  Copia Group (CGC)
                </span>
                <span className="text-[9px] text-neutral-500 font-mono tracking-widest mt-0.5">DPDT Portal</span>
              </div>
            </a>
            <p className={`text-xs leading-relaxed max-w-sm ${isLight ? 'text-neutral-600' : 'text-neutral-400'}`}>
              {language === 'pt'
                ? 'Departamento de Pesquisa, Desenvolvimento e Tecnologia (DPDT) da Copia Group. Soluções de alta performance em Engenharia de Reservatórios, Análise Sísmica, Termodinâmica PVT e Geotecnia para o setor de energia.'
                : 'Department of Research, Development, and Technology (DPDT) of Copia Group. High-performance Reservoir Engineering, Seismic Analysis, PVT Thermodynamics, and Geotechnical solutions for the energy sector.'}
            </p>
            
            {/* Social channels */}
            <div className="flex items-center gap-3.5">
              <a href="#" className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
                isLight 
                  ? 'bg-neutral-100 border border-neutral-200 text-neutral-600 hover:bg-neutral-200 hover:text-black' 
                  : 'bg-white/5 border border-white/5 text-neutral-400 hover:text-white hover:bg-white/10'
              }`}>
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
                isLight 
                  ? 'bg-neutral-100 border border-neutral-200 text-neutral-600 hover:bg-neutral-200 hover:text-black' 
                  : 'bg-white/5 border border-white/5 text-neutral-400 hover:text-white hover:bg-white/10'
              }`}>
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
                isLight 
                  ? 'bg-neutral-100 border border-neutral-200 text-neutral-600 hover:bg-neutral-200 hover:text-black' 
                  : 'bg-white/5 border border-white/5 text-neutral-400 hover:text-white hover:bg-white/10'
              }`}>
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
                isLight 
                  ? 'bg-neutral-100 border border-neutral-200 text-neutral-600 hover:bg-neutral-200 hover:text-black' 
                  : 'bg-white/5 border border-white/5 text-neutral-400 hover:text-white hover:bg-white/10'
              }`}>
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-5 grid grid-cols-3 gap-4">
            {footerLinks.map((col, index) => (
              <div key={index} className="flex flex-col gap-4">
                <h4 className={`text-xs font-bold uppercase tracking-wider font-display ${
                  isLight ? 'text-neutral-900' : 'text-white'
                }`}>
                  {col.title}
                </h4>
                <ul className="space-y-2.5">
                  {col.links.map((link, linkIdx) => (
                    <li key={linkIdx} className="text-left">
                      <a
                        href={link.href}
                        className={`text-xs transition-colors ${
                          isLight ? 'text-neutral-600 hover:text-amber-600' : 'text-neutral-400 hover:text-amber-400'
                        }`}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h4 className={`text-xs font-bold uppercase tracking-wider font-display ${
              isLight ? 'text-neutral-900' : 'text-white'
            }`}>
              {language === 'pt' ? 'Assine o Informativo' : 'Subscribe to Changelog'}
            </h4>
            <p className={`text-xs leading-relaxed ${isLight ? 'text-neutral-600' : 'text-neutral-400'}`}>
              {language === 'pt'
                ? 'Receba novidades sobre novos softwares, atualizações de licenças e revisões de código de forma direta.'
                : 'Get raw compilation updates, customized design patches, and design system reviews.'}
            </p>

            <form onSubmit={handleSubscribe} className="relative mt-2">
              <input
                type="email"
                required
                placeholder="developer@copia.io"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full rounded-xl py-3 pl-4 pr-12 text-xs focus:outline-hidden transition-colors border ${
                  isLight 
                    ? 'bg-neutral-100 border-neutral-300 text-neutral-900 placeholder-neutral-400 focus:border-amber-500' 
                    : 'bg-neutral-900 border-white/5 text-white placeholder-neutral-600 focus:border-amber-500'
                }`}
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 w-9 h-9 rounded-lg bg-amber-500 hover:bg-amber-400 flex items-center justify-center text-black active:scale-95 transition-all"
                aria-label="Submit subscription"
              >
                {subscribed ? <Check className="w-4 h-4 text-black" /> : <Send className="w-3.5 h-3.5" />}
              </button>
            </form>
            {subscribed && (
              <span className="text-[10px] text-emerald-500 font-mono mt-1 text-left">✓ {language === 'pt' ? 'Pronto! Você foi inscrito.' : 'Thanks! Welcome to our developer loop.'}</span>
            )}
          </div>

        </div>

        {/* Bottom Block: Legal + Copy */}
        <div className={`pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4 ${
          isLight ? 'border-neutral-200' : 'border-white/5'
        }`}>
          <span className="text-[11px] font-mono text-neutral-500">
            © 2026 DPDT - Copia Group of Companies, SA. {language === 'pt' ? 'Todos os direitos reservados.' : 'All rights reserved.'}
          </span>
          <div className="flex gap-6">
            <a href="#" className="text-[11px] font-mono text-neutral-500 hover:text-neutral-400 transition-colors">
              {language === 'pt' ? 'Privacidade' : 'Privacy Policy'}
            </a>
            <a href="#" className="text-[11px] font-mono text-neutral-500 hover:text-neutral-400 transition-colors">
              {language === 'pt' ? 'Termos' : 'Terms of Service'}
            </a>
            <a href="#" className="text-[11px] font-mono text-neutral-500 hover:text-neutral-400 transition-colors">
              Security
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
