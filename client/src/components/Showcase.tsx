import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Sparkles, Code, Orbit, Terminal, Cpu, Database, Smartphone, Check, Copy, Map, Search, Plus, Trash2, Settings, Navigation, Camera, UploadCloud, DownloadCloud, Eye, X, Link2, LogOut, MapPin, User, ChevronDown, Gauge, Thermometer, Activity, Layers, Flame } from 'lucide-react';
import { Language, translations } from '../lib/translations';

interface ShowcaseProps {
  language: Language;
  theme: 'light' | 'dark';
}

export default function Showcase({ language, theme }: ShowcaseProps) {
  const [activeTab, setActiveTab] = useState<'users' | 'sales' | 'security'>('users');
  const [copied, setCopied] = useState(false);

  // COPIA Colect interactive state
  const [colectPoints, setColectPoints] = useState([
    { id: 1, name: 'Partida de L...', lat: -11.758657, lng: 19.909760, time: '09:07', sector: 'Sector 1' },
    { id: 2, name: 'ST-59. Sector 2', lat: -11.608398, lng: 19.984370, time: '12:53', sector: 'Sector 2' },
    { id: 3, name: 'ST-57. Sector 2', lat: -11.628185, lng: 19.986148, time: '12:53', sector: 'Sector 2' },
    { id: 4, name: 'ST-58 Sector 2', lat: -11.626435, lng: 19.985698, time: '12:53', sector: 'Sector 2' },
    { id: 5, name: 'ST-60 Sector 2', lat: -11.606592, lng: 19.984289, time: '12:53', sector: 'Sector 2' },
    { id: 6, name: 'ST-61 Sector 2', lat: -11.604784, lng: 19.984247, time: '12:53', sector: 'Sector 2' },
  ]);
  const [selectedPointId, setSelectedPointId] = useState<number>(2);
  const [colectSearchQuery, setColectSearchQuery] = useState('');
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncMessage, setSyncMessage] = useState('');

  const selectedPoint = colectPoints.find(p => p.id === selectedPointId) || colectPoints[1];

  // Reservoir Simulation States for geological/petroleum clients
  const [simPressure, setSimPressure] = useState<number>(280);
  const [simTemperature, setSimTemperature] = useState<number>(120);
  const [simFluidType, setSimFluidType] = useState<'oil' | 'gas' | 'condensate'>('oil');
  const [simHorizon, setSimHorizon] = useState<number>(1);
  const [simTab, setSimTab] = useState<'pvt' | 'seis'>('pvt');

  const handleAddPoint = () => {
    const nextId = colectPoints.length > 0 ? Math.max(...colectPoints.map(p => p.id)) + 1 : 1;
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    
    // Generate coordinate close to Sector 2
    const randomOffsetLat = (Math.random() - 0.5) * 0.05;
    const randomOffsetLng = (Math.random() - 0.5) * 0.05;
    const newLat = Number((-11.61 + randomOffsetLat).toFixed(6));
    const newLng = Number((19.98 + randomOffsetLng).toFixed(6));
    
    const newPoint = {
      id: nextId,
      name: `ST-${60 + nextId}. Sector 2`,
      lat: newLat,
      lng: newLng,
      time: timeStr,
      sector: 'Sector 2'
    };

    setColectPoints([newPoint, ...colectPoints]);
    setSelectedPointId(nextId);
  };

  const handleDeletePoint = (id: number) => {
    setColectPoints(colectPoints.filter(p => p.id !== id));
    if (selectedPointId === id) {
      const remaining = colectPoints.filter(p => p.id !== id);
      if (remaining.length > 0) {
        setSelectedPointId(remaining[0].id);
      }
    }
  };

  const handleSyncData = () => {
    setIsSyncing(true);
    setSyncMessage(language === 'pt' ? 'A sincronizar dados...' : 'Synchronizing local cache...');
    setTimeout(() => {
      setIsSyncing(false);
      setSyncMessage(language === 'pt' ? 'Sincronizado!' : 'Synced successfully!');
      setTimeout(() => setSyncMessage(''), 2000);
    }, 1500);
  };

  const t = translations[language];
  const isLight = theme === 'light';

  // Auto-rotating simulated statistics on the mobile phone inside the Showcase
  useEffect(() => {
    const tabs: ('users' | 'sales' | 'security')[] = ['users', 'sales', 'security'];
    const interval = setInterval(() => {
      setActiveTab((prev) => {
        const currIndex = tabs.indexOf(prev);
        const nextIndex = (currIndex + 1) % tabs.length;
        return tabs[nextIndex];
      });
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const sampleCode = `import { CopiaCore } from "@copia/sdk";

// Initialize secure local sandbox
const copia = new CopiaCore({
  apiKey: process.env.GEMINI_API_KEY,
  environment: "production",
  sandbox: true
});

// Run reactive state optimization
const state = await copia.compile({
  theme: "geometric-balance",
  glowIntensity: 0.85,
  borderRadius: "24px"
});

console.log(\`System optimized: \${state.latency}ms\`);`;

  const copyCode = () => {
    navigator.clipboard.writeText(sampleCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="showcase" className={`py-24 relative overflow-hidden border-y transition-colors duration-500 ${
      isLight ? 'bg-white border-neutral-200' : 'bg-[#101010] border-white/5'
    }`}>
      {/* Background radial effects */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-orange-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/4 left-10 w-[250px] h-[250px] bg-amber-500/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">

        {/* SECTION 1: SMARTPHONE MOCKUP & FLOATING CARDS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center mb-32">
          
          {/* Left Side: Dynamic Copywriting */}
          <div className="lg:col-span-5 text-left space-y-6">
            <span className="font-mono text-xs text-amber-500 uppercase tracking-widest font-semibold block">
              {t.showcaseLabel}
            </span>
            <h2 className={`font-display text-3xl md:text-4xl lg:text-[40px] leading-tight font-extrabold tracking-tight transition-colors ${
              isLight ? 'text-neutral-900' : 'text-white'
            }`}>
              {language === 'pt' ? 'Mobilidade total com' : 'Total mobility with'} <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-500 to-orange-500 font-black">
                COPIA Colect.
              </span>
            </h2>
            <p className={`leading-relaxed font-sans text-sm md:text-base ${
              isLight ? 'text-neutral-600' : 'text-neutral-400'
            }`}>
              {t.showcaseDesc}
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex gap-3 items-start">
                <div className="w-5 h-5 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 mt-1">
                  <Smartphone className="w-3 h-3" />
                </div>
                <div>
                  <h4 className={`text-sm font-bold ${isLight ? 'text-neutral-900' : 'text-white'}`}>
                    {language === 'pt' ? 'Viewport Universal Adaptável' : 'Universal Adaptive Viewport'}
                  </h4>
                  <p className={`text-xs ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`}>
                    {language === 'pt' ? 'Garante margens e áreas de clique confortáveis de 44px em celulares.' : 'Maintains 44px responsive touch bounds natively on small screens.'}
                  </p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="w-5 h-5 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 mt-1">
                  <Shield className="w-3 h-3" />
                </div>
                <div>
                  <h4 className={`text-sm font-bold ${isLight ? 'text-neutral-900' : 'text-white'}`}>
                    {language === 'pt' ? 'Cofre de Segurança Local' : 'Biometric Vault Integration'}
                  </h4>
                  <p className={`text-xs ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`}>
                    {language === 'pt' ? 'Chaves salvas localmente e isoladas usando as credenciais do dispositivo.' : 'Secure client keys using Keychain access hooks on compatible mobile hardware.'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Floating Smartphone Mockup & Cards */}
          <div className="lg:col-span-7 relative h-[650px] flex items-center justify-center">
            
            {/* Ambient Backlight glow */}
            <div className="absolute w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-[100px] pointer-events-none" />

            {/* Smartphone Mockup */}
            <div className="w-[290px] h-[580px] rounded-[44px] bg-neutral-950 border-[6px] border-neutral-800 p-2.5 shadow-[0_25px_60px_rgba(0,0,0,0.95)] relative overflow-hidden flex flex-col animate-float">
              
              {/* Dynamic Speaker Notch */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-4 rounded-full bg-neutral-800 flex items-center justify-center z-30">
                <div className="w-10 h-1 bg-neutral-900 rounded-full" />
                <div className="w-1.5 h-1.5 bg-neutral-900 rounded-full ml-1.5" />
              </div>

              {/* Phone Content Canvas */}
              <div className={`flex-1 rounded-[32px] overflow-hidden flex flex-col text-neutral-800 select-none ${
                isLight ? 'bg-[#f4f2ee]' : 'bg-[#121212] text-neutral-100'
              } pt-5 relative z-10 font-sans`}>

                {/* Header: Logo, Title, User Badge */}
                <div className={`px-2 py-1.5 flex items-center justify-between border-b ${
                  isLight ? 'bg-white border-neutral-200' : 'bg-neutral-900/90 border-neutral-800'
                }`}>
                  <div className="flex items-center gap-1">
                    <div className="w-4 h-4 rounded-xs bg-amber-500/10 border border-amber-500 flex items-center justify-center">
                      <Shield className="w-2.5 h-2.5 text-amber-500" />
                    </div>
                    <span className={`text-[9px] font-extrabold tracking-tight ${isLight ? 'text-neutral-900' : 'text-white'}`}>Copia Colect</span>
                  </div>
                  
                  <div className="flex items-center gap-1">
                    {/* Theme Toggle icon visual */}
                    <div className="w-3.5 h-3.5 rounded-full border border-neutral-400 flex items-center justify-center overflow-hidden bg-neutral-200/50 dark:bg-neutral-700/50 cursor-pointer">
                      <div className="w-1.5 h-3.5 bg-neutral-800 dark:bg-white mr-1.5" />
                    </div>
                    <Link2 className="w-3 h-3 text-neutral-400" />
                    <div className={`flex items-center gap-0.5 py-0.5 px-1 rounded-full border text-[7px] font-medium ${
                      isLight ? 'bg-neutral-100 border-neutral-200 text-neutral-700' : 'bg-neutral-800 border-neutral-700 text-neutral-300'
                    }`}>
                      <User className="w-1.5 h-1.5 text-neutral-400" />
                      <span className="max-w-[45px] truncate">Mauro Canhanga</span>
                    </div>
                    <LogOut className="w-2.5 h-2.5 text-red-500 cursor-pointer" />
                  </div>
                </div>

                {/* Selector / Action Bar */}
                <div className={`px-2 py-1 flex items-center justify-between border-b text-[9px] ${
                  isLight ? 'bg-white border-neutral-200/60' : 'bg-neutral-900/50 border-neutral-800'
                }`}>
                  <div className="flex items-center gap-1 flex-1 max-w-[120px]">
                    <Map className="w-2.5 h-2.5 text-neutral-500" />
                    <div className={`flex items-center justify-between px-1 py-0.5 rounded border w-full font-medium ${
                      isLight ? 'bg-[#f4f2ee] border-neutral-300 text-neutral-800' : 'bg-neutral-800 border-neutral-700 text-neutral-200'
                    }`}>
                      <span className="truncate text-[8px]">Sondagem Geotecnica</span>
                      <ChevronDown className="w-2 h-2 text-neutral-400" />
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5 text-neutral-500">
                    <button onClick={handleAddPoint} className="p-0.5 rounded bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20">
                      <Plus className="w-2.5 h-2.5" />
                    </button>
                    <button className="p-0.5 rounded hover:bg-neutral-200 dark:hover:bg-neutral-800">
                      <Code className="w-2.5 h-2.5" />
                    </button>
                    <button onClick={() => handleDeletePoint(selectedPointId)} className="p-0.5 rounded hover:bg-neutral-200 dark:hover:bg-neutral-800 text-red-500">
                      <Trash2 className="w-2.5 h-2.5" />
                    </button>
                    <button className="p-0.5 rounded hover:bg-neutral-200 dark:hover:bg-neutral-800">
                      <Settings className="w-2.5 h-2.5" />
                    </button>
                  </div>
                </div>

                {/* Search Bar */}
                <div className="p-1.5">
                  <div className={`flex items-center gap-1 px-1.5 py-1 rounded border text-[9px] ${
                    isLight ? 'bg-white border-neutral-300' : 'bg-neutral-900 border-neutral-800'
                  }`}>
                    <Search className="w-3.5 h-3.5 text-neutral-400" />
                    <input
                      type="text"
                      placeholder={language === 'pt' ? 'Buscar endereço ou local...' : 'Search address or location...'}
                      value={colectSearchQuery}
                      onChange={(e) => setColectSearchQuery(e.target.value)}
                      className="bg-transparent focus:outline-hidden w-full text-neutral-700 dark:text-neutral-300 text-[8px]"
                    />
                  </div>
                </div>

                {/* Map Area */}
                <div className="relative h-32 bg-[#f1eedc] dark:bg-[#1a1c22] border-y border-neutral-200/80 dark:border-neutral-800/80 overflow-hidden flex flex-col justify-between p-1.5">
                  
                  {/* Map Grid background simulation */}
                  <div className="absolute inset-0 opacity-15 dark:opacity-5 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:12px_12px] pointer-events-none" />
                  
                  {/* Simulated road/path lines */}
                  <svg className="absolute inset-0 w-full h-full text-amber-500/35 dark:text-amber-500/15 pointer-events-none">
                    <path d="M10,60 Q90,30 140,80 T260,70" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2,2" />
                    <path d="M40,110 Q140,80 180,20 T240,5" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2,2" />
                  </svg>

                  {/* Zoom Controls */}
                  <div className="flex flex-col gap-0.5 z-20 absolute left-1.5 top-1.5">
                    <button className="w-4.5 h-4.5 rounded bg-white border border-neutral-300 shadow-xs flex items-center justify-center font-bold text-[9px] text-neutral-800 hover:bg-neutral-100">
                      +
                    </button>
                    <button className="w-4.5 h-4.5 rounded bg-white border border-neutral-300 shadow-xs flex items-center justify-center font-bold text-[9px] text-neutral-800 hover:bg-neutral-100">
                      -
                    </button>
                  </div>

                  {/* Map Markers */}
                  <div className="absolute inset-0 z-10 pointer-events-none">
                    
                    {/* Simulated Path Line */}
                    <svg className="absolute inset-0 w-full h-full text-emerald-500/40 pointer-events-none">
                      <line x1="125" y1="20" x2="135" y2="55" stroke="currentColor" strokeWidth="1" strokeDasharray="2,2" />
                      <line x1="135" y1="55" x2="145" y2="90" stroke="currentColor" strokeWidth="1" strokeDasharray="2,2" />
                    </svg>

                    {/* Marker 3 (ST-61) */}
                    <div className="absolute left-[85px] top-[10px] flex flex-col items-center select-none cursor-pointer pointer-events-auto" onClick={() => setSelectedPointId(6)}>
                      <div className={`px-1 py-0.5 text-[6px] font-bold rounded-xs shadow-xs border scale-90 ${
                        selectedPointId === 6 ? 'bg-amber-500 text-white border-amber-600' : 'bg-white text-neutral-800 border-neutral-200'
                      }`}>
                        ST-61 Sector 2
                      </div>
                      <div className="w-3 h-3 rounded-full bg-emerald-500/30 border border-emerald-500 flex items-center justify-center text-[6px] font-bold text-emerald-700 dark:text-emerald-300 mt-0.5">
                        6
                      </div>
                    </div>

                    {/* Marker 2 (ST-60) */}
                    <div className="absolute left-[85px] top-[48px] flex flex-col items-center select-none cursor-pointer pointer-events-auto" onClick={() => setSelectedPointId(5)}>
                      <div className={`px-1 py-0.5 text-[6px] font-bold rounded-xs shadow-xs border scale-90 ${
                        selectedPointId === 5 ? 'bg-amber-500 text-white border-amber-600' : 'bg-white text-neutral-800 border-neutral-200'
                      }`}>
                        ST-60 Sector 2
                      </div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500/30 border border-yellow-500 flex items-center justify-center text-[6px] font-bold text-yellow-700 dark:text-yellow-300 mt-0.5">
                        5
                      </div>
                    </div>

                    {/* Marker 1 (ST-59) */}
                    <div className="absolute left-[85px] top-[85px] flex flex-col items-center select-none cursor-pointer pointer-events-auto" onClick={() => setSelectedPointId(2)}>
                      <div className={`px-1 py-0.5 text-[6px] font-bold rounded-xs shadow-xs border scale-90 ${
                        selectedPointId === 2 ? 'bg-amber-500 text-white border-amber-600' : 'bg-white text-neutral-800 border-neutral-200'
                      }`}>
                        ST-59. Sector 2
                      </div>
                      <div className="w-3 h-3 rounded-full bg-amber-500/30 border border-amber-500 flex items-center justify-center text-[6px] font-bold text-amber-700 dark:text-amber-300 mt-0.5">
                        2
                      </div>
                    </div>
                  </div>

                  {/* Map Attribution */}
                  <div className="absolute bottom-1 right-1 text-[5px] font-mono bg-white/80 dark:bg-black/60 px-0.5 py-0.5 rounded text-neutral-500 pointer-events-none">
                    <span className="text-[#0074d9]">Leaflet</span> | © OpenStreetMap
                  </div>
                </div>

                {/* Coordinates Display Card & Controls */}
                <div className="p-1.5 space-y-1.5">
                  <div className={`p-1 rounded-md border text-center ${
                    isLight ? 'bg-white border-neutral-200' : 'bg-neutral-900 border-neutral-800'
                  }`}>
                    <div className="grid grid-cols-2 gap-0.5 text-[8px] font-mono text-neutral-500">
                      <div className="border-r border-neutral-200/60 pr-1">
                        <span className="block text-[5px] font-sans font-bold uppercase text-neutral-400">Latitude</span>
                        <span className="font-bold text-neutral-800 dark:text-neutral-200">
                          {selectedPointId === 2 ? '-8.933728' : selectedPoint.lat}
                        </span>
                      </div>
                      <div className="pl-1">
                        <span className="block text-[5px] font-sans font-bold uppercase text-neutral-400">Longitude</span>
                        <span className="font-bold text-neutral-800 dark:text-neutral-200">
                          {selectedPointId === 2 ? '13.190745' : selectedPoint.lng}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Circle Action Controls Grid */}
                  <div className="flex items-center justify-center gap-1.5">
                    <button
                      onClick={handleSyncData}
                      title="Locate"
                      className="w-5.5 h-5.5 rounded bg-[#0074d9] text-white flex items-center justify-center hover:bg-blue-600 transition-colors shadow-xs"
                    >
                      <Navigation className="w-3 h-3 rotate-45" />
                    </button>
                    
                    <button
                      onClick={handleAddPoint}
                      title="Add Point"
                      className="w-5.5 h-5.5 rounded bg-emerald-600 text-white flex items-center justify-center hover:bg-emerald-700 transition-colors shadow-xs"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                    
                    <button
                      onClick={handleSyncData}
                      title="Pinpoint Coordinate"
                      className="w-5.5 h-5.5 rounded bg-red-600 text-white flex items-center justify-center hover:bg-red-700 transition-colors shadow-xs"
                    >
                      <MapPin className="w-3 h-3" />
                    </button>
                    
                    <button
                      className={`w-5.5 h-5.5 rounded border flex items-center justify-center transition-colors ${
                        isLight ? 'bg-white border-neutral-300 text-neutral-600' : 'bg-neutral-800 border-neutral-700 text-neutral-300'
                      }`}
                    >
                      <div className="w-2 h-2 rounded-2xs border border-current" />
                    </button>
                    
                    <button
                      onClick={handleSyncData}
                      title="Camera Capture"
                      className={`w-5.5 h-5.5 rounded border flex items-center justify-center transition-colors ${
                        isLight ? 'bg-neutral-100 border-neutral-300 text-neutral-600' : 'bg-neutral-800 border-neutral-700 text-neutral-300'
                      }`}
                    >
                      <Camera className="w-3 h-3" />
                    </button>
                  </div>

                  {/* Upload/Download Snyc Row */}
                  <div className="flex items-center justify-center gap-2 text-[8px] font-semibold text-neutral-500 border-t border-neutral-200/50 dark:border-neutral-800/50 pt-1">
                    <button onClick={() => setColectPoints([])} title="Clear All" className="hover:text-red-500 p-0.5">
                      <Trash2 className="w-2.5 h-2.5" />
                    </button>
                    <button onClick={handleSyncData} title="Download" className="hover:text-emerald-500 p-0.5">
                      <DownloadCloud className="w-2.5 h-2.5 text-emerald-500" />
                    </button>
                    <button onClick={handleSyncData} title="Upload" className="hover:text-blue-500 p-0.5">
                      <UploadCloud className="w-2.5 h-2.5 text-blue-500" />
                    </button>
                  </div>

                  {/* Syncing Message Inside Phone */}
                  <AnimatePresence>
                    {syncMessage && (
                      <motion.div
                        initial={{ opacity: 0, y: 3 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 3 }}
                        className="bg-neutral-900 text-white text-[7px] font-mono py-0.5 rounded text-center"
                      >
                        {syncMessage}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* List Header */}
                <div className={`px-2 py-0.5 flex items-center justify-between border-t text-[8px] font-bold ${
                  isLight ? 'bg-[#e2dfd7] border-neutral-300/80 text-neutral-700' : 'bg-neutral-900 border-neutral-800 text-neutral-300'
                }`}>
                  <div className="flex items-center gap-1">
                    <Database className="w-2.5 h-2.5 text-neutral-500" />
                    <span>Pontos Coletados ( {colectPoints.length} )</span>
                  </div>
                </div>

                {/* Scrollable Points List */}
                <div className="flex-1 overflow-y-auto px-1 py-1 space-y-0.5 max-h-[120px] scrollbar-thin">
                  {colectPoints
                    .filter(p => colectSearchQuery === '' || p.name.toLowerCase().includes(colectSearchQuery.toLowerCase()))
                    .map((pt) => (
                      <div
                        key={pt.id}
                        onClick={() => setSelectedPointId(pt.id)}
                        className={`px-1.5 py-1 rounded-sm flex items-center justify-between text-[7px] border transition-all cursor-pointer ${
                          selectedPointId === pt.id
                            ? 'bg-amber-500/15 border-amber-500/40 text-neutral-900 dark:text-white font-bold'
                            : isLight ? 'bg-white border-neutral-200 text-neutral-700 hover:bg-neutral-50' : 'bg-neutral-900/50 border-neutral-800 text-neutral-300 hover:bg-neutral-800/40'
                        }`}
                      >
                        <div className="flex items-center gap-1 truncate">
                          {/* Dot Badge */}
                          <div className={`w-1 h-1 rounded-full ${
                            pt.id === 1 ? 'bg-[#2ecc71]' : 'bg-[#f1c40f]'
                          }`} />
                          
                          <span className="font-mono text-neutral-400 font-bold">#{pt.id}</span>
                          <span className="truncate max-w-[55px]">{pt.name}</span>
                        </div>
                        
                        <div className="flex items-center gap-1 text-neutral-400 font-mono text-[6px] shrink-0">
                          <span className="text-[#0074d9] font-medium truncate max-w-[65px]">{pt.lat.toFixed(5)}, {pt.lng.toFixed(5)}</span>
                          <span className="text-neutral-400 scale-90">{pt.time}</span>
                          <div className="flex items-center gap-0.5 ml-0.5 text-neutral-400">
                            <Eye className="w-2 h-2 hover:text-neutral-600 dark:hover:text-neutral-200" />
                            <Code className="w-2 h-2 hover:text-neutral-600 dark:hover:text-neutral-200" />
                            <X
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeletePoint(pt.id);
                              }}
                              className="w-2 h-2 hover:text-red-500"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                </div>

              </div>

              {/* Bottom Home Indicator */}
              <div className="w-20 h-1 bg-neutral-800 rounded-full mx-auto my-1 z-20" />
            </div>

            {/* Floating Card 1: GPS (Left) */}
            <motion.div
              style={{ x: -170, y: -90, zIndex: 20 }}
              className={`absolute hidden sm:flex border backdrop-blur-xl p-3 rounded-xl shadow-2xl items-center gap-2.5 w-44 hover:-translate-y-1 transition-all duration-300 ${
                isLight ? 'bg-white/95 border-neutral-200' : 'bg-[#151515]/90 border-white/8'
              }`}
            >
              <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 shrink-0">
                <Navigation className="w-4 h-4 rotate-45" />
              </div>
              <div className="flex flex-col text-left truncate">
                <span className="text-[8px] font-mono text-neutral-500 tracking-wider">EXATIDÃO GPS</span>
                <span className={`text-[11px] font-bold truncate ${isLight ? 'text-neutral-900' : 'text-white'}`}>&lt; 1.2m HDOP</span>
              </div>
            </motion.div>

            {/* Floating Card 2: Sync Status (Right) */}
            <motion.div
              style={{ x: 170, y: 110, zIndex: 20 }}
              className={`absolute hidden sm:flex border backdrop-blur-xl p-3 rounded-xl shadow-2xl items-center gap-2.5 w-44 hover:-translate-y-1 transition-all duration-300 ${
                isLight ? 'bg-white/95 border-neutral-200' : 'bg-[#151515]/90 border-white/8'
              }`}
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 shrink-0">
                <Database className="w-4 h-4" />
              </div>
              <div className="flex flex-col text-left truncate">
                <span className="text-[8px] font-mono text-neutral-500 tracking-wider">CACHE LOCAL</span>
                <span className={`text-[11px] font-bold truncate ${isLight ? 'text-neutral-900' : 'text-white'}`}>{colectPoints.length} Pontos</span>
              </div>
            </motion.div>

          </div>
        </div>

        {/* SECTION 2: INTERACTIVE SIMULATION & SOLVER ENGINE */}
        <div className={`border-t pt-28 ${isLight ? 'border-neutral-200' : 'border-white/5'}`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Column: Interactive Simulation Control Panel */}
            <div className="lg:col-span-6 relative">
              <div className="absolute -inset-2 bg-amber-500/10 rounded-2xl blur-xl pointer-events-none" />
              
              <div className="bg-neutral-950 rounded-2xl border border-white/10 shadow-2xl overflow-hidden relative z-10 text-white font-sans">
                
                {/* Header controls bar */}
                <div className="bg-neutral-900/80 px-4 py-3.5 border-b border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
                    <span className="text-xs text-neutral-200 font-bold tracking-wider font-mono uppercase">
                      {language === 'pt' ? 'SIMULADOR DE RESERVÁTORIOS COPIA' : 'COPIA RESERVOIR SIMULATOR'}
                    </span>
                  </div>
                  
                  {/* Mode Selector */}
                  <div className="flex bg-black/40 p-0.5 rounded-lg border border-white/5">
                    <button
                      onClick={() => setSimTab('pvt')}
                      className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${
                        simTab === 'pvt' ? 'bg-amber-500 text-neutral-950 shadow-md' : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      {language === 'pt' ? 'Termodinâmica PVT' : 'PVT Thermodynamics'}
                    </button>
                    <button
                      onClick={() => setSimTab('seis')}
                      className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${
                        simTab === 'seis' ? 'bg-amber-500 text-neutral-950 shadow-md' : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      {language === 'pt' ? 'Análise Sísmica' : 'Seismic Analysis'}
                    </button>
                  </div>
                </div>

                {/* Dashboard body */}
                <div className="p-5 space-y-6">
                  {simTab === 'pvt' ? (
                    <div className="space-y-5">
                      {/* Fluid Type Selectors */}
                      <div>
                        <label className="text-[10px] font-mono uppercase text-neutral-400 tracking-wider block mb-2">
                          {language === 'pt' ? 'Tipo de Fluído do Reservatório' : 'Reservoir Fluid Characterization'}
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          {(['oil', 'gas', 'condensate'] as const).map((t) => (
                            <button
                              key={t}
                              onClick={() => setSimFluidType(t)}
                              className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                                simFluidType === t
                                  ? 'bg-amber-500/10 border-amber-500 text-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.1)]'
                                  : 'bg-neutral-900 border-white/5 text-neutral-400 hover:text-neutral-200 hover:border-white/10'
                              }`}
                            >
                              {t === 'oil' && <Flame className="w-3.5 h-3.5 text-orange-500" />}
                              {t === 'gas' && <Layers className="w-3.5 h-3.5 text-blue-400" />}
                              {t === 'condensate' && <Sparkles className="w-3.5 h-3.5 text-emerald-400" />}
                              <span className="capitalize">
                                {t === 'oil' ? (language === 'pt' ? 'Óleo Leve' : 'Light Oil') : t === 'gas' ? (language === 'pt' ? 'Gás Natural' : 'Natural Gas') : (language === 'pt' ? 'Condensado' : 'Condensate')}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Interactive Sliders */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Pressure slider */}
                        <div className="bg-neutral-900/60 p-3 rounded-xl border border-white/5 space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider flex items-center gap-1">
                              <Gauge className="w-3.5 h-3.5 text-amber-500" />
                              {language === 'pt' ? 'Pressão (P)' : 'Pressure (P)'}
                            </span>
                            <span className="text-xs font-bold font-mono text-amber-400">{simPressure} bar</span>
                          </div>
                          <input
                            type="range"
                            min="100"
                            max="500"
                            value={simPressure}
                            onChange={(e) => setSimPressure(Number(e.target.value))}
                            className="w-full accent-amber-500 bg-neutral-800 h-1.5 rounded-lg appearance-none cursor-pointer"
                          />
                          <div className="flex justify-between text-[8px] font-mono text-neutral-600">
                            <span>100 bar</span>
                            <span>500 bar</span>
                          </div>
                        </div>

                        {/* Temperature slider */}
                        <div className="bg-neutral-900/60 p-3 rounded-xl border border-white/5 space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider flex items-center gap-1">
                              <Thermometer className="w-3.5 h-3.5 text-orange-500" />
                              {language === 'pt' ? 'Temperatura (T)' : 'Temperature (T)'}
                            </span>
                            <span className="text-xs font-bold font-mono text-orange-400">{simTemperature} °C</span>
                          </div>
                          <input
                            type="range"
                            min="50"
max="250"
                            value={simTemperature}
                            onChange={(e) => setSimTemperature(Number(e.target.value))}
                            className="w-full accent-orange-500 bg-neutral-800 h-1.5 rounded-lg appearance-none cursor-pointer"
                          />
                          <div className="flex justify-between text-[8px] font-mono text-neutral-600">
                            <span>50 °C</span>
                            <span>250 °C</span>
                          </div>
                        </div>
                      </div>

                      {/* Output Calculations Panel */}
                      <div className="bg-neutral-900 border border-white/5 rounded-xl p-4 space-y-3.5">
                        <div className="flex items-center justify-between border-b border-white/5 pb-2">
                          <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider">
                            {language === 'pt' ? 'Propriedades Termodinâmicas Calculadas' : 'Thermodynamic Properties'}
                          </span>
                          <span className="text-[9px] font-mono bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20">
                            {language === 'pt' ? 'MOTOR ESTÁVEL' : 'SOLVER STABLE'}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          {/* Z-Factor */}
                          <div className="space-y-1">
                            <span className="text-[9px] font-mono text-neutral-400 block">
                              {language === 'pt' ? 'Fator de Compressibilidade (Z)' : 'Compressibility Factor (Z)'}
                            </span>
                            <div className="flex items-baseline gap-1.5">
                              <span className="text-lg font-bold font-mono text-white">
                                {Number((1.0 - (simPressure / 1000) * 0.45 + (simTemperature / 500) * 0.15).toFixed(3))}
                              </span>
                              <span className="text-[8px] font-mono text-neutral-500">adimensional</span>
                            </div>
                            <div className="w-full bg-neutral-800 h-1 rounded-full overflow-hidden">
                              <div
                                className="bg-amber-500 h-full rounded-full transition-all duration-300"
                                style={{ width: `${Math.min(100, Math.max(10, ((1.0 - (simPressure / 1000) * 0.45 + (simTemperature / 500) * 0.15) * 80)))}%` }}
                              />
                            </div>
                          </div>

                          {/* Fluid Density */}
                          <div className="space-y-1">
                            <span className="text-[9px] font-mono text-neutral-400 block">
                              {language === 'pt' ? 'Densidade do Fluído Estimada' : 'Estimated Fluid Density'}
                            </span>
                            <div className="flex items-baseline gap-1.5">
                              <span className="text-lg font-bold font-mono text-white">
                                {simFluidType === 'oil' 
                                  ? (820 + (simPressure * 0.2) - (simTemperature * 0.3)).toFixed(1) 
                                  : simFluidType === 'gas' 
                                    ? (12 + (simPressure * 0.45) - (simTemperature * 0.05)).toFixed(1) 
                                    : (680 + (simPressure * 0.3) - (simTemperature * 0.4)).toFixed(1)}
                              </span>
                              <span className="text-[8px] font-mono text-neutral-500">kg/m³</span>
                            </div>
                            <div className="w-full bg-neutral-800 h-1 rounded-full overflow-hidden">
                              <div
                                className="bg-orange-500 h-full rounded-full transition-all duration-300"
                                style={{
                                  width: `${Math.min(100, Math.max(10, (
                                    simFluidType === 'oil' 
                                      ? 80 
                                      : simFluidType === 'gas' 
                                        ? 35 
                                        : 60
                                  )))}%`
                                }}
                              />
                            </div>
                          </div>
                        </div>

                        {/* Regime de Fluxo */}
                        <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs">
                          <span className="text-neutral-400 font-sans">
                            {language === 'pt' ? 'Regime de Escoamento:' : 'Flow Regime:'}
                          </span>
                          <span className="font-bold text-amber-400 uppercase font-mono">
                            {simFluidType === 'gas' ? (
                              simPressure > 350 
                                ? (language === 'pt' ? 'Gás Supercrítico' : 'Supercritical Gas') 
                                : (language === 'pt' ? 'Gás Monofásico' : 'Single-Phase Gas')
                            ) : simFluidType === 'condensate' ? (
                              simPressure > 280 
                                ? (language === 'pt' ? 'Condensado Retrógrado' : 'Retrograde Condensate') 
                                : (language === 'pt' ? 'Fluxo Bifásico Transicional' : 'Two-Phase Transitional Flow')
                            ) : (
                              simPressure > 320 
                                ? (language === 'pt' ? 'Óleo Sub-saturado' : 'Undersaturated Oil') 
                                : (language === 'pt' ? 'Saturado (Gás Livre)' : 'Saturated (Free Gas Cap)')
                            )}
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-5">
                      {/* Seismic Horizon Selectors */}
                      <div>
                        <label className="text-[10px] font-mono uppercase text-neutral-400 tracking-wider block mb-2">
                          {language === 'pt' ? 'Selecionar Horizonte Geológico' : 'Select Geological Horizon'}
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          {[1, 2, 3].map((h) => (
                            <button
                              key={h}
                              onClick={() => setSimHorizon(h)}
                              className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                                simHorizon === h
                                  ? 'bg-amber-500/10 border-amber-500 text-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.1)]'
                                  : 'bg-neutral-900 border-white/5 text-neutral-400 hover:text-neutral-200'
                              }`}
                            >
                              <Layers className="w-3.5 h-3.5 text-amber-500" />
                              <span>{language === 'pt' ? `Horizonte ${h}` : `Horizon ${h}`}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Interactive Waveform SVG Chart */}
                      <div className="bg-neutral-900 border border-white/5 rounded-xl p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider flex items-center gap-1">
                            <Activity className="w-3.5 h-3.5 text-amber-500" />
                            {language === 'pt' ? 'Trace Sísmico & Impedância Acústica' : 'Seismic Trace & Acoustic Impedance'}
                          </span>
                          <span className="text-[9px] font-mono bg-amber-500/10 text-amber-500 px-2 py-0.5 rounded border border-amber-500/20">
                            {simHorizon === 1 ? '99.4% CONFIDENCE' : simHorizon === 2 ? '98.1% CONFIDENCE' : '96.7% CONFIDENCE'}
                          </span>
                        </div>

                        {/* Interactive Waveform Canvas */}
                        <div className="relative h-28 bg-black/60 rounded-lg border border-white/5 flex items-center overflow-hidden">
                          {/* Grid Overlay */}
                          <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:14px_24px]" />
                          
                          {/* Waves SVG */}
                          <svg className="w-full h-full absolute inset-0 z-10 text-amber-500/80">
                            <path
                              d={`M 0 56 
                                  Q 25 ${56 - (simHorizon * 22)}, 50 56 
                                  T 100 56 
                                  Q 125 ${56 + (simHorizon * 30)}, 150 56 
                                  T 200 56 
                                  Q 225 ${56 - (simHorizon * 12)}, 250 56 
                                  T 300 56 
                                  Q 325 ${56 + (simHorizon * 18)}, 350 56 
                                  T 400 56
                                  Q 425 ${56 - (simHorizon * 25)}, 450 56
                                  T 500 56`}
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.5"
                              className="transition-all duration-500"
                            />
                            
                            {/* Layer bounding line */}
                            <path
                              d={`M 0 80 Q 150 ${80 + (simHorizon * 10)}, 300 70 T 500 90`}
                              fill="none"
                              stroke="rgba(245, 158, 11, 0.25)"
                              strokeWidth="1.5"
                              strokeDasharray="4,4"
                              className="transition-all duration-500"
                            />
                          </svg>

                          {/* Indicator point tracking */}
                          <div className="absolute right-3 bottom-2 text-[8px] font-mono text-neutral-500 z-20">
                            twt: {1420 + (simHorizon * 85)} ms • depth: {2350 + (simHorizon * 140)} m
                          </div>
                        </div>

                        {/* Geological Properties Table */}
                        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/5 text-center text-xs">
                          <div>
                            <span className="block text-[8px] font-mono text-neutral-500 uppercase">Velocity</span>
                            <span className="font-bold text-white font-mono">{2450 + (simHorizon * 150)} m/s</span>
                          </div>
                          <div>
                            <span className="block text-[8px] font-mono text-neutral-500 uppercase">Lithology</span>
                            <span className="font-bold text-white">
                              {simHorizon === 1 ? (language === 'pt' ? 'Arenito' : 'Sandstone') : simHorizon === 2 ? (language === 'pt' ? 'Folhelho' : 'Shale') : (language === 'pt' ? 'Carbonato' : 'Carbonate')}
                            </span>
                          </div>
                          <div>
                            <span className="block text-[8px] font-mono text-neutral-500 uppercase">Porosity</span>
                            <span className="font-bold text-white font-mono">{(24 - (simHorizon * 3.5)).toFixed(1)}%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer simulation info bar */}
                <div className="bg-neutral-900/60 px-4 py-2 border-t border-white/5 flex items-center justify-between text-[9px] font-mono text-neutral-500">
                  <span>COPIA LiveSolver core v4.1</span>
                  <span>TWT Grid Model: 10m Res</span>
                </div>
              </div>
            </div>

            {/* Right Column: Descriptions & Real-time Integration Explanations */}
            <div className="lg:col-span-6 text-left space-y-6">
              <span className="font-mono text-xs text-amber-500 uppercase tracking-widest font-semibold block">
                {language === 'pt' ? 'SIMULAÇÃO INTEGRADA' : 'INTEGRATED SIMULATION'}
              </span>
              <h2 className={`font-display text-3xl md:text-4xl lg:text-[40px] leading-tight font-extrabold tracking-tight transition-colors ${
                isLight ? 'text-neutral-900' : 'text-white'
              }`}>
                {language === 'pt' ? 'Cálculos de Alta Performance.' : 'High-Performance In-Browser Solvers.'}
              </h2>
              <p className={`leading-relaxed font-sans text-sm md:text-base ${
                isLight ? 'text-neutral-600' : 'text-neutral-400'
              }`}>
                {language === 'pt' 
                  ? 'A COPIA integra motores de cálculo de fluidos (PVT) e detecção sísmica diretamente no lado do cliente. Nossos algoritmos minimizam o tráfego de dados processando equações de estado e rastreamento de horizontes geológicos instantaneamente.' 
                  : 'COPIA integrates fluid characterization (PVT) solvers and seismic auto-tracking engines natively in-browser. Our custom mathematical models eliminate heavy cloud processing overhead, rendering reservoir states in true real-time.'}
              </p>

              {/* Orbits representation drawing */}
              <div className="pt-6 relative h-40 flex items-center justify-center overflow-hidden rounded-2xl bg-black/15 border border-white/5">
                <div className="absolute w-24 h-24 rounded-full border border-dashed border-amber-500/20 animate-orbit-cw flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-amber-500 absolute -top-1" />
                </div>
                <div className="absolute w-36 h-36 rounded-full border border-dashed border-orange-500/10 animate-orbit-ccw flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-orange-500 absolute -bottom-1" />
                </div>
                <div className="relative z-10 w-12 h-12 rounded-full bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-500/20">
                  <Orbit className="w-5 h-5 text-black animate-spin" style={{ animationDuration: '6s' }} />
                </div>
                <span className="absolute bottom-3 right-3 text-[9px] font-mono text-neutral-500">
                  {language === 'pt' ? 'INTERPOLAÇÃO DINÂMICA DE RESERVATÓRIO' : 'DYNAMIC RESERVOIR INTERPOLATION'}
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
