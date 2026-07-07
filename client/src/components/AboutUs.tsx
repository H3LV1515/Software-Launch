import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, ShieldCheck, Activity, Brain, Layers, ChevronRight, HardHat, Compass, Landmark } from 'lucide-react';
import { Language } from '../lib/translations';

interface AboutUsProps {
  language: Language;
  theme: 'light' | 'dark';
}

export default function AboutUs({ language, theme }: AboutUsProps) {
  const isLight = theme === 'light';
  const isPt = language === 'pt';

  const [activeTab, setActiveTab] = useState<'legacy' | 'dpdt' | 'synergy'>('legacy');

  const stats = [
    {
      value: '2015',
      labelPt: 'Ano de Fundação',
      labelEn: 'Founded In',
      descPt: 'Mais de uma década construindo soberania de engenharia em Angola.',
      descEn: 'Over a decade of establishing engineering sovereignty in Angola.',
      color: 'from-amber-500 to-orange-500'
    },
    {
      value: '2.172 MW',
      labelPt: 'Caculo Cabaça',
      labelEn: 'Caculo Cabaça',
      descPt: 'Fiscalização líder da maior obra de infraestrutura civil ativa do país.',
      descEn: 'Lead supervision of the country\'s largest active civil infrastructure.',
      color: 'from-orange-500 to-amber-600'
    },
    {
      value: 'ISO 9001',
      labelPt: 'Excelência Certificada',
      labelEn: 'Certified Quality',
      descPt: 'Conformidade e rigor técnico com padrões globais de governança.',
      descEn: 'Compliance and technical rigor aligned with global governance.',
      color: 'from-amber-600 to-amber-400'
    },
    {
      value: 'AI & ML',
      labelPt: 'Tecnologia Avançada',
      labelEn: 'Advanced Tech',
      descPt: 'Inteligência Artificial e Machine Learning no centro das soluções de geociência.',
      descEn: 'Artificial Intelligence and Machine Learning powering geosciences.',
      color: 'from-amber-500 to-yellow-500'
    }
  ];

  return (
    <section id="about" className={`py-28 relative overflow-hidden transition-colors duration-500 ${
      isLight ? 'bg-white border-y border-neutral-200' : 'bg-[#090909] border-y border-white/5'
    }`}>
      {/* Visual Ambient Background Decorators */}
      <div className="absolute top-1/3 right-0 w-[450px] h-[450px] bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-[450px] h-[450px] bg-orange-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* BLOCK 1: Banner Header with Authority Title */}
        <div className="max-w-4xl mx-auto text-center mb-20 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-semibold text-amber-500 font-mono tracking-wider uppercase"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
            <span>{isPt ? 'Sobre Nós • Ecossistema Copia' : 'About Us • Copia Ecosystem'}</span>
          </motion.div>

          <h2 className={`font-display text-3xl md:text-5xl lg:text-[52px] leading-tight font-extrabold tracking-tight transition-colors ${
            isLight ? 'text-neutral-900' : 'text-white'
          }`}>
            {isPt 
              ? 'Copia Group & DPDT: Engenharia de Matriz com Inteligência Digital'
              : 'Copia Group & DPDT: Heavy Engineering with Digital Intelligence'}
          </h2>
          <p className={`text-base md:text-lg max-w-2xl mx-auto ${
            isLight ? 'text-neutral-600' : 'text-neutral-400'
          }`}>
            {isPt
              ? 'Unindo o mundo físico da engenharia de grandes infraestruturas com a inteligência artificial preditiva do nosso braço tecnológico.'
              : 'Unifying the physical world of complex heavy engineering with predictive artificial intelligence from our tech division.'}
          </p>
        </div>

        {/* BLOCK 2: Two-Column Narrative Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-20">
          
          {/* Column Left: The Legacy of CGC */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className={`p-8 md:p-10 rounded-3xl border text-left space-y-6 ${
              isLight 
                ? 'bg-neutral-50/50 border-neutral-200' 
                : 'bg-neutral-900/30 border-white/5'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                <Landmark className="w-5 h-5 text-amber-500" />
              </div>
              <span className="font-mono text-xs font-bold text-amber-500 uppercase tracking-widest">
                Copia Group of Companies, S.A.
              </span>
            </div>

            <h3 className={`font-display text-2xl font-bold tracking-tight ${
              isLight ? 'text-neutral-900' : 'text-white'
            }`}>
              {isPt 
                ? 'O Legado e o Peso Operacional da CGC em Angola'
                : 'The Legacy & Operational Impact of CGC in Angola'}
            </h3>

            <div className={`space-y-4 text-sm leading-relaxed ${
              isLight ? 'text-neutral-600' : 'text-neutral-400'
            }`}>
              <p>
                {isPt ? (
                  <>
                    Fundada em <strong>2015</strong>, com sede no centro financeiro de <strong>Talatona, Luanda</strong>, a Copia Group of Companies, S.A. consolidou-se como uma força proeminente e referência nacional em engenharia, fiscalização de obras civis complexas e desenvolvimento tecnológico. O grupo guia-se pelo rigor metodológico e conformidade máxima com os padrões mundiais de segurança.
                  </>
                ) : (
                  <>
                    Founded in <strong>2015</strong>, headquartered in the financial hub of <strong>Talatona, Luanda</strong>, Copia Group of Companies, S.A. has established itself as a national champion and reference point in heavy civil works supervision, structural engineering, and geological acquisitions.
                  </>
                )}
              </p>
              <p>
                {isPt ? (
                  <>
                    Como marco incontestável de sua autoridade operacional, o grupo lidera o prestigioso <strong>Consórcio AIBC</strong> na fiscalização integral do <strong>Aproveitamento Hidroelétrico de Caculo Cabaça</strong>. Situado no rio Kwanza, o empreendimento contará com uma imponente capacidade instalada de <strong>2.172 MW</strong> e tem conclusão projetada para 2027. Trata-se da maior obra de infraestrutura civil ativa em Angola e um dos maiores marcos estruturais de todo o continente africano.
                  </>
                ) : (
                  <>
                    Demonstrating absolute operational authority, the group leads the prestigious <strong>AIBC Consortium</strong> in supervising the <strong>Caculo Cabaça Hydroelectric Project</strong>. Situated on the Kwanza River, the project delivers <strong>2,172 MW</strong> of clean energy capacity by 2027, representing the largest active civil infrastructure work in Angola.
                  </>
                )}
              </p>
              <p>
                {isPt ? (
                  <>
                    Este legado físico é apoiado pela certificação internacional de gestão de qualidade <strong>ISO 9001:2015</strong>, que rege as operações de topografia geofísica (magnetometria, gravimetria), aquisição de dados sísmicos onshore e auditorias rígidas de engenharia.
                  </>
                ) : (
                  <>
                    Our physical engineering legacy is supported by international <strong>ISO 9001:2015</strong> quality management certification, governing geophysical surveying (magnetometry, gravimetry), onshore seismic campaigns, and rigorous structural safety audits.
                  </>
                )}
              </p>
            </div>

            <div className="pt-4 border-t border-white/5 grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider block">{isPt ? 'SEDE' : 'HEADQUARTERS'}</span>
                <span className={`text-xs font-semibold ${isLight ? 'text-neutral-800' : 'text-neutral-200'}`}>Talatona, Luanda, AO</span>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider block">{isPt ? 'CAPACIDADE HIDRO' : 'HYDRO CAPACITY'}</span>
                <span className={`text-xs font-semibold ${isLight ? 'text-neutral-800' : 'text-neutral-200'}`}>2.172 MW • Rio Kwanza</span>
              </div>
            </div>
          </motion.div>

          {/* Column Right: DPDT Tech Vision */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className={`p-8 md:p-10 rounded-3xl border text-left space-y-6 ${
              isLight 
                ? 'bg-neutral-50/50 border-neutral-200' 
                : 'bg-neutral-900/30 border-white/5'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                <Brain className="w-5 h-5 text-amber-500" />
              </div>
              <span className="font-mono text-xs font-bold text-amber-500 uppercase tracking-widest">
                DPDT (Research & Technology)
              </span>
            </div>

            <h3 className={`font-display text-2xl font-bold tracking-tight ${
              isLight ? 'text-neutral-900' : 'text-white'
            }`}>
              {isPt 
                ? 'A Visão de Futuro, IA e Desenvolvimento pelo DPDT'
                : 'Strategic Futures: Artificial Intelligence & Custom Software'}
            </h3>

            <div className={`space-y-4 text-sm leading-relaxed ${
              isLight ? 'text-neutral-600' : 'text-neutral-400'
            }`}>
              <p>
                {isPt ? (
                  <>
                    O <strong>Departamento de Pesquisa, Desenvolvimento e Tecnologia (DPDT)</strong> funciona como o cérebro inovador e motor científico do Copia Group. Nossa missão é desenhar e codificar softwares avançados que preenchem o espaço entre a complexidade física do terreno e a inteligência computacional.
                  </>
                ) : (
                  <>
                    The <strong>Department of Research, Development, and Technology (DPDT)</strong> operates as the innovative brain and scientific engine of the Copia Group. Our mission is to engineer high-fidelity software bridging complex field assets with computational analytics.
                  </>
                )}
              </p>
              <p>
                {isPt ? (
                  <>
                    Aplicamos algoritmos nativos de <strong>Inteligência Artificial (IA)</strong> e modelos customizados de <strong>Machine Learning (ML)</strong> para resolver dilemas industriais críticos nas áreas de <strong>Geociências</strong> e energia de alta complexidade.
                  </>
                ) : (
                  <>
                    We implement native <strong>Artificial Intelligence (AI)</strong> neural networks and custom <strong>Machine Learning (ML)</strong> modeling to resolve complex industrial bottlenecks in high-precision <strong>Geosciences</strong> and clean energy vectors.
                  </>
                )}
              </p>
              <p>
                {isPt ? (
                  <>
                    Atuamos fortemente na vanguarda do setor de <strong>Petróleo</strong> (interpretação de reservatórios), <strong>Gás Natural</strong> (estruturas e escoamento GNL/GNC) e <strong>Biocombustíveis renováveis</strong>, assegurando que o portfólio tecnológico impulsione o desenvolvimento nacional com menor impacto de carbono e maior segurança operacional.
                  </>
                ) : (
                  <>
                    We operate at the technical frontier of the <strong>Petroleum</strong> sector (reservoir mapping), <strong>Natural Gas</strong> transport kinetics (LNG/CNG), and sustainable <strong>Biofuels</strong>, accelerating global decarbonization.
                  </>
                )}
              </p>
            </div>

            <div className="pt-4 border-t border-white/5 grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider block">{isPt ? 'MÉTODOS NATIVOS' : 'NATIVE METHODS'}</span>
                <span className={`text-xs font-semibold ${isLight ? 'text-neutral-800' : 'text-neutral-200'}`}>Deep Learning & ML</span>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider block">{isPt ? 'VETORES ENERGIA' : 'ENERGY DOMAINS'}</span>
                <span className={`text-xs font-semibold ${isLight ? 'text-neutral-800' : 'text-neutral-200'}`}>Oil, Gas, Biofuels</span>
              </div>
            </div>
          </motion.div>

        </div>

        {/* INTERACTIVE ECOSYSTEM SYNERGY SUB-SECTION */}
        <div className={`mb-24 rounded-3xl p-8 md:p-10 border text-left relative overflow-hidden transition-all duration-500 ${
          isLight 
            ? 'bg-[#FAF8F5] border-neutral-200 shadow-md' 
            : 'bg-[#101010]/90 border-white/5 shadow-2xl'
        }`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-[10px] font-mono font-bold text-amber-500 uppercase tracking-wider">
                {isPt ? 'Sinergia de Ecossistema' : 'Ecosystem Synergy'}
              </div>
              <h4 className={`font-display text-2xl font-extrabold tracking-tight ${
                isLight ? 'text-neutral-900' : 'text-white'
              }`}>
                {isPt ? 'Da Obra ao Código Proprietário' : 'From Field Works to Proprietary Code'}
              </h4>
              <p className={`text-xs leading-relaxed ${isLight ? 'text-neutral-600' : 'text-neutral-400'}`}>
                {isPt
                  ? 'Nossa experiência geofísica e de fiscalização real no terreno alimenta diretamente os algoritmos de software criados pelo DPDT. Esse ciclo vivo converte complexidade estrutural em ativos digitais.'
                  : 'Our active physical engineering and geophysical survey experience directly trains the custom software algorithms developed by DPDT, converting heavy field complexity into high-precision digital tools.'}
              </p>

              {/* Navigation Tabs */}
              <div className="flex flex-col gap-2 pt-2">
                {(['legacy', 'dpdt', 'synergy'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 text-xs font-bold rounded-xl text-left transition-all flex items-center justify-between ${
                      activeTab === tab
                        ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/10'
                        : isLight
                          ? 'bg-neutral-200/50 text-neutral-700 hover:bg-neutral-200'
                          : 'bg-white/5 text-neutral-300 hover:bg-white/10'
                    }`}
                  >
                    <span>
                      {tab === 'legacy' && (isPt ? '1. Solidez CGC (Físico)' : '1. CGC Foundation (Physical)')}
                      {tab === 'dpdt' && (isPt ? '2. Inovação DPDT (Digital)' : '2. DPDT Intelligence (Digital)')}
                      {tab === 'synergy' && (isPt ? '3. Suíte COPIA (Solução)' : '3. COPIA Suite (Solution)')}
                    </span>
                    <ChevronRight className={`w-4 h-4 transition-transform ${activeTab === tab ? 'translate-x-0.5' : 'opacity-40'}`} />
                  </button>
                ))}
              </div>
            </div>

            <div className={`lg:col-span-8 p-6 md:p-8 rounded-2xl border transition-all ${
              isLight ? 'bg-white border-neutral-200' : 'bg-neutral-950 border-white/5'
            }`}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  {activeTab === 'legacy' && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-amber-500">
                        <HardHat className="w-5 h-5" />
                        <h5 className="font-bold text-sm tracking-wider uppercase font-mono">{isPt ? 'Fundações Físicas & Fiscalização de Obras Civis' : 'Physical Foundations & Heavy Civil Work'}</h5>
                      </div>
                      <p className={`text-sm leading-relaxed ${isLight ? 'text-neutral-600' : 'text-neutral-300'}`}>
                        {isPt
                          ? 'Cada linha de código que escrevemos carrega o peso empírico de obras do calibre do Aproveitamento Hidroelétrico de Caculo Cabaça. Isso significa que as nossas suítes não simulam cenários puramente hipotéticos; elas nascem de problemas reais de topografia de precisão, gravimetria complexa, interpretação de formações geológicas em subsuperfície e auditorias rigorosas de conformidade técnica e controle ambiental.'
                          : 'Every line of code we compile carries the empirical authority of projects matching the scale of the Caculo Cabaça Hydroelectric Project. Our software does not simulate purely hypothetical vectors; they are born directly from concrete physical problems of precision geophysics, subsurface surveys, and strict compliance and environmental quality audits.'}
                      </p>
                      <div className="grid grid-cols-3 gap-4 pt-2">
                        <div className="bg-amber-500/5 border border-amber-500/10 p-3 rounded-xl text-center">
                          <span className="font-mono text-xs text-amber-500 font-bold block">Topografia</span>
                          <span className={`text-[10px] ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`}>Magnetometria</span>
                        </div>
                        <div className="bg-amber-500/5 border border-amber-500/10 p-3 rounded-xl text-center">
                          <span className="font-mono text-xs text-amber-500 font-bold block">Gravimetria</span>
                          <span className={`text-[10px] ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`}>Geofísica Fina</span>
                        </div>
                        <div className="bg-amber-500/5 border border-amber-500/10 p-3 rounded-xl text-center">
                          <span className="font-mono text-xs text-amber-500 font-bold block">Fiscalização</span>
                          <span className={`text-[10px] ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`}>ISO 9001:2015</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'dpdt' && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-amber-500">
                        <Compass className="w-5 h-5" />
                        <h5 className="font-bold text-sm tracking-wider uppercase font-mono">{isPt ? 'Pesquisa Aplicada, Algoritmos Avançados e Geociências' : 'Applied Science, Advanced Algorithms & Geophysics'}</h5>
                      </div>
                      <p className={`text-sm leading-relaxed ${isLight ? 'text-neutral-600' : 'text-neutral-300'}`}>
                        {isPt
                          ? 'Compreendemos que o futuro do setor energético está intimamente ligado à velocidade do processamento inteligente. No DPDT, convertemos dados brutos e complexos obtidos no solo em modelos de machine learning preditivos. Atuando de forma profunda em Geociências e focado nas vertentes cruciais de Petróleo, Gás Natural (infraestruturas de GNL/GNC) e Biocombustíveis (redução de carbono), desenvolvemos tecnologia independente para garantir soberania nacional de análise.'
                          : 'We understand that the future of energy relies on smart analytical speed. Within DPDT, raw spatial datasets are processed and converted into deep machine learning predictions. Specializing in high-fidelity geosciences and targeting Petroleum, Natural Gas kinetics (LNG/CNG) and eco-friendly Biofuels, we engineer absolute technological sovereignty.'}
                      </p>
                      <div className="grid grid-cols-3 gap-4 pt-2">
                        <div className="bg-amber-500/5 border border-amber-500/10 p-3 rounded-xl text-center">
                          <span className="font-mono text-xs text-amber-500 font-bold block">AI / ML</span>
                          <span className={`text-[10px] ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`}>Nativo & Local</span>
                        </div>
                        <div className="bg-amber-500/5 border border-amber-500/10 p-3 rounded-xl text-center">
                          <span className="font-mono text-xs text-amber-500 font-bold block">GNL / GNC</span>
                          <span className={`text-[10px] ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`}>Simulação de Fluidos</span>
                        </div>
                        <div className="bg-amber-500/5 border border-amber-500/10 p-3 rounded-xl text-center">
                          <span className="font-mono text-xs text-amber-500 font-bold block">Geociências</span>
                          <span className={`text-[10px] ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`}>Modelagem 3D</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'synergy' && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-amber-500">
                        <Layers className="w-5 h-5" />
                        <h5 className="font-bold text-sm tracking-wider uppercase font-mono">{isPt ? 'A Suíte de Soluções Inteligentes COPIA' : 'The Integrated COPIA Suite'}</h5>
                      </div>
                      <p className={`text-sm leading-relaxed ${isLight ? 'text-neutral-600' : 'text-neutral-300'}`}>
                        {isPt
                          ? 'A união virtuosa entre CGC e DPDT deu origem a uma suíte líder de mercado, composta por ferramentas desenhadas especificamente para atuar em sinergia completa. Do rastreamento automático de horizontes em dados de subsuperfície à mobilidade extrema offline das equipes de coleta no terreno, o ecossistema oferece controle operacional irretocável.'
                          : 'The virtuous collaboration between CGC and DPDT produces our flagship commercial suite, carefully engineered to interface seamlessly. From AI-automated fault mapping deep underground to absolute mobile autonomy for disconnected survey crews, our integrated suite delivers unrivaled operational oversight.'}
                      </p>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
                        <div className="bg-amber-500/5 border border-white/5 p-2 rounded-xl">
                          <span className="font-bold text-xs text-amber-400 block">COPIA Seis</span>
                          <span className="text-[9px] text-neutral-500 font-mono">Horizon Interpret.</span>
                        </div>
                        <div className="bg-amber-500/5 border border-white/5 p-2 rounded-xl">
                          <span className="font-bold text-xs text-amber-400 block">DynamicSim</span>
                          <span className="text-[9px] text-neutral-500 font-mono">PVT Fluid Simul.</span>
                        </div>
                        <div className="bg-amber-500/5 border border-white/5 p-2 rounded-xl">
                          <span className="font-bold text-xs text-amber-400 block">Digital Lab</span>
                          <span className="text-[9px] text-neutral-500 font-mono">3D Spatial Audit</span>
                        </div>
                        <div className="bg-amber-500/5 border border-white/5 p-2 rounded-xl">
                          <span className="font-bold text-xs text-amber-400 block">COPIA Colect</span>
                          <span className="text-[9px] text-neutral-500 font-mono">PWA Offline GPS</span>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* BLOCK 3: Grid of Metrics & Key Performance Indicators (KPIs) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`p-6 rounded-2xl border text-left relative overflow-hidden group hover:border-amber-500/30 transition-all duration-300 ${
                isLight ? 'bg-white border-neutral-200 shadow-md' : 'bg-neutral-900/20 border-white/5'
              }`}
            >
              {/* Soft decorative background gradient line */}
              <div className="absolute top-0 left-0 w-full h-[3px] bg-linear-to-r from-amber-500 to-orange-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              
              <div className="space-y-2 relative z-10">
                <span className={`text-3xl md:text-4xl font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent font-display`}>
                  {stat.value}
                </span>
                <span className={`text-xs font-mono font-bold uppercase tracking-wider block ${
                  isLight ? 'text-neutral-800' : 'text-neutral-300'
                }`}>
                  {isPt ? stat.labelPt : stat.labelEn}
                </span>
                <p className={`text-xs leading-relaxed ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`}>
                  {isPt ? stat.descPt : stat.descEn}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
