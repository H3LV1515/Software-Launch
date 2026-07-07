import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  LayoutDashboard,
  Boxes,
  BarChart3,
  Terminal,
  ArrowLeft,
  Plus,
  Trash2,
  Edit,
  Check,
  X,
  Filter,
  User,
  Clock,
  Building2,
  MapPin,
  Cpu,
  ShieldCheck,
  FileCode,
  Sparkles,
  AlertTriangle,
  Info,
  CheckCircle,
  TrendingUp,
  Download,
  Eye,
  RefreshCw
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as ChartTooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend
} from 'recharts';
import { SoftwareProduct, Language } from '../lib/translations';
import {
  getStoredProducts,
  saveStoredProducts,
  getStoredRequests,
  saveStoredRequests,
  getStoredLogs,
  addAdminLog,
  clearAllLogs,
  LicenseRequest,
  AdminLog
} from '../lib/store';

interface AdminDashboardProps {
  language: Language;
  theme: 'light' | 'dark';
  onClose: () => void;
}

type TabType = 'dashboard' | 'software' | 'statistics' | 'logs';

export default function AdminDashboard({ language, theme, onClose }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return sessionStorage.getItem('copia_admin_logged_in') === 'true';
  });
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [products, setProducts] = useState<SoftwareProduct[]>([]);
  const [requests, setRequests] = useState<LicenseRequest[]>([]);
  const [logs, setLogs] = useState<AdminLog[]>([]);

  // Filtering states for software CRUD list
  const [swSearch, setSwSearch] = useState('');
  const [swCategoryFilter, setSwCategoryFilter] = useState('all');

  // Filtering states for logs
  const [logFilter, setLogFilter] = useState<string>('all');

  // Modal for add/edit software
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<SoftwareProduct | null>(null);

  // Form Fields
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState<SoftwareProduct['category']>('petroleum');
  const [formReleaseYear, setFormReleaseYear] = useState<number>(2026);
  const [formVersion, setFormVersion] = useState('v1.0.0');
  const [formBadge, setFormBadge] = useState('Stable');
  const [formDescPt, setFormDescPt] = useState('');
  const [formDescEn, setFormDescEn] = useState('');
  const [formPortfolioUrl, setFormPortfolioUrl] = useState('');
  // Tech specs fields
  const [formLang, setFormLang] = useState('TypeScript');
  const [formDB, setFormDB] = useState('IndexedDB');
  const [formFramework, setFormFramework] = useState('React SPA');
  const [formFeaturesEn, setFormFeaturesEn] = useState<string>('');
  const [formFeaturesPt, setFormFeaturesPt] = useState<string>('');

  // Toast State
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Load all items from localStorage store
  const reloadData = () => {
    setProducts(getStoredProducts());
    setRequests(getStoredRequests());
    setLogs(getStoredLogs());
  };

  useEffect(() => {
    reloadData();
  }, []);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // ---------------------------------------------------------------------------
  // CRUD Actions
  // ---------------------------------------------------------------------------
  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setFormName('');
    setFormCategory('petroleum');
    setFormReleaseYear(new Date().getFullYear());
    setFormVersion('v1.0.0');
    setFormBadge('AI-Ready');
    setFormDescPt('');
    setFormDescEn('');
    setFormPortfolioUrl('https://cgc-angola.com');
    setFormLang('TypeScript / React');
    setFormDB('LocalStorage / SQLite');
    setFormFramework('Vite / Tailwind');
    setFormFeaturesPt('Recurso automatizado 1\nBase de dados offline segura');
    setFormFeaturesEn('Automated capability 1\nSecure offline database');
    setIsFormModalOpen(true);
  };

  const handleOpenEditModal = (p: SoftwareProduct) => {
    setEditingProduct(p);
    setFormName(p.name);
    setFormCategory(p.category);
    setFormReleaseYear(p.releaseYear);
    setFormVersion(p.version);
    setFormBadge(p.badge);
    setFormDescPt(p.descriptionPt);
    setFormDescEn(p.descriptionEn);
    setFormPortfolioUrl(p.portfolioUrl || 'https://cgc-angola.com');
    // Specs
    setFormLang(p.techSpecs?.language || 'TypeScript');
    setFormDB(p.techSpecs?.database || 'IndexedDB');
    setFormFramework(p.techSpecs?.framework || 'React SPA');
    setFormFeaturesPt(p.techSpecs?.featuresPt.join('\n') || '');
    setFormFeaturesEn(p.techSpecs?.featuresEn.join('\n') || '');
    setIsFormModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formDescPt.trim()) {
      triggerToast('Nome e descrição (PT) são obrigatórios.');
      return;
    }

    const featureListPt = formFeaturesPt.split('\n').map(f => f.trim()).filter(Boolean);
    const featureListEn = formFeaturesEn.split('\n').map(f => f.trim()).filter(Boolean);

    const savedSpecs = {
      language: formLang,
      database: formDB,
      framework: formFramework,
      featuresPt: featureListPt,
      featuresEn: featureListEn
    };

    let updatedList: SoftwareProduct[] = [];

    if (editingProduct) {
      // Update
      updatedList = products.map(p => {
        if (p.id === editingProduct.id) {
          return {
            ...p,
            name: formName,
            category: formCategory,
            releaseYear: Number(formReleaseYear),
            version: formVersion,
            badge: formBadge,
            descriptionPt: formDescPt,
            descriptionEn: formDescEn || formDescPt,
            portfolioUrl: formPortfolioUrl,
            techSpecs: savedSpecs
          };
        }
        return p;
      });
      addAdminLog('success', `Software atualizado: ${formName} (${formVersion})`, 'grildomartins625@gmail.com');
      triggerToast('Software atualizado com sucesso!');
    } else {
      // Add new
      const newP: SoftwareProduct = {
        id: `copia-${formName.toLowerCase().replace(/[^a-z0-9]/g, '-')}`,
        name: formName,
        category: formCategory,
        releaseYear: Number(formReleaseYear),
        version: formVersion,
        badge: formBadge,
        descriptionPt: formDescPt,
        descriptionEn: formDescEn || formDescPt,
        portfolioUrl: formPortfolioUrl,
        downloads: '0',
        techSpecs: savedSpecs
      };
      updatedList = [newP, ...products];
      addAdminLog('success', `Novo software registado: ${formName} (${formVersion})`, 'grildomartins625@gmail.com');
      triggerToast('Novo software adicionado com sucesso!');
    }

    saveStoredProducts(updatedList);
    setProducts(updatedList);
    setLogs(getStoredLogs());
    setIsFormModalOpen(false);
  };

  const handleDeleteProduct = (id: string, name: string) => {
    if (confirm(`Tem certeza que deseja remover o software ${name}?`)) {
      const updated = products.filter(p => p.id !== id);
      saveStoredProducts(updated);
      setProducts(updated);
      addAdminLog('warning', `Software removido do catálogo: ${name}`, 'grildomartins625@gmail.com');
      setLogs(getStoredLogs());
      triggerToast('Software removido com sucesso!');
    }
  };

  // ---------------------------------------------------------------------------
  // Licensing Requests Handling
  // ---------------------------------------------------------------------------
  const handleUpdateRequestStatus = (reqId: string, status: 'approved' | 'rejected') => {
    const updated = requests.map(r => {
      if (r.id === reqId) {
        addAdminLog(
          status === 'approved' ? 'success' : 'error',
          `Pedido de licença do software ${r.softwareName} para a ${r.company} foi ${status === 'approved' ? 'APROVADO' : 'REJEITADO'}.`,
          'grildomartins625@gmail.com'
        );
        return { ...r, status };
      }
      return r;
    });
    saveStoredRequests(updated);
    setRequests(updated);
    setLogs(getStoredLogs());
    triggerToast(status === 'approved' ? 'Licença aprovada e registada!' : 'Licença rejeitada.');
  };

  const handleClearLogs = () => {
    if (confirm('Deseja limpar todos os logs de atividade registrados?')) {
      clearAllLogs();
      addAdminLog('info', 'Logs de atividade limpos pelo administrador.', 'grildomartins625@gmail.com');
      setLogs(getStoredLogs());
      triggerToast('Logs limpos.');
    }
  };

  // ---------------------------------------------------------------------------
  // Analytical Computations for Recharts Charts
  // ---------------------------------------------------------------------------
  // Category breakdown for Pie Chart
  const categoryChartData = useMemo(() => {
    const counts: Record<string, number> = { petroleum: 0, gas: 0, biofuels: 0, utility: 0 };
    requests.forEach(r => {
      const prod = products.find(p => p.id === r.softwareId);
      if (prod) {
        counts[prod.category] = (counts[prod.category] || 0) + 1;
      } else {
        counts.petroleum += 1; // Default fallback
      }
    });

    return [
      { name: 'Petróleo', value: counts.petroleum, color: '#f59e0b' },
      { name: 'Gás Natural', value: counts.gas, color: '#f97316' },
      { name: 'Biocombustíveis', value: counts.biofuels, color: '#10b981' },
      { name: 'Utilidades', value: counts.utility, color: '#0ea5e9' }
    ].filter(item => item.value > 0);
  }, [requests, products]);

  // Regional breakdown for Bar Chart
  const regionalChartData = useMemo(() => {
    const counts: Record<string, number> = {};
    requests.forEach(r => {
      counts[r.region] = (counts[r.region] || 0) + 1;
    });
    return Object.keys(counts).map(reg => ({
      region: reg,
      pedidos: counts[reg]
    }));
  }, [requests]);

  // Request trends timeline
  const trendChartData = useMemo(() => {
    const counts: Record<string, number> = {};
    // Sort requests by date
    const sorted = [...requests].sort((a, b) => a.date.localeCompare(b.date));
    sorted.forEach(r => {
      counts[r.date] = (counts[r.date] || 0) + 1;
    });
    return Object.keys(counts).map(date => ({
      data: date.slice(5), // extract MM-DD
      pedidos: counts[date]
    }));
  }, [requests]);

  // ---------------------------------------------------------------------------
  // Stats Readouts
  // ---------------------------------------------------------------------------
  const statsSummary = useMemo(() => {
    const total = requests.length;
    const pending = requests.filter(r => r.status === 'pending').length;
    const approved = requests.filter(r => r.status === 'approved').length;
    const rejected = requests.filter(r => r.status === 'rejected').length;
    return { total, pending, approved, rejected };
  }, [requests]);

  // Filter products for CRUD manager list
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(swSearch.toLowerCase()) ||
                            p.descriptionPt.toLowerCase().includes(swSearch.toLowerCase());
      const matchesCat = swCategoryFilter === 'all' || p.category === swCategoryFilter;
      return matchesSearch && matchesCat;
    });
  }, [products, swSearch, swCategoryFilter]);

  // Filter logs for terminal view
  const filteredLogs = useMemo(() => {
    if (logFilter === 'all') return logs;
    return logs.filter(l => l.level === logFilter);
  }, [logs, logFilter]);

  const isLight = theme === 'light';

  if (!isLoggedIn) {
    const handleLoginSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      setIsLoggingIn(true);
      setLoginError(null);
      
      setTimeout(() => {
        const emailTrim = loginEmail.trim().toLowerCase();
        const passTrim = loginPassword;
        
        if (
          (emailTrim === 'dpdt@cgc-angola.com' || emailTrim === 'admin') &&
          passTrim === 'admin'
        ) {
          sessionStorage.setItem('copia_admin_logged_in', 'true');
          setIsLoggedIn(true);
          addAdminLog('info', 'Autenticação bem-sucedida para o painel de administração.', 'admin');
        } else {
          setLoginError(
            language === 'pt'
              ? 'Credenciais corporativas inválidas. Tente novamente.'
              : 'Invalid corporate credentials. Please try again.'
          );
          addAdminLog('error', `Tentativa de login falhada com o email: ${loginEmail}`, 'guest');
        }
        setIsLoggingIn(false);
      }, 800);
    };

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505] text-white p-4 font-sans relative overflow-hidden">
        {/* Decorative background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-orange-600/5 rounded-full blur-[90px] pointer-events-none" />

        <div className="max-w-md w-full relative z-10">
          {/* Main Login Card */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', duration: 0.6 }}
            className="bg-neutral-900/80 border border-white/10 rounded-2xl p-8 shadow-2xl backdrop-blur-xl"
          >
            {/* Header / Brand */}
            <div className="text-center space-y-3 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center font-extrabold text-black text-base mx-auto shadow-lg shadow-amber-500/20">
                DPDT
              </div>
              <div className="space-y-1">
                <h2 className="font-display font-black text-xl tracking-wider text-white">
                  COPIA 2015
                </h2>
                <p className="text-[10px] font-mono tracking-widest text-amber-500 uppercase font-semibold">
                  {language === 'pt' ? 'Autenticação de Segurança' : 'Security Authentication'}
                </p>
                <p className="text-xs text-neutral-400">
                  {language === 'pt' 
                    ? 'Acesso restrito para engenheiros e administradores Sonangol.' 
                    : 'Restricted access for Sonangol engineers and administrators.'}
                </p>
              </div>
            </div>

            {/* Error Message */}
            <AnimatePresence>
              {loginError && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-red-500/10 border border-red-500/20 rounded-xl p-3 mb-5 text-red-400 text-xs text-left flex items-start gap-2.5"
                >
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{loginError}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Login Form */}
            <form onSubmit={handleLoginSubmit} className="space-y-4 text-left">
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block font-bold">
                  {language === 'pt' ? 'Email Corporativo' : 'Corporate Email'}
                </label>
                <input
                  type="text"
                  required
                  placeholder="ex: DPDT@cgc-angola.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl text-xs bg-neutral-950 border border-white/5 focus:border-amber-500/40 focus:outline-none text-white placeholder-neutral-600 font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block font-bold">
                  {language === 'pt' ? 'Senha de Acesso' : 'Access Password'}
                </label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl text-xs bg-neutral-950 border border-white/5 focus:border-amber-500/40 focus:outline-none text-white placeholder-neutral-600 font-mono"
                />
              </div>

              <button
                type="submit"
                disabled={isLoggingIn}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-black hover:opacity-95 text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-amber-500/10 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed mt-6"
              >
                {isLoggingIn ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>{language === 'pt' ? 'Verificando...' : 'Verificando...'}</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>{language === 'pt' ? 'Entrar no Console' : 'Access Console'}</span>
                  </>
                )}
              </button>
            </form>

            {/* Help Credentials Card */}
            <div className="mt-8 pt-6 border-t border-white/5 bg-white/[0.01] p-4 rounded-xl border border-white/[0.03]">
              <div className="flex gap-2 text-left">
                <Info className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-amber-500 font-bold uppercase tracking-wider block">
                    {language === 'pt' ? 'Acesso Técnico de Demonstração' : 'Technical Demo Credentials'}
                  </span>
                  <p className="text-[10px] text-neutral-400 leading-normal">
                    {language === 'pt'
                      ? 'Insira as credenciais padrão do console administrativo para simular a auditoria:'
                      : 'Input the default administrative console credentials to simulate auditing:'}
                  </p>
                  <div className="font-mono text-[10px] text-neutral-300 space-y-0.5 pt-1">
                    <div><span className="text-neutral-500">Email:</span> <span className="text-white font-semibold">DPDT@cgc-angola.com</span></div>
                    <div><span className="text-neutral-500">Senha / Pass:</span> <span className="text-white font-semibold">admin</span></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Voltar ao Portal link */}
            <div className="mt-6 text-center">
              <button
                onClick={onClose}
                className="text-xs text-neutral-500 hover:text-white font-semibold transition-all inline-flex items-center gap-1.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{language === 'pt' ? 'Voltar para o Portal Público' : 'Return to Public Portal'}</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col md:flex-row bg-[#080808] text-white overflow-hidden font-sans">
      
      {/* Dynamic Toast System */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="absolute top-6 left-1/2 -translate-x-1/2 z-[100] px-6 py-3.5 bg-neutral-900 border border-amber-500/30 text-amber-400 rounded-2xl shadow-xl shadow-amber-500/5 font-mono text-xs flex items-center gap-2.5"
          >
            <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LEFT SIDEBAR: Layout Admin Navigation */}
      <div className="w-full md:w-64 bg-[#0a0a0a] border-b md:border-b-0 md:border-r border-white/5 p-6 flex flex-col justify-between shrink-0">
        <div className="space-y-8">
          
          {/* Logo Brand Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center font-bold text-black text-sm">
              DPDT
            </div>
            <div>
              <h1 className="font-display font-black text-sm tracking-widest text-white leading-none">
                COPIA ADMIN
              </h1>
              <p className="text-[9px] font-mono tracking-wider text-neutral-500 mt-1 uppercase">
                Control & Operations
              </p>
            </div>
          </div>

          {/* Active Navigation List */}
          <div className="space-y-2">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center gap-3 transition-all ${
                activeTab === 'dashboard'
                  ? 'bg-amber-500/10 border border-amber-500/25 text-amber-400'
                  : 'text-neutral-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Painel Geral</span>
            </button>

            <button
              onClick={() => setActiveTab('software')}
              className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center gap-3 transition-all ${
                activeTab === 'software'
                  ? 'bg-amber-500/10 border border-amber-500/25 text-amber-400'
                  : 'text-neutral-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <Boxes className="w-4 h-4" />
              <span>Catálogo & CRUD</span>
            </button>

            <button
              onClick={() => setActiveTab('statistics')}
              className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center gap-3 transition-all ${
                activeTab === 'statistics'
                  ? 'bg-amber-500/10 border border-amber-500/25 text-amber-400'
                  : 'text-neutral-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>Estatísticas e Pedidos</span>
            </button>

            <button
              onClick={() => setActiveTab('logs')}
              className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center gap-3 transition-all ${
                activeTab === 'logs'
                  ? 'bg-amber-500/10 border border-amber-500/25 text-amber-400'
                  : 'text-neutral-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <Terminal className="w-4 h-4" />
              <span>Log de Atividade</span>
            </button>
          </div>
        </div>

        {/* Sidebar Footer details */}
        <div className="pt-6 border-t border-white/5 space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-mono text-[9px] text-neutral-400 tracking-wider">
              OPERADOR: ADMIN
            </span>
          </div>

          <button
            onClick={() => {
              sessionStorage.removeItem('copia_admin_logged_in');
              setIsLoggedIn(false);
              addAdminLog('info', 'O operador terminou a sessão com sucesso.', 'admin');
            }}
            className="w-full py-2 px-4 rounded-xl text-xs font-bold text-red-400 hover:text-red-300 hover:bg-red-500/10 flex items-center justify-center gap-2 transition-all border border-transparent hover:border-red-500/20"
          >
            <X className="w-4 h-4 text-red-500" />
            <span>{language === 'pt' ? 'Terminar Sessão' : 'Log Out'}</span>
          </button>

          <button
            onClick={onClose}
            className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-neutral-400 hover:text-white bg-white/5 hover:bg-white/10 flex items-center justify-center gap-2 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar ao Portal</span>
          </button>
        </div>
      </div>

      {/* RIGHT WORKSPACE PANELS */}
      <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 bg-[#070707] min-h-0">
        
        {/* Top Header Row */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-6">
          <div>
            <span className="px-2.5 py-0.5 rounded-full text-[9px] font-mono tracking-widest bg-amber-500/10 text-amber-400 border border-amber-500/20 uppercase font-semibold">
              DIREÇÃO DE PETRÓLEO, GÁS E BIOCOMBUSTÍVEIS (DPDT)
            </span>
            <h2 className="font-display font-black text-2xl tracking-tight text-white mt-2">
              {activeTab === 'dashboard' && 'Dashboard de Administração'}
              {activeTab === 'software' && 'Gestão de Softwares (Catálogo)'}
              {activeTab === 'statistics' && 'Painel de Pedidos & Estatísticas'}
              {activeTab === 'logs' && 'Consola de Diagnóstico & Logs'}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] text-neutral-500 font-mono">
              IP: 192.168.1.100 (LOCAL)
            </span>
            <button
              onClick={reloadData}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-all flex items-center gap-1.5 text-xs font-semibold"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Sincronizar</span>
            </button>
          </div>
        </div>

        {/* ---------------------------------------------------------------------
            TAB 1: OVERVIEW DASHBOARD
            --------------------------------------------------------------------- */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8 text-left">
            {/* Quick Metrics Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-[#0c0c0c] border border-white/5 rounded-2xl p-5 relative overflow-hidden group hover:border-amber-500/20 transition-all duration-300">
                <span className="text-[9px] font-mono text-neutral-500 tracking-widest uppercase block">
                  Total de Softwares
                </span>
                <p className="text-3xl font-display font-black text-white mt-1.5">
                  {products.length}
                </p>
                <div className="absolute right-4 bottom-4 text-neutral-800 group-hover:text-amber-500/10 transition-colors">
                  <Boxes className="w-10 h-10" />
                </div>
              </div>

              <div className="bg-[#0c0c0c] border border-white/5 rounded-2xl p-5 relative overflow-hidden group hover:border-amber-500/20 transition-all duration-300">
                <span className="text-[9px] font-mono text-neutral-500 tracking-widest uppercase block">
                  Pedidos Pendentes
                </span>
                <p className="text-3xl font-display font-black text-amber-500 mt-1.5">
                  {statsSummary.pending}
                </p>
                <div className="absolute right-4 bottom-4 text-neutral-800 group-hover:text-amber-500/10 transition-colors">
                  <Clock className="w-10 h-10" />
                </div>
              </div>

              <div className="bg-[#0c0c0c] border border-white/5 rounded-2xl p-5 relative overflow-hidden group hover:border-amber-500/20 transition-all duration-300">
                <span className="text-[9px] font-mono text-neutral-500 tracking-widest uppercase block">
                  Licenças Aprovadas
                </span>
                <p className="text-3xl font-display font-black text-emerald-500 mt-1.5">
                  {statsSummary.approved}
                </p>
                <div className="absolute right-4 bottom-4 text-neutral-800 group-hover:text-emerald-500/10 transition-colors">
                  <CheckCircle className="w-10 h-10" />
                </div>
              </div>

              <div className="bg-[#0c0c0c] border border-white/5 rounded-2xl p-5 relative overflow-hidden group hover:border-amber-500/20 transition-all duration-300">
                <span className="text-[9px] font-mono text-neutral-500 tracking-widest uppercase block">
                  Logs do Sistema
                </span>
                <p className="text-3xl font-display font-black text-neutral-300 mt-1.5">
                  {logs.length}
                </p>
                <div className="absolute right-4 bottom-4 text-neutral-800 group-hover:text-neutral-500/10 transition-colors">
                  <Terminal className="w-10 h-10" />
                </div>
              </div>
            </div>

            {/* Quick Chart Highlight Panel */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Trends Area Chart */}
              <div className="lg:col-span-8 bg-[#0c0c0c] border border-white/5 p-6 rounded-2xl space-y-4">
                <div className="flex justify-between items-center border-b border-white/5 pb-4">
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-tight text-white flex items-center gap-1.5">
                      <TrendingUp className="w-4 h-4 text-amber-500" />
                      Tendência de Pedidos de Licenciamento
                    </h4>
                    <p className="text-[10px] text-neutral-500 font-mono mt-0.5">
                      VOLUME DE LICENÇAS POR DATA DE EMISSÃO
                    </p>
                  </div>
                </div>

                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={trendChartData}>
                      <defs>
                        <linearGradient id="colorRequests" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2}/>
                          <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.02)" />
                      <XAxis dataKey="data" stroke="#444" fontSize={10} fontStyle="italic" />
                      <YAxis stroke="#444" fontSize={10} />
                      <ChartTooltip
                        contentStyle={{ backgroundColor: '#111', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12 }}
                        labelStyle={{ color: '#aaa', fontSize: 11 }}
                      />
                      <Area type="monotone" dataKey="pedidos" stroke="#f59e0b" strokeWidth={2} fillOpacity={1} fill="url(#colorRequests)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Pillars Breakdown */}
              <div className="lg:col-span-4 bg-[#0c0c0c] border border-white/5 p-6 rounded-2xl flex flex-col justify-between">
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-tight text-white mb-4">
                    Pilar Energético (Distribuição)
                  </h4>
                  
                  <div className="h-44 relative flex items-center justify-center">
                    {categoryChartData.length > 0 ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={categoryChartData}
                            cx="50%"
                            cy="50%"
                            innerRadius={45}
                            outerRadius={65}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {categoryChartData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                        </PieChart>
                      </ResponsiveContainer>
                    ) : (
                      <span className="text-xs text-neutral-500">Sem dados de categorias.</span>
                    )}
                  </div>
                </div>

                {/* Pie legend */}
                <div className="space-y-1.5 mt-4 pt-4 border-t border-white/5">
                  {categoryChartData.map((entry, idx) => (
                    <div key={idx} className="flex justify-between items-center text-[11px] font-mono">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
                        <span className="text-neutral-400">{entry.name}</span>
                      </div>
                      <span className="text-white font-bold">{entry.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Live Requests Approval Queue */}
            <div className="bg-[#0c0c0c] border border-white/5 rounded-2xl p-6">
              <div className="flex justify-between items-center border-b border-white/5 pb-4 mb-4">
                <div>
                  <h4 className="text-sm font-bold uppercase text-white">
                    Fila de Solicitações de Acesso Recentes
                  </h4>
                  <p className="text-[10px] text-neutral-500 font-mono mt-0.5">
                    ANALISAR E GERIR CREDENCIAIS DE API PARA CONCESSIONÁRIAS EM ANGOLA
                  </p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs divide-y divide-white/5">
                  <thead>
                    <tr className="text-neutral-500 font-mono uppercase text-[10px] pb-3">
                      <th className="py-3 px-4">Empresa</th>
                      <th className="py-3 px-4">Software</th>
                      <th className="py-3 px-4">Data</th>
                      <th className="py-3 px-4">Região</th>
                      <th className="py-3 px-4">Estatus</th>
                      <th className="py-3 px-4 text-right">Ação Administrativa</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {requests.slice(0, 5).map((req) => (
                      <tr key={req.id} className="hover:bg-white/[0.01] transition-colors">
                        <td className="py-3 px-4 font-semibold text-white">
                          <div className="flex items-center gap-2">
                            <Building2 className="w-3.5 h-3.5 text-neutral-500" />
                            <div>
                              <span>{req.company}</span>
                              <span className="text-[10px] text-neutral-500 font-mono block font-normal">{req.userEmail}</span>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4 font-mono font-medium text-neutral-300">
                          {req.softwareName}
                        </td>
                        <td className="py-3 px-4 text-neutral-400 font-mono">
                          {req.date}
                        </td>
                        <td className="py-3 px-4 text-neutral-400">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-neutral-600" />
                            {req.region}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-mono uppercase border font-semibold ${
                            req.status === 'approved'
                              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                              : req.status === 'rejected'
                              ? 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                              : 'bg-amber-500/10 text-amber-500 border-amber-500/20'
                          }`}>
                            {req.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          {req.status === 'pending' ? (
                            <div className="flex justify-end gap-1.5">
                              <button
                                onClick={() => handleUpdateRequestStatus(req.id, 'approved')}
                                className="p-1 px-2.5 rounded bg-emerald-500/20 hover:bg-emerald-500 text-emerald-400 hover:text-black font-bold text-[10px] transition-all flex items-center gap-1 uppercase"
                              >
                                <Check className="w-3 h-3" />
                                <span>Aprovar</span>
                              </button>
                              <button
                                onClick={() => handleUpdateRequestStatus(req.id, 'rejected')}
                                className="p-1 px-2.5 rounded bg-rose-500/20 hover:bg-rose-500 text-rose-400 hover:text-black font-bold text-[10px] transition-all flex items-center gap-1 uppercase"
                              >
                                <X className="w-3 h-3" />
                                <span>Rejeitar</span>
                              </button>
                            </div>
                          ) : (
                            <span className="text-[10px] text-neutral-500 italic">Histórico Concluído</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ---------------------------------------------------------------------
            TAB 2: SOFTWARE CRUD LIST & MANAGER
            --------------------------------------------------------------------- */}
        {activeTab === 'software' && (
          <div className="space-y-6 text-left">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#0a0a0a] p-4 rounded-2xl border border-white/5">
              
              {/* Search & Category filter */}
              <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                <input
                  type="text"
                  placeholder="Pesquisar softwares..."
                  value={swSearch}
                  onChange={(e) => setSwSearch(e.target.value)}
                  className="bg-neutral-900 border border-white/5 px-3.5 py-2 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500/30 w-full sm:w-64"
                />
                
                <select
                  value={swCategoryFilter}
                  onChange={(e) => setSwCategoryFilter(e.target.value)}
                  className="bg-neutral-900 border border-white/5 px-3 py-2 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500/30 font-mono"
                >
                  <option value="all">TODAS CATEGORIAS</option>
                  <option value="petroleum">PETRÓLEO</option>
                  <option value="gas">GÁS NATURAL</option>
                  <option value="biofuels">BIOCOMBUSTÍVEIS</option>
                  <option value="utility">UTILIDADES</option>
                </select>
              </div>

              <button
                onClick={handleOpenAddModal}
                className="py-2.5 px-4 rounded-xl bg-amber-500 text-black hover:opacity-95 text-xs font-bold flex items-center gap-2 transition-all w-full md:w-auto justify-center"
              >
                <Plus className="w-4 h-4 stroke-[3px]" />
                <span>Adicionar Software</span>
              </button>
            </div>

            {/* List Table of softwares with CRUD buttons */}
            <div className="bg-[#0c0c0c] border border-white/5 rounded-2xl overflow-hidden">
              <table className="w-full text-left text-xs divide-y divide-white/5">
                <thead>
                  <tr className="text-neutral-500 font-mono uppercase text-[10px] pb-2">
                    <th className="py-4 px-6">Software</th>
                    <th className="py-4 px-6">Categoria</th>
                    <th className="py-4 px-6">Ano Lançamento</th>
                    <th className="py-4 px-6">Versão / Badge</th>
                    <th className="py-4 px-6">Recursos Técnicos</th>
                    <th className="py-4 px-6 text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredProducts.map((p) => (
                    <tr key={p.id} className="hover:bg-white/[0.01] transition-colors">
                      <td className="py-4 px-6">
                        <div className="space-y-1">
                          <p className="font-display font-black text-white text-sm">{p.name}</p>
                          <p className="text-[10px] text-neutral-500 font-mono uppercase">{p.id}</p>
                          <p className="text-neutral-400 text-xs line-clamp-1 max-w-sm">{p.descriptionPt}</p>
                        </div>
                      </td>
                      <td className="py-4 px-6 uppercase font-mono text-[10px]">
                        <span className={`px-2 py-0.5 rounded ${
                          p.category === 'petroleum' ? 'bg-amber-500/10 text-amber-500' :
                          p.category === 'gas' ? 'bg-orange-500/10 text-orange-500' :
                          p.category === 'biofuels' ? 'bg-emerald-500/10 text-emerald-500' :
                          'bg-sky-500/10 text-sky-500'
                        }`}>
                          {p.category}
                        </span>
                      </td>
                      <td className="py-4 px-6 font-mono font-bold text-neutral-300">
                        {p.releaseYear}
                      </td>
                      <td className="py-4 px-6 space-y-1">
                        <span className="font-mono text-white block">{p.version}</span>
                        <span className="px-1.5 py-0.5 rounded text-[9px] bg-white/5 text-neutral-400 font-bold uppercase">{p.badge}</span>
                      </td>
                      <td className="py-4 px-6 font-mono text-[9px] text-neutral-400 space-y-1.5 max-w-xs">
                        <div className="flex items-center gap-1">
                          <Cpu className="w-3.5 h-3.5 text-amber-500" />
                          <span>{p.techSpecs?.language || 'N/A'}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                          <span>{p.techSpecs?.database || 'N/A'}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <div className="flex justify-end gap-1.5">
                          <button
                            onClick={() => handleOpenEditModal(p)}
                            className="p-1.5 rounded bg-white/5 hover:bg-amber-500/10 text-neutral-400 hover:text-amber-400 transition-all border border-transparent hover:border-amber-500/20"
                            title="Editar Software"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(p.id, p.name)}
                            className="p-1.5 rounded bg-white/5 hover:bg-rose-500/10 text-neutral-400 hover:text-rose-400 transition-all border border-transparent hover:border-rose-500/20"
                            title="Remover Software"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredProducts.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-neutral-500 italic font-mono text-xs">
                        Nenhum software cadastrado com os filtros selecionados.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ---------------------------------------------------------------------
            TAB 3: COMPREHENSIVE STATISTICS SUMMARY
            --------------------------------------------------------------------- */}
        {activeTab === 'statistics' && (
          <div className="space-y-8 text-left animate-fade-in">
            {/* Quick Summary Numbers */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#0a0a0a] border border-white/5 p-6 rounded-2xl flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-neutral-500 font-mono uppercase">Taxa de Aprovação de Licenças</p>
                  <p className="text-3xl font-display font-black text-emerald-400 mt-2">
                    {statsSummary.total > 0 ? ((statsSummary.approved / statsSummary.total) * 100).toFixed(1) : 0}%
                  </p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                  <CheckCircle className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-[#0a0a0a] border border-white/5 p-6 rounded-2xl flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-neutral-500 font-mono uppercase">Volume de Desenvolvimento</p>
                  <p className="text-3xl font-display font-black text-white mt-2">
                    {products.length} Módulos
                  </p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500">
                  <Cpu className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-[#0a0a0a] border border-white/5 p-6 rounded-2xl flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-neutral-500 font-mono uppercase">Lojas e Hubs Regionais Ativos</p>
                  <p className="text-3xl font-display font-black text-sky-400 mt-2">
                    {regionalChartData.length} Hubs
                  </p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-sky-500/10 flex items-center justify-center text-sky-500">
                  <MapPin className="w-6 h-6" />
                </div>
              </div>
            </div>

            {/* Regional Map Chart & Company Stats */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Regional Bar Chart */}
              <div className="lg:col-span-7 bg-[#0c0c0c] border border-white/5 p-6 rounded-2xl">
                <h4 className="text-sm font-bold uppercase tracking-tight text-white mb-1">
                  Distribuição de Licenciamento por Região Energética
                </h4>
                <p className="text-[10px] text-neutral-500 font-mono uppercase mb-6">
                  CIDADES DO SECTOR DE EXTRAÇÃO DE PETRÓLEO E GÁS EM ANGOLA
                </p>

                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={regionalChartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.02)" />
                      <XAxis dataKey="region" stroke="#555" fontSize={10} fontStyle="italic" />
                      <YAxis stroke="#555" fontSize={10} />
                      <ChartTooltip
                        contentStyle={{ backgroundColor: '#111', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12 }}
                      />
                      <Bar dataKey="pedidos" fill="#f59e0b" radius={[4, 4, 0, 0]}>
                        {regionalChartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#f59e0b' : '#f97316'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Company Leaderboard of requests */}
              <div className="lg:col-span-5 bg-[#0c0c0c] border border-white/5 p-6 rounded-2xl flex flex-col justify-between">
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-tight text-white mb-1">
                    Ranking de Concessionárias / Clientes
                  </h4>
                  <p className="text-[10px] text-neutral-500 font-mono uppercase mb-5">
                    SOLICITAÇÃO DE APIS MAIS ATIVAS DO PORTAL
                  </p>

                  <div className="space-y-3">
                    {/* Hardcoded leaderboard metrics compiled from requests array dynamically */}
                    {Object.entries(
                      requests.reduce((acc, r) => {
                        acc[r.company] = (acc[r.company] || 0) + 1;
                        return acc;
                      }, {} as Record<string, number>)
                    )
                      .sort((a, b) => (b[1] as number) - (a[1] as number))
                      .slice(0, 5)
                      .map(([company, count], idx) => (
                        <div key={idx} className="flex justify-between items-center bg-white/[0.02] border border-white/5 p-3 rounded-xl">
                          <div className="flex items-center gap-2.5">
                            <span className="font-mono text-xs text-amber-500 font-bold">#{idx + 1}</span>
                            <span className="text-xs font-semibold text-white">{company}</span>
                          </div>
                          <span className="font-mono text-xs text-neutral-400 font-bold">{count} pedidos</span>
                        </div>
                      ))}
                  </div>
                </div>

                <div className="text-[10px] font-mono text-neutral-500 leading-relaxed border-t border-white/5 pt-4 mt-6">
                  ⚠️ Dados atualizados em tempo real de acordo com as ações de aprovação ou rejeição realizadas no painel geral de controle.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ---------------------------------------------------------------------
            TAB 4: MONOSPACE LOGS TERMINAL
            --------------------------------------------------------------------- */}
        {activeTab === 'logs' && (
          <div className="space-y-6 text-left">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[#0a0a0a] p-4 rounded-2xl border border-white/5">
              
              {/* Log Filters */}
              <div className="flex gap-2">
                {['all', 'info', 'success', 'warning', 'error'].map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setLogFilter(lvl)}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-mono uppercase border transition-all ${
                      logFilter === lvl
                        ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                        : 'text-neutral-500 hover:text-white hover:bg-white/5 border-transparent'
                    }`}
                  >
                    {lvl === 'all' ? 'TODOS' : lvl}
                  </button>
                ))}
              </div>

              <button
                onClick={handleClearLogs}
                className="py-1.5 px-3 rounded-lg bg-rose-500/10 hover:bg-rose-500 hover:text-black border border-rose-500/25 text-rose-400 font-mono text-[10px] uppercase font-bold transition-all"
              >
                Limpar Logs
              </button>
            </div>

            {/* Simulated Terminal Log Output */}
            <div className="bg-[#050505] border border-white/10 rounded-2xl p-6 font-mono text-xs max-h-[500px] overflow-y-auto space-y-2.5 shadow-inner">
              {filteredLogs.map((lg) => (
                <div key={lg.id} className="flex items-start gap-3 text-left">
                  <span className="text-neutral-600 select-none shrink-0">
                    [{lg.timestamp.slice(11, 19)}]
                  </span>
                  
                  <span className={`px-1.5 rounded text-[9px] uppercase font-bold tracking-wider shrink-0 leading-tight py-0.5 ${
                    lg.level === 'info' ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' :
                    lg.level === 'success' ? 'bg-emerald-500/10 text-emerald-450 border border-emerald-500/20' :
                    lg.level === 'warning' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                    'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                  }`}>
                    {lg.level}
                  </span>

                  <span className="text-neutral-500 select-none shrink-0 italic">
                    &lt;{lg.user}&gt;
                  </span>

                  <span className={`leading-normal ${
                    lg.level === 'error' ? 'text-rose-400 font-bold' :
                    lg.level === 'warning' ? 'text-amber-450' :
                    lg.level === 'success' ? 'text-emerald-400' :
                    'text-neutral-300'
                  }`}>
                    {lg.message}
                  </span>
                </div>
              ))}

              {filteredLogs.length === 0 && (
                <div className="text-neutral-600 text-center py-6">
                  &gt; NENHUM LOG REGISTADO NESTA CATEGORIA.
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* ---------------------------------------------------------------------
          MODAL DE FORMULÁRIO (ADD / EDIT SOFTWARE)
          --------------------------------------------------------------------- */}
      <AnimatePresence>
        {isFormModalOpen && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFormModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="relative w-full max-w-2xl bg-neutral-950 border border-white/10 rounded-[28px] p-6 md:p-8 max-h-[90vh] overflow-y-auto text-left z-10 space-y-6"
            >
              <button
                onClick={() => setIsFormModalOpen(false)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-all"
              >
                <X className="w-4 h-4" />
              </button>

              <div>
                <h3 className="font-display font-black text-xl text-white">
                  {editingProduct ? 'Editar Especificações de Software' : 'Adicionar Novo Software DPDT'}
                </h3>
                <p className="text-xs text-neutral-500 font-mono uppercase tracking-wider mt-1">
                  CONFIGURAÇÕES DE METADADOS DA EXTRAÇÃO DE PETRÓLEO E GÁS
                </p>
              </div>

              <form onSubmit={handleSaveProduct} className="space-y-4 text-xs text-neutral-300">
                
                {/* Row 1 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-neutral-400 font-semibold block">Nome do Software</label>
                    <input
                      type="text"
                      required
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      className="w-full bg-neutral-900 border border-white/5 px-3 py-2 rounded-xl text-white focus:outline-none focus:border-amber-500/30 font-medium"
                      placeholder="Ex: COPIA HorizonTracker"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-neutral-400 font-semibold block">Categoria de Energia</label>
                    <select
                      value={formCategory}
                      onChange={(e) => setFormCategory(e.target.value as SoftwareProduct['category'])}
                      className="w-full bg-neutral-900 border border-white/5 px-3 py-2 rounded-xl text-white focus:outline-none focus:border-amber-500/30 font-mono"
                    >
                      <option value="petroleum">PETRÓLEO</option>
                      <option value="gas">GÁS NATURAL</option>
                      <option value="biofuels">BIOCOMBUSTÍVEIS</option>
                      <option value="utility">UTILIDADES</option>
                    </select>
                  </div>
                </div>

                {/* Row 2 */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-neutral-400 font-semibold block">Ano de Lançamento</label>
                    <input
                      type="number"
                      required
                      value={formReleaseYear}
                      onChange={(e) => setFormReleaseYear(Number(e.target.value))}
                      className="w-full bg-neutral-900 border border-white/5 px-3 py-2 rounded-xl text-white focus:outline-none focus:border-amber-500/30 font-mono"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-neutral-400 font-semibold block">Versão</label>
                    <input
                      type="text"
                      required
                      value={formVersion}
                      onChange={(e) => setFormVersion(e.target.value)}
                      className="w-full bg-neutral-900 border border-white/5 px-3 py-2 rounded-xl text-white focus:outline-none focus:border-amber-500/30 font-mono"
                      placeholder="Ex: v1.0.0"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-neutral-400 font-semibold block">Badge Visual</label>
                    <input
                      type="text"
                      required
                      value={formBadge}
                      onChange={(e) => setFormBadge(e.target.value)}
                      className="w-full bg-neutral-900 border border-white/5 px-3 py-2 rounded-xl text-white focus:outline-none focus:border-amber-500/30"
                      placeholder="Ex: AI-Powered"
                    />
                  </div>
                </div>

                {/* Form Descriptions */}
                <div className="space-y-1.5">
                  <label className="text-neutral-400 font-semibold block">Descrição em Português</label>
                  <textarea
                    rows={2}
                    required
                    value={formDescPt}
                    onChange={(e) => setFormDescPt(e.target.value)}
                    className="w-full bg-neutral-900 border border-white/5 px-3 py-2 rounded-xl text-white focus:outline-none focus:border-amber-500/30 leading-normal"
                    placeholder="Descrição detalhada para os operadores do DPDT..."
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-neutral-400 font-semibold block">Descrição em Inglês (Opcional)</label>
                  <textarea
                    rows={2}
                    value={formDescEn}
                    onChange={(e) => setFormDescEn(e.target.value)}
                    className="w-full bg-neutral-900 border border-white/5 px-3 py-2 rounded-xl text-white focus:outline-none focus:border-amber-500/30 leading-normal"
                    placeholder="English translation description..."
                  />
                </div>

                {/* Portfólio URL */}
                <div className="space-y-1.5">
                  <label className="text-neutral-400 font-semibold block">URL do Portfólio do Software (Link Externo)</label>
                  <input
                    type="url"
                    value={formPortfolioUrl}
                    onChange={(e) => setFormPortfolioUrl(e.target.value)}
                    className="w-full bg-neutral-900 border border-white/5 px-3 py-2 rounded-xl text-white focus:outline-none focus:border-amber-500/30 font-mono"
                    placeholder="Ex: https://cgc-angola.com/meu-software"
                  />
                </div>

                {/* Sub-Header: Tech Specs */}
                <div className="border-t border-white/5 pt-4">
                  <h4 className="text-xs font-bold text-amber-500 uppercase tracking-widest font-mono">
                    Especificações de Engenharia e Tecnologias
                  </h4>
                </div>

                {/* Row 4 */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-neutral-400 font-semibold block">Linguagem Principal</label>
                    <input
                      type="text"
                      value={formLang}
                      onChange={(e) => setFormLang(e.target.value)}
                      className="w-full bg-neutral-900 border border-white/5 px-3 py-2 rounded-xl text-white focus:outline-none focus:border-amber-500/30 font-mono"
                      placeholder="Ex: C++ / CUDA"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-neutral-400 font-semibold block">Motor de Banco Dados</label>
                    <input
                      type="text"
                      value={formDB}
                      onChange={(e) => setFormDB(e.target.value)}
                      className="w-full bg-neutral-900 border border-white/5 px-3 py-2 rounded-xl text-white focus:outline-none focus:border-amber-500/30 font-mono"
                      placeholder="Ex: PostgreSQL"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-neutral-400 font-semibold block">Plataforma / Framework</label>
                    <input
                      type="text"
                      value={formFramework}
                      onChange={(e) => setFormFramework(e.target.value)}
                      className="w-full bg-neutral-900 border border-white/5 px-3 py-2 rounded-xl text-white focus:outline-none focus:border-amber-500/30 font-mono"
                      placeholder="Ex: React / Three.js"
                    />
                  </div>
                </div>

                {/* Bullet Capabilities list */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-neutral-400 font-semibold block">Recursos em PT (Um por linha)</label>
                    <textarea
                      rows={2}
                      value={formFeaturesPt}
                      onChange={(e) => setFormFeaturesPt(e.target.value)}
                      className="w-full bg-neutral-900 border border-white/5 px-3 py-2 rounded-xl text-white focus:outline-none focus:border-amber-500/30 font-mono leading-normal"
                      placeholder="Ex: Rastreio automático 3D&#10;Deteção em tempo real"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-neutral-400 font-semibold block">Recursos em EN (Um por linha)</label>
                    <textarea
                      rows={2}
                      value={formFeaturesEn}
                      onChange={(e) => setFormFeaturesEn(e.target.value)}
                      className="w-full bg-neutral-900 border border-white/5 px-3 py-2 rounded-xl text-white focus:outline-none focus:border-amber-500/30 font-mono leading-normal"
                      placeholder="Ex: Live 3D automated tracking&#10;Real-time detection"
                    />
                  </div>
                </div>

                {/* Submit Controls */}
                <div className="pt-4 flex justify-end gap-3 border-t border-white/5">
                  <button
                    type="button"
                    onClick={() => setIsFormModalOpen(false)}
                    className="py-2.5 px-5 rounded-xl bg-white/5 hover:bg-white/10 text-neutral-300 font-semibold transition-all"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="py-2.5 px-6 rounded-xl bg-amber-500 text-black font-bold hover:opacity-95 transition-all shadow-lg shadow-amber-500/10"
                  >
                    {editingProduct ? 'Gravar Alterações' : 'Publicar Software'}
                  </button>
                </div>

              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
