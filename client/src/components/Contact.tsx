import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Building, ArrowRight, ShieldCheck } from 'lucide-react';
import { Language } from '../lib/translations';

interface ContactProps {
  language: Language;
  theme: 'light' | 'dark';
}

const contactTranslations = {
  pt: {
    title: 'Fale Connosco',
    subtitle: 'Entre em contacto com a nossa equipa de engenharia e tecnologia para demonstrações ou soluções sob medida.',
    labelName: 'Nome Completo',
    labelEmail: 'Email Corporativo',
    labelSubject: 'Assunto',
    labelMessage: 'Sua Mensagem',
    placeholderName: 'ex: Dr. António Manuel',
    placeholderEmail: 'ex: antonio.manuel@empresa.ao',
    placeholderMessage: 'Escreva a sua mensagem aqui...',
    subjectOption1: 'Inquérito Geral / Parceria',
    subjectOption2: 'COPIA Seis (Interpretação Sísmica)',
    subjectOption3: 'COPIA DynamicSim (Simulador Gás)',
    subjectOption4: 'COPIA Digital Lab (Plataforma 3D)',
    subjectOption5: 'COPIA Colect (Coleta Campo Offline)',
    btnSubmit: 'Enviar Mensagem',
    btnSubmitting: 'A enviar...',
    successTitle: 'Mensagem Enviada!',
    successDesc: 'Obrigado pelo seu contacto. A equipa do DPDT (Pesquisa, Desenvolvimento e Tecnologia) analisará o seu pedido e responderá em menos de 24 horas.',
    officeTitle: 'Sede Principal DPDT',
    officeAddress: 'Edifício Copia Group, Luanda, Angola',
    phoneLabel: 'Telefone',
    emailLabel: 'Email de Suporte',
    infoTitle: 'Informações de Contacto',
    infoDesc: 'Estamos disponíveis para reuniões presenciais em nossa sede em Luanda ou sessões de demonstração virtual seguras de todos os nossos simuladores.'
  },
  en: {
    title: 'Get In Touch',
    subtitle: 'Reach out to our engineering and technology team for software trials, live demonstrations, or customized solutions.',
    labelName: 'Full Name',
    labelEmail: 'Corporate Email',
    labelSubject: 'Subject',
    labelMessage: 'Your Message',
    placeholderName: 'e.g. John Doe',
    placeholderEmail: 'e.g. john.doe@company.com',
    placeholderMessage: 'Write your message here...',
    subjectOption1: 'General Inquiry / Partnership',
    subjectOption2: 'COPIA Seis (Seismic Interpretation)',
    subjectOption3: 'COPIA DynamicSim (Gas Simulator)',
    subjectOption4: 'COPIA Digital Lab (3D Platform)',
    subjectOption5: 'COPIA Colect (Offline Field Survey)',
    btnSubmit: 'Send Message',
    btnSubmitting: 'Sending...',
    successTitle: 'Message Sent!',
    successDesc: 'Thank you for contacting us. The DPDT (Research, Development & Technology) team will analyze your request and respond within 24 hours.',
    officeTitle: 'DPDT Headquarters',
    officeAddress: 'Copia Group Building, Luanda, Angola',
    phoneLabel: 'Phone',
    emailLabel: 'Support Email',
    infoTitle: 'Contact Information',
    infoDesc: 'We are available for physical meetings at our headquarters in Luanda or secure online demonstration sessions of all our simulation platforms.'
  }
};

export default function Contact({ language, theme }: ContactProps) {
  const isLight = theme === 'light';
  const t = contactTranslations[language];

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'general',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    // Simulate real database transmission or API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', subject: 'general', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className={`py-28 relative overflow-hidden border-t transition-colors duration-500 ${
      isLight ? 'bg-white border-neutral-200' : 'bg-[#101010] border-white/5'
    }`}>
      {/* Background radial glow */}
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-12 left-1/4 w-[300px] h-[300px] bg-orange-500/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="font-mono text-xs text-amber-500 uppercase tracking-widest font-semibold block">
            {language === 'pt' ? 'DIREÇÃO DE TECNOLOGIA' : 'TECHNOLOGY DIRECTORATE'}
          </span>
          <h2 className={`font-display text-3xl md:text-4xl lg:text-[40px] leading-tight font-extrabold tracking-tight transition-colors ${
            isLight ? 'text-neutral-900' : 'text-white'
          }`}>
            {t.title}
          </h2>
          <p className={`text-sm md:text-base leading-relaxed ${isLight ? 'text-neutral-600' : 'text-neutral-400'}`}>
            {t.subtitle}
          </p>
        </div>

        {/* Contact Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Corporate Information & Cards */}
          <div className="lg:col-span-5 space-y-8">
            
            <div className={`border rounded-2xl p-6 md:p-8 space-y-6 ${
              isLight ? 'bg-neutral-50/50 border-neutral-200' : 'bg-neutral-900/50 border-white/5 backdrop-blur-md'
            }`}>
              <h3 className={`font-display text-xl font-bold ${isLight ? 'text-neutral-900' : 'text-white'}`}>
                {t.infoTitle}
              </h3>
              <p className={`text-sm leading-relaxed ${isLight ? 'text-neutral-600' : 'text-neutral-400'}`}>
                {t.infoDesc}
              </p>

              <div className="space-y-4 pt-2">
                
                {/* Headquarters Location */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className={`text-xs font-bold uppercase tracking-wider font-mono ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`}>
                      {t.officeTitle}
                    </h4>
                    <p className={`text-sm mt-0.5 font-semibold ${isLight ? 'text-neutral-900' : 'text-white'}`}>
                      {t.officeAddress}
                    </p>
                  </div>
                </div>

                {/* Corporate Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className={`text-xs font-bold uppercase tracking-wider font-mono ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`}>
                      {t.phoneLabel}
                    </h4>
                    <p className={`text-sm mt-0.5 font-semibold ${isLight ? 'text-neutral-900' : 'text-white'}`}>
                      +244 923 000 000
                    </p>
                  </div>
                </div>

                {/* Support Email */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className={`text-xs font-bold uppercase tracking-wider font-mono ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`}>
                      {t.emailLabel}
                    </h4>
                    <p className={`text-sm mt-0.5 font-semibold text-amber-500 hover:underline`}>
                      DPDT@cgc-angola.com
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Safety badge and certificates */}
            <div className={`border rounded-2xl p-6 flex items-center gap-4 ${
              isLight ? 'bg-neutral-50/30 border-neutral-150' : 'bg-neutral-950/20 border-white/5'
            }`}>
              <ShieldCheck className="w-8 h-8 text-emerald-500 shrink-0" />
              <div className="text-left">
                <h4 className={`text-xs font-mono font-bold ${isLight ? 'text-neutral-800' : 'text-neutral-200'}`}>
                  ISO 27001 SECURE PLATFORM
                </h4>
                <p className={`text-[11px] ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`}>
                  {language === 'pt' 
                    ? 'Todos os dados enviados via formulário são cifrados com criptografia de ponta a ponta.' 
                    : 'All communication packets transmitted are military-grade end-to-end encrypted.'}
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            
            <div className={`border rounded-[24px] p-8 md:p-10 relative overflow-hidden ${
              isLight ? 'bg-[#FDFBF7] border-neutral-200' : 'bg-[#151515] border-white/5'
            }`}>
              
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6 text-left"
                  >
                    
                    {/* Name input */}
                    <div className="space-y-2">
                      <label className={`text-xs font-bold uppercase tracking-wider font-mono block ${
                        isLight ? 'text-neutral-700' : 'text-neutral-300'
                      }`}>
                        {t.labelName} <span className="text-amber-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder={t.placeholderName}
                        className={`w-full px-4 py-3 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all ${
                          isLight 
                            ? 'bg-white border-neutral-300 text-neutral-900 placeholder-neutral-400 focus:border-neutral-400' 
                            : 'bg-neutral-900 border-white/10 text-white placeholder-neutral-600 focus:border-white/20'
                        }`}
                      />
                    </div>

                    {/* Email input */}
                    <div className="space-y-2">
                      <label className={`text-xs font-bold uppercase tracking-wider font-mono block ${
                        isLight ? 'text-neutral-700' : 'text-neutral-300'
                      }`}>
                        {t.labelEmail} <span className="text-amber-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder={t.placeholderEmail}
                        className={`w-full px-4 py-3 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all ${
                          isLight 
                            ? 'bg-white border-neutral-300 text-neutral-900 placeholder-neutral-400 focus:border-neutral-400' 
                            : 'bg-neutral-900 border-white/10 text-white placeholder-neutral-600 focus:border-white/20'
                        }`}
                      />
                    </div>

                    {/* Subject Selector dropdown */}
                    <div className="space-y-2">
                      <label className={`text-xs font-bold uppercase tracking-wider font-mono block ${
                        isLight ? 'text-neutral-700' : 'text-neutral-300'
                      }`}>
                        {t.labelSubject}
                      </label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className={`w-full px-4 py-3 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all appearance-none cursor-pointer ${
                          isLight 
                            ? 'bg-white border-neutral-300 text-neutral-900 focus:border-neutral-400' 
                            : 'bg-neutral-900 border-white/10 text-white focus:border-white/20'
                        }`}
                      >
                        <option value="general">{t.subjectOption1}</option>
                        <option value="seis">{t.subjectOption2}</option>
                        <option value="dynsim">{t.subjectOption3}</option>
                        <option value="digilab">{t.subjectOption4}</option>
                        <option value="colect">{t.subjectOption5}</option>
                      </select>
                    </div>

                    {/* Message body */}
                    <div className="space-y-2">
                      <label className={`text-xs font-bold uppercase tracking-wider font-mono block ${
                        isLight ? 'text-neutral-700' : 'text-neutral-300'
                      }`}>
                        {t.labelMessage} <span className="text-amber-500">*</span>
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder={t.placeholderMessage}
                        className={`w-full px-4 py-3 text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all resize-none ${
                          isLight 
                            ? 'bg-white border-neutral-300 text-neutral-900 placeholder-neutral-400 focus:border-neutral-400' 
                            : 'bg-neutral-900 border-white/10 text-white placeholder-neutral-600 focus:border-white/20'
                        }`}
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`w-full px-6 py-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2 cursor-pointer transition-all ${
                        isSubmitting 
                          ? 'bg-amber-500/50 text-black/60 cursor-not-allowed' 
                          : 'bg-amber-500 hover:bg-amber-400 text-black active:scale-[0.99] shadow-lg shadow-orange-500/10'
                      }`}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                          <span>{t.btnSubmitting}</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>{t.btnSubmit}</span>
                        </>
                      )}
                    </button>

                  </motion.form>
                ) : (
                  <motion.div
                    key="success-screen"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-12 px-6 flex flex-col items-center text-center space-y-6"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <div className="space-y-2">
                      <h3 className={`font-display text-2xl font-bold ${isLight ? 'text-neutral-900' : 'text-white'}`}>
                        {t.successTitle}
                      </h3>
                      <p className={`text-sm leading-relaxed max-w-md ${isLight ? 'text-neutral-600' : 'text-neutral-400'}`}>
                        {t.successDesc}
                      </p>
                    </div>

                    <button
                      onClick={() => setIsSuccess(false)}
                      className={`px-6 py-3 rounded-xl text-xs font-bold border flex items-center gap-2 cursor-pointer transition-all ${
                        isLight 
                          ? 'bg-neutral-100 hover:bg-neutral-200 border-neutral-300 text-neutral-800' 
                          : 'bg-white/5 hover:bg-white/10 border-white/10 text-white'
                      }`}
                    >
                      <span>{language === 'pt' ? 'Enviar outro inquérito' : 'Send another inquiry'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
