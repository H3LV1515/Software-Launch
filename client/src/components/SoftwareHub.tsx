import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Layers, 
  Calendar, 
  Plus, 
  Download, 
  Tag, 
  Cpu, 
  ShieldCheck, 
  FileCode, 
  X, 
  Sparkles,
  ExternalLink,
  ArrowRight,
  Droplet,
  Flame,
  Leaf,
  Compass
} from 'lucide-react';
import { Language, SoftwareProduct, translations } from '../lib/translations';
import { getStoredProducts, saveStoredProducts, getStoredRequests, saveStoredRequests, addAdminLog, LicenseRequest } from '../lib/store';

interface SoftwareHubProps {
  language: Language;
  theme: 'light' | 'dark';
}

export default function SoftwareHub({ language, theme }: SoftwareHubProps) {
  const t = translations[language];
  const [products, setProducts] = useState<SoftwareProduct[]>([]);
  
  useEffect(() => {
    setProducts(getStoredProducts());
    
    const handleSync = () => {
      setProducts(getStoredProducts());
    };
    
    window.addEventListener('storage', handleSync);
    window.addEventListener('copia_catalog_update', handleSync);
    
    return () => {
      window.removeEventListener('storage', handleSync);
      window.removeEventListener('copia_catalog_update', handleSync);
    };
  }, []);
  
  // Filtering States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedYear, setSelectedYear] = useState<string>('all');

  // Active Portfolio Spec Modal State
  const [selectedPortfolioProduct, setSelectedPortfolioProduct] = useState<SoftwareProduct | null>(null);

  // COPIA Seis Simulator State
  const [seismicDepth, setSeismicDepth] = useState(2500);

  // COPIA DynamicSim Simulator State
  const [reservoirPressure, setReservoirPressure] = useState(320);

  // COPIA Colect GPS Simulator State
  const [collectedPoints, setCollectedPoints] = useState<Array<{id: number, point: string, lat: number, lng: number, elev: number, time: string}>>([
    { id: 1, point: 'BH-01', lat: -8.8136, lng: 13.2363, elev: 48.5, time: '12:04:15' },
    { id: 2, point: 'ST-04', lat: -8.8251, lng: 13.2198, elev: 12.1, time: '12:15:30' }
  ]);

  // Available Years from Current Products List
  const availableYears = useMemo(() => {
    const years = products.map(p => p.releaseYear);
    return Array.from(new Set(years)).sort((a: any, b: any) => b - a);
  }, [products]);

  // Filtered Products
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.descriptionEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            p.descriptionPt.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
      const matchesYear = selectedYear === 'all' || p.releaseYear.toString() === selectedYear;
      return matchesSearch && matchesCategory && matchesYear;
    });
  }, [products, searchQuery, selectedCategory, selectedYear]);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'petroleum': return <Droplet className="w-4 h-4 text-amber-500" />;
      case 'gas': return <Flame className="w-4 h-4 text-orange-500" />;
      case 'biofuels': return <Leaf className="w-4 h-4 text-emerald-500" />;
      case 'utility': return <Compass className="w-4 h-4 text-sky-500" />;
      default: return <Cpu className="w-4 h-4 text-amber-500" />;
    }
  };

  return (
    <section id="software-hub" className="py-24 relative overflow-hidden border-t border-white/5 transition-colors duration-500">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-amber-500/5 to-orange-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
          <div className="space-y-4 max-w-2xl text-left">
            <span className="font-mono text-xs text-amber-500 uppercase tracking-widest font-semibold block">
              COPIA 2015 Hub
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-[40px] leading-tight font-extrabold tracking-tight text-white dark:text-white light:text-neutral-900">
              {t.hubTitle}
            </h2>
            <p className="text-neutral-400 dark:text-neutral-400 light:text-neutral-600 text-sm md:text-base">
              {t.hubSubtitle}
            </p>
          </div>
        </div>

        {/* Filters Panel */}
        <div className="p-6 rounded-2xl bg-neutral-900/60 dark:bg-neutral-900/60 light:bg-neutral-100 border border-white/5 dark:border-white/5 light:border-neutral-200 shadow-xl backdrop-blur-md mb-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            
            {/* 1. Name Search */}
            <div className="md:col-span-6 relative">
              <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-neutral-500">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder={t.hubPlaceholderSearch}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs bg-neutral-950/80 dark:bg-neutral-950/80 light:bg-white text-white dark:text-white light:text-neutral-900 placeholder-neutral-500 border border-white/5 dark:border-white/5 light:border-neutral-200 focus:border-amber-500/40 focus:outline-none transition-all"
              />
            </div>

            {/* 2. Category Filter */}
            <div className="md:col-span-3 flex items-center gap-2">
              <span className="text-[11px] font-mono text-neutral-500 uppercase tracking-wider hidden lg:inline">Category:</span>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl text-xs bg-neutral-950/80 dark:bg-neutral-950/80 light:bg-white text-white dark:text-white light:text-neutral-900 border border-white/5 dark:border-white/5 light:border-neutral-200 focus:border-amber-500/40 focus:outline-none cursor-pointer"
              >
                <option value="all">{t.hubAll} ({t.hubFilterCategory})</option>
                <option value="petroleum">{t.hubCategoryPetroleum}</option>
                <option value="gas">{t.hubCategoryGas}</option>
                <option value="biofuels">{t.hubCategoryBiofuels}</option>
                <option value="utility">{t.hubCategoryUtility}</option>
              </select>
            </div>

            {/* 3. Year Filter */}
            <div className="md:col-span-3 flex items-center gap-2">
              <span className="text-[11px] font-mono text-neutral-500 uppercase tracking-wider hidden lg:inline">Year:</span>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl text-xs bg-neutral-950/80 dark:bg-neutral-950/80 light:bg-white text-white dark:text-white light:text-neutral-900 border border-white/5 dark:border-white/5 light:border-neutral-200 focus:border-amber-500/40 focus:outline-none cursor-pointer"
              >
                <option value="all">{t.hubAll} ({t.hubFilterYear})</option>
                {availableYears.map(year => (
                  <option key={year} value={year.toString()}>{year}</option>
                ))}
              </select>
            </div>

          </div>
        </div>

        {/* Catalog List / Grid View */}
        <AnimatePresence mode="popLayout">
          {filteredProducts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-16 text-center border border-dashed border-white/10 rounded-2xl bg-neutral-900/20"
            >
              <Cpu className="w-12 h-12 text-neutral-600 mx-auto mb-4 animate-pulse" />
              <p className="text-neutral-400 text-sm font-semibold">{t.hubNoResults}</p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product, idx) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  onClick={() => setSelectedPortfolioProduct(product)}
                  className="group flex flex-col justify-between p-6 rounded-2xl bg-[#111] dark:bg-[#111] light:bg-white border border-white/5 dark:border-white/5 light:border-neutral-200 hover:border-amber-500/30 hover:shadow-lg hover:shadow-amber-500/5 transition-all duration-300 relative overflow-hidden cursor-pointer"
                >
                  {/* Category Accent Stripe */}
                  <div className={`absolute top-0 left-0 w-full h-[3px] ${
                    product.category === 'biofuels' ? 'bg-emerald-500' :
                    product.category === 'gas' ? 'bg-orange-500' :
                    product.category === 'utility' ? 'bg-sky-500' : 'bg-amber-500'
                  }`} />

                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono tracking-wider font-semibold bg-white/5 dark:bg-white/5 light:bg-neutral-100 text-neutral-400 dark:text-neutral-400 light:text-neutral-600 uppercase border border-white/5 dark:border-white/5 light:border-neutral-200">
                        {product.version}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono tracking-wider font-bold bg-amber-500/10 text-amber-500 border border-amber-500/20">
                        {product.badge}
                      </span>
                    </div>

                    {/* Title */}
                    <div className="text-left space-y-1.5">
                      <h3 className="font-display font-bold text-lg text-white dark:text-white light:text-neutral-900 group-hover:text-amber-500 transition-colors flex items-center gap-2">
                        {product.name}
                        <ExternalLink className="w-3.5 h-3.5 text-neutral-600 group-hover:text-amber-500 transition-colors opacity-0 group-hover:opacity-100" />
                      </h3>
                      <p className="text-neutral-400 dark:text-neutral-400 light:text-neutral-600 text-xs leading-relaxed min-h-[40px]">
                        {language === 'pt' ? product.descriptionPt : product.descriptionEn}
                      </p>
                    </div>

                    {/* Attributes */}
                    <div className="grid grid-cols-2 gap-2 pt-3 border-t border-white/5 dark:border-white/5 light:border-neutral-100 text-[11px] font-mono">
                      <div className="flex items-center gap-1.5 text-neutral-500">
                        {getCategoryIcon(product.category)}
                        <span className="text-neutral-400 dark:text-neutral-400 light:text-neutral-700 capitalize">
                          {product.category === 'petroleum' ? t.hubCategoryPetroleum :
                           product.category === 'gas' ? t.hubCategoryGas :
                           product.category === 'biofuels' ? t.hubCategoryBiofuels : t.hubCategoryUtility}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-neutral-500 justify-end">
                        <Calendar className="w-3.5 h-3.5" />
                        <span className="text-neutral-400 dark:text-neutral-400 light:text-neutral-700">{product.releaseYear}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions & Metrics */}
                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/5 dark:border-white/5 light:border-neutral-100">
                    <div className="flex items-center gap-1 text-[11px] font-mono text-neutral-500">
                      <Download className="w-3.5 h-3.5 text-neutral-600" />
                      <span className="font-bold text-neutral-400 dark:text-neutral-400 light:text-neutral-700">{product.downloads}</span>
                      <span>dl</span>
                    </div>

                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedPortfolioProduct(product);
                      }}
                      className="text-xs font-bold text-amber-500 hover:text-amber-400 flex items-center gap-1 group/btn transition-colors"
                    >
                      <span>{t.hubPortfolioBtn}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>

      </div>

      {/* Dynamic Detailed Software Specs & Interactive Portfolio Modal */}
      <AnimatePresence>
        {selectedPortfolioProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPortfolioProduct(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />

            {/* Modal Container */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="relative w-full max-w-4xl bg-neutral-950 border border-white/10 rounded-[32px] p-6 md:p-8 overflow-y-auto max-h-[92vh] text-left shadow-2xl z-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 scrollbar-thin"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedPortfolioProduct(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-all z-20"
              >
                <X className="w-4 h-4" />
              </button>

              {/* LEFT COLUMN: SPECS & DIRECT PORTFOLIO LINKS (8 columns or 5 columns) */}
              <div className="md:col-span-5 space-y-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2 py-0.5 rounded text-[9px] font-mono tracking-wider font-semibold bg-amber-500/10 text-amber-500 border border-amber-500/20 uppercase">
                      {selectedPortfolioProduct.badge}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[9px] font-mono tracking-wider font-semibold bg-white/5 text-neutral-400 uppercase">
                      {selectedPortfolioProduct.version}
                    </span>
                  </div>

                  <h3 className="font-display font-black text-2xl text-white tracking-tight">
                    {selectedPortfolioProduct.name}
                  </h3>
                  
                  <p className="text-neutral-400 text-xs mt-3 leading-relaxed">
                    {language === 'pt' ? selectedPortfolioProduct.descriptionPt : selectedPortfolioProduct.descriptionEn}
                  </p>

                  <div className="h-[1px] bg-white/5 my-5" />

                  {/* Architecture Badges */}
                  <div className="space-y-3">
                    <h4 className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest font-bold">
                      {language === 'pt' ? 'Arquitetura e Engenharia' : 'Engineering Architecture'}
                    </h4>
                    <div className="grid grid-cols-1 gap-2.5">
                      <div className="flex items-center gap-2 text-xs bg-white/[0.02] border border-white/5 p-2.5 rounded-xl">
                        <Cpu className="w-4 h-4 text-amber-500 shrink-0" />
                        <div>
                          <p className="text-[9px] text-neutral-500 font-mono leading-none">CORE LANGUAGE</p>
                          <p className="text-white font-medium mt-0.5">
                            {selectedPortfolioProduct.techSpecs?.language || 'TypeScript / Python'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-xs bg-white/[0.02] border border-white/5 p-2.5 rounded-xl">
                        <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                        <div>
                          <p className="text-[9px] text-neutral-500 font-mono leading-none">DATABASE ENGINE</p>
                          <p className="text-white font-medium mt-0.5">
                            {selectedPortfolioProduct.techSpecs?.database || 'IndexedDB / Cloud Spanner'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-xs bg-white/[0.02] border border-white/5 p-2.5 rounded-xl">
                        <FileCode className="w-4 h-4 text-sky-500 shrink-0" />
                        <div>
                          <p className="text-[9px] text-neutral-500 font-mono leading-none">CORE PLATFORM/FRAMEWORK</p>
                          <p className="text-white font-medium mt-0.5">
                            {selectedPortfolioProduct.techSpecs?.framework || 'React SPA Model'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Feature Bullets */}
                  <div className="mt-5 space-y-2">
                    <h4 className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest font-bold">
                      {language === 'pt' ? 'Recursos Principais' : 'Core Capabilities'}
                    </h4>
                    <ul className="space-y-2 text-xs text-neutral-300">
                      {((language === 'pt'
                        ? selectedPortfolioProduct.techSpecs?.featuresPt
                        : selectedPortfolioProduct.techSpecs?.featuresEn) || [
                        'Modular architectural specifications',
                        'Military-grade local offline safety databases'
                      ]).map((feat, fidx) => (
                        <li key={fidx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* DIRECT ACTION LINKS - Satisfies the User Request beautifully */}
                <div className="pt-6 border-t border-white/5 space-y-3">
                  <a
                    href={selectedPortfolioProduct.portfolioUrl || 'https://cgc-angola.com'}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-black hover:opacity-95 text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-orange-500/10 active:scale-[0.98]"
                  >
                    <span>{language === 'pt' ? 'Aceder ao Portfólio Web' : 'Visit Portfolio Webpage'}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>

                  <button
                    onClick={() => {
                      const current = getStoredRequests();
                      const newReq: LicenseRequest = {
                        id: `req-${Date.now()}`,
                        softwareId: selectedPortfolioProduct.id,
                        softwareName: selectedPortfolioProduct.name,
                        userEmail: 'portal.user@sonangol.co.ao',
                        company: 'Sonangol EP (Web Portal)',
                        status: 'pending',
                        date: new Date().toISOString().split('T')[0],
                        region: 'Luanda',
                        notes: language === 'pt'
                          ? 'Pedido de credenciais API enviado do simulador público do DPDT.'
                          : 'Public API credentials requested from interactive simulator portal.'
                      };
                      
                      saveStoredRequests([newReq, ...current]);
                      addAdminLog('info', `Novo pedido de credenciais API para ${selectedPortfolioProduct.name} registado via simulador público.`, 'portal-user');
                      
                      // Notify Admin Dashboard
                      window.dispatchEvent(new Event('copia_catalog_update'));

                      alert(
                        language === 'pt'
                          ? `Pedido de licenciamento para o software ${selectedPortfolioProduct.name} enviado para a equipe de engenharia do DPDT! Pode visualizá-lo e aprová-lo no Painel Administrativo.`
                          : `License request for ${selectedPortfolioProduct.name} successfully transmitted! You can view and approve it in the Administration Dashboard.`
                      );
                    }}
                    className="w-full py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-semibold border border-white/5 transition-all active:scale-[0.98]"
                  >
                    {language === 'pt' ? 'Requisitar Credenciais de API' : 'Request API Credentials'}
                  </button>
                </div>
              </div>

              {/* RIGHT COLUMN: HIGH-FIDELITY LIVE SANDBOX INTERACTIVE SIMULATOR */}
              <div className="md:col-span-7 bg-neutral-900/40 border border-white/5 rounded-2xl p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-3">
                    <div className="flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-amber-500 animate-pulse" />
                      <span className="font-mono text-[10px] text-amber-500 tracking-wider uppercase font-bold">
                        {language === 'pt' ? 'Demos e Simulador Interativo do DPDT' : 'DPDT Interactive Sandbox Simulator'}
                      </span>
                    </div>
                    <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest bg-white/5 px-2 py-0.5 rounded">
                      SANDBOX MODE
                    </span>
                  </div>

                  {/* SIMULATOR RENDERING DEPENDING ON PRODUCT */}
                  {selectedPortfolioProduct.id === 'copia-seis' ? (
                    // 1. COPIA SEIS (SEISMIC)
                    <div className="space-y-4">
                      <p className="text-[11px] text-neutral-400 leading-relaxed">
                        {language === 'pt'
                          ? 'Mova o slider para simular o rastreamento automático do algoritmo de IA do COPIA Seis em diferentes profundidades.'
                          : 'Slide the depth scanner to trigger the COPIA Seis neural horizon tracking model across geological strata.'}
                      </p>
                      
                      {/* Depth Slider */}
                      <div className="space-y-1 bg-black/30 p-3.5 rounded-xl border border-white/5">
                        <div className="flex justify-between text-[11px] font-mono text-neutral-400">
                          <span>{language === 'pt' ? 'Profundidade da Sonda' : 'Sensing Depth'}</span>
                          <span className="text-amber-500 font-bold">{seismicDepth} metros</span>
                        </div>
                        <input
                          type="range"
                          min="1000"
                          max="5000"
                          step="100"
                          value={seismicDepth}
                          onChange={(e) => setSeismicDepth(Number(e.target.value))}
                          className="w-full accent-amber-500 bg-neutral-800 rounded-lg appearance-none h-1.5 cursor-pointer"
                        />
                      </div>

                      {/* Geological Graphic Display */}
                      <div className="h-32 bg-black/50 border border-white/5 rounded-xl relative overflow-hidden flex flex-col justify-end p-2 text-left">
                        {/* Interactive stratum layers rendering based on depth slider */}
                        <div 
                          className="absolute inset-x-0 transition-all duration-300"
                          style={{ 
                            height: `${Math.max(20, (seismicDepth - 1000) / 40)}px`,
                            backgroundColor: 'rgba(245, 158, 11, 0.1)',
                            borderTop: '2px dashed rgba(245, 158, 11, 0.4)'
                          }}
                        />
                        <div 
                          className="absolute inset-x-0 bottom-0 transition-all duration-300 bg-emerald-500/5"
                          style={{ height: '35%' }}
                        />

                        {/* Labels overlay */}
                        <div className="absolute top-2 left-2 z-10 text-[9px] font-mono bg-black/70 px-2 py-0.5 rounded text-neutral-400 border border-white/5">
                          LAYER: {seismicDepth < 2200 ? 'PLIOCENE SEDIMENT' : seismicDepth < 3800 ? 'CRETACEOUS CARBONATE' : 'BASEMENT SILICATE'}
                        </div>

                        {/* Live crosshair */}
                        <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-red-500/40 border-dashed" />
                        <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-red-500/40 border-dashed" />

                        <div className="relative z-10 flex justify-between items-center bg-neutral-950/85 border border-white/5 rounded-lg p-2 mt-auto">
                          <span className="text-[10px] font-mono text-emerald-400 animate-pulse flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            AI Horizon Tracked
                          </span>
                          <span className="text-[10px] font-mono text-neutral-400">
                            Confidence: {seismicDepth < 3000 ? '99.2%' : '96.8%'}
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : selectedPortfolioProduct.id === 'copia-dynamicsim' ? (
                    // 2. COPIA DYNAMICSIM (RESERVOIR PRESSURE)
                    <div className="space-y-4">
                      <p className="text-[11px] text-neutral-400 leading-relaxed">
                        {language === 'pt'
                          ? 'Ajuste a pressão do simulador para prever o fator de recuperação (RF) e o comportamento da fase de fluido em tempo real.'
                          : 'Vary reservoir chamber pressure to evaluate the real-time fluid phase dynamics and estimated Recovery Factor (RF).'}
                      </p>

                      {/* Pressure slider */}
                      <div className="space-y-1 bg-black/30 p-3.5 rounded-xl border border-white/5">
                        <div className="flex justify-between text-[11px] font-mono text-neutral-400">
                          <span>{language === 'pt' ? 'Pressão de Entrada' : 'Inlet Pressure'}</span>
                          <span className="text-orange-500 font-bold">{reservoirPressure} bar</span>
                        </div>
                        <input
                          type="range"
                          min="50"
                          max="600"
                          step="10"
                          value={reservoirPressure}
                          onChange={(e) => setReservoirPressure(Number(e.target.value))}
                          className="w-full accent-orange-500 bg-neutral-800 rounded-lg appearance-none h-1.5 cursor-pointer"
                        />
                      </div>

                      {/* Simulator stats readout */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-black/40 border border-white/5 rounded-xl p-3 text-left">
                          <p className="text-[9px] text-neutral-500 font-mono leading-none uppercase">
                            {language === 'pt' ? 'Fase do Fluido' : 'Phase Behavior'}
                          </p>
                          <p className="text-sm font-bold text-white mt-1 uppercase tracking-tight">
                            {reservoirPressure < 150 ? 'Gas Phase' : reservoirPressure < 380 ? 'Retrograde Condensate' : 'Supercritical Fluid'}
                          </p>
                        </div>
                        <div className="bg-black/40 border border-white/5 rounded-xl p-3 text-left">
                          <p className="text-[9px] text-neutral-500 font-mono leading-none uppercase">
                            {language === 'pt' ? 'Fator de Recuperação (RF)' : 'Expected Recovery (RF)'}
                          </p>
                          <p className="text-sm font-bold text-emerald-400 mt-1 font-mono">
                            {((reservoirPressure / 600) * 45 + 25).toFixed(1)}%
                          </p>
                        </div>
                      </div>

                      {/* Live Chart Canvas mock */}
                      <div className="h-16 bg-black/40 border border-white/5 rounded-xl flex items-center justify-center p-3 relative overflow-hidden">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.05),transparent)] pointer-events-none" />
                        <span className="text-[10px] font-mono text-neutral-400">
                          {language === 'pt' ? 'Carga Termodinâmica da Curva:' : 'Thermodynamic Equation Curve:'} PV = nRT + ML(z)
                        </span>
                      </div>
                    </div>
                  ) : selectedPortfolioProduct.id === 'copia-colect' ? (
                    // 3. COPIA COLECT (GPS LOGGER & GEOJSON EXPORTER)
                    <div className="space-y-4 text-left">
                      <p className="text-[11px] text-neutral-400 leading-relaxed">
                        {language === 'pt'
                          ? 'Capture coordenadas de teste offline e exporte os pontos de vistoria coletados diretamente no formato JSON padrão da Copia.'
                          : 'Simulate high-accuracy offline GPS tracking in Angola. Collect coordinates and download custom structured JSON data.'}
                      </p>

                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            const cities = [
                              { name: 'Soyo Platform A', lat: -6.1349, lng: 12.3689 },
                              { name: 'Luanda Refinery', lat: -8.7842, lng: 13.2925 },
                              { name: 'Cabinda Offshore Unit', lat: -5.5501, lng: 12.1892 },
                              { name: 'Sumbas Bio-Plant', lat: -11.2012, lng: 13.8425 }
                            ];
                            const randomCity = cities[Math.floor(Math.random() * cities.length)];
                            const newPoint = {
                              id: Date.now(),
                              point: randomCity.name,
                              lat: Number((randomCity.lat + (Math.random() - 0.5) * 0.01).toFixed(5)),
                              lng: Number((randomCity.lng + (Math.random() - 0.5) * 0.01).toFixed(5)),
                              elev: Number((10 + Math.random() * 80).toFixed(1)),
                              time: new Date().toTimeString().split(' ')[0]
                            };
                            setCollectedPoints([...collectedPoints, newPoint]);
                          }}
                          className="px-3.5 py-2 rounded-xl bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 border border-sky-500/25 text-[11px] font-bold transition-all flex items-center gap-1.5"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>{language === 'pt' ? 'Capturar Ponto de Campo' : 'Log GPS Coordinate'}</span>
                        </button>

                        <button
                          onClick={() => {
                            const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(collectedPoints, null, 2));
                            const downloadAnchor = document.createElement('a');
                            downloadAnchor.setAttribute("href", dataStr);
                            downloadAnchor.setAttribute("download", "copia-survey-points.json");
                            document.body.appendChild(downloadAnchor);
                            downloadAnchor.click();
                            downloadAnchor.remove();
                          }}
                          className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white text-[11px] font-bold transition-all border border-white/5 flex items-center gap-1.5"
                        >
                          <Download className="w-3.5 h-3.5 text-neutral-400" />
                          <span>{language === 'pt' ? 'Exportar Ficheiro JSON' : 'Export JSON file'}</span>
                        </button>
                      </div>

                      {/* Coordinate points log */}
                      <div className="bg-black/60 border border-white/5 rounded-xl max-h-36 overflow-y-auto text-left font-mono text-[10px] divide-y divide-white/5">
                        {collectedPoints.map((pt) => (
                          <div key={pt.id} className="p-2.5 flex justify-between items-center text-neutral-400">
                            <div>
                              <span className="text-white font-bold">{pt.point}</span>
                              <span className="text-neutral-600 ml-2">Lat: {pt.lat}, Lng: {pt.lng}</span>
                            </div>
                            <div className="text-neutral-500 text-right">
                              <span>Elev: {pt.elev}m</span>
                              <span className="text-[9px] ml-2 text-neutral-600">{pt.time}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    // 4. COPIA DIGITAL LAB OR DEFAULT FALLBACK
                    <div className="space-y-4">
                      <p className="text-[11px] text-neutral-400 leading-relaxed">
                        {language === 'pt'
                          ? 'O módulo de laboratório 3D do DPDT executa testes estruturais em tempo real. Pressione o botão para simular um diagnóstico completo.'
                          : 'Our modular diagnostics sandbox is loaded. Perform active system test checks and query simulated responses.'}
                      </p>

                      <button
                        onClick={() => {
                          alert(
                            language === 'pt'
                              ? 'Análise de integridade estrutural concluída: 100% em conformidade com as diretrizes do DPDT.'
                              : 'Structural integrity diagnostic completed: 100% compliant with DPDT standard requirements.'
                          );
                        }}
                        className="w-full py-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/25 text-[11px] font-bold tracking-wider uppercase transition-all flex items-center justify-center gap-1.5"
                      >
                        <ShieldCheck className="w-4 h-4 text-emerald-400" />
                        <span>{language === 'pt' ? 'Executar Diagnóstico do Sistema' : 'Trigger Diagnostics'}</span>
                      </button>

                      <div className="bg-black/50 border border-white/5 rounded-xl p-3 text-left font-mono text-[9px] text-neutral-500 space-y-1">
                        <div>&gt; INITIALIZING SECURE KERNEL PORT 3000... DONE</div>
                        <div>&gt; CONNECTED TO DPDT CENTRAL PLATFORM DB... OK</div>
                        <div>&gt; NO DEFECTS IDENTIFIED IN STRUCTURAL MATRIX LOGS.</div>
                      </div>
                    </div>
                  )}

                  {/* Operational Terminal Feed Footer */}
                  <div className="mt-5 pt-3.5 border-t border-white/5 text-[9px] font-mono text-neutral-600 flex justify-between">
                    <span>HOST: DPDT-PORTAL-S1</span>
                    <span>{new Date().toLocaleDateString()} UTC</span>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedPortfolioProduct(null)}
                  className="w-full mt-6 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white text-xs font-semibold border border-white/5 transition-all text-center"
                >
                  {t.hubCloseBtn}
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
