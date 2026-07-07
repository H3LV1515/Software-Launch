import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { Language, translations } from '../lib/translations';

interface AccordionItemProps {
  key?: any;
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  theme: 'light' | 'dark';
}

function AccordionItem({ question, answer, isOpen, onToggle, theme }: AccordionItemProps) {
  const isLight = theme === 'light';

  return (
    <div
      className={`border rounded-2xl transition-all duration-300 overflow-hidden ${
        isOpen 
          ? isLight 
            ? 'border-amber-500/40 shadow-lg shadow-amber-500/5 bg-white' 
            : 'border-amber-500/30 shadow-lg shadow-orange-500/5 bg-[#151515]' 
          : isLight 
            ? 'border-neutral-200 bg-white' 
            : 'border-white/5 bg-[#151515]'
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-6 text-left focus:outline-hidden relative group"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-4">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
            isOpen 
              ? 'bg-amber-500/10 text-amber-500' 
              : isLight 
                ? 'bg-neutral-100 text-neutral-500 group-hover:text-amber-600' 
                : 'bg-[#101010] text-neutral-400 group-hover:text-white'
          }`}>
            <HelpCircle className="w-4 h-4" />
          </div>
          <span className={`font-display font-bold transition-colors text-sm md:text-base ${
            isOpen 
              ? isLight ? 'text-amber-600' : 'text-amber-400' 
              : isLight ? 'text-neutral-800 group-hover:text-amber-600' : 'text-white group-hover:text-amber-400'
          }`}>
            {question}
          </span>
        </div>
        <ChevronDown
          className={`w-5 h-5 text-neutral-400 transition-transform duration-300 ${
            isOpen ? 'rotate-180 text-amber-500' : 'group-hover:text-amber-500'
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <div className={`px-6 pb-6 pt-1 text-sm md:text-base leading-relaxed font-sans pl-18 border-t ${
              isLight 
                ? 'text-neutral-600 border-neutral-100 bg-neutral-50/50' 
                : 'text-neutral-400 border-white/5 bg-[#101010]/30'
            }`}>
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface FAQProps {
  language: Language;
  theme: 'light' | 'dark';
}

export default function FAQ({ language, theme }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const t = translations[language];
  const isLight = theme === 'light';

  const faqItems = [
    {
      question: language === 'pt'
        ? 'A COPIA é compatível com React 19 e Next.js Server Components?'
        : 'Is COPIA compatible with React 19 and Next.js Server Components?',
      answer: language === 'pt'
        ? 'Sim! Nossas rotas e componentes são projetados para React 19 e Vite, utilizando rotas seguras do Express do lado do servidor para ocultar chaves sensíveis de API do cliente.'
        : 'Yes! Aether and COPIA are fully compatible with React 19, Vite, and standard Next.js architectures, utilizing server-side routing so credentials never leak to clients.',
    },
    {
      question: language === 'pt'
        ? 'Como vocês garantem a segurança de chaves secretas de API?'
        : 'How do you handle private API keys and tokens securely?',
      answer: language === 'pt'
        ? 'Utilizamos um fluxo full-stack com rotas proxy no Express. As chamadas à API do Gemini e outros serviços ocorrem do lado do servidor (com process.env), sem expor chaves ao navegador.'
        : 'All keys and sensitive interactions are managed through isolated Express proxy routes on the backend. No developer tokens are ever exposed to the client browser.',
    },
    {
      question: language === 'pt'
        ? 'Como posso personalizar as categorias e softwares listados no portal?'
        : 'How can I customize categories and published software inside the portal?',
      answer: language === 'pt'
        ? 'As categorias e softwares estão estruturados no arquivo `src/lib/translations.ts`. Você pode adicionar novos softwares estáticos lá ou clicar no botão "Publicar Novo Software" para salvá-los temporariamente na memória!'
        : 'The software records are declared statically inside `src/lib/translations.ts`. You can edit them directly there or use the "Publish New Software" action form to add them on-the-fly.',
    },
    {
      question: language === 'pt'
        ? 'Vocês oferecem planos personalizados para startups de tecnologia?'
        : 'Do you offer custom tailored support packages for tech startups?',
      answer: language === 'pt'
        ? 'Sim! Oferecemos assessoria arquitetônica de interfaces e integrações de banco de dados robustos (como Firestore ou PostgreSQL). Fale conosco.'
        : 'Absolutely! Our engineering coordinators are available to design databases setups (such as Firestore or PostgreSQL) and high-fidelity layouts for scaling startups.',
    },
    {
      question: language === 'pt'
        ? 'Há suporte offline e persistência local disponível?'
        : 'Is there a self-hosted offline mode available for local prototyping?',
      answer: language === 'pt'
        ? 'Sim! Nossa aplicação persiste suas publicações locais na memória de estado reativo, adaptando layouts dinamicamente mesmo sem conexões externas à internet.'
        : 'Yes! Dynamic updates, software publishing additions, and localization filters work instantly offline, maintaining premium aesthetics without requiring server hits.',
    },
  ];

  return (
    <section id="faq" className={`py-24 relative overflow-hidden border-b transition-colors duration-500 ${
      isLight ? 'bg-white border-neutral-200' : 'bg-[#101010] border-white/5'
    }`}>
      {/* Background soft glow element */}
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-orange-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-xs text-amber-500 uppercase tracking-widest font-semibold block mb-4">
            {t.faqTitle}
          </span>
          <h2 className={`font-display font-bold text-3xl md:text-4xl leading-tight tracking-tight transition-colors ${
            isLight ? 'text-neutral-900' : 'text-white'
          }`}>
            {language === 'pt' ? 'Ainda tem dúvidas? Nós ' : "Still have questions? We've "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-500 to-orange-600 font-extrabold">
              {language === 'pt' ? 'ajudamos você.' : 'got you covered.'}
            </span>
          </h2>
          <p className={`text-sm mt-3 leading-relaxed ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`}>
            {t.faqSubtitle}
          </p>
        </div>

        {/* FAQ List Accordions */}
        <div className="space-y-4">
          {faqItems.map((item, idx) => (
            <AccordionItem
              key={idx}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === idx}
              onToggle={() => setOpenIndex(openIndex === idx ? null : idx)}
              theme={theme}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
