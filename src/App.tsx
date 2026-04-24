/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home as HomeIcon, 
  Store, 
  MessageSquare, 
  TrendingUp, 
  Gavel, 
  Bell, 
  ScanLine,
  ChevronRight,
  ArrowRight,
  Mic,
  Camera,
  Leaf,
  MapPin,
  FileText,
  Search,
  Filter,
  LogOut,
  Maximize2,
  CloudRain,
  Sun,
  Cloud,
  Droplets,
  Wind,
  Wheat,
  Zap,
  Settings,
  User,
  ShieldCheck,
  AlertCircle,
  Lightbulb,
  Sparkles
} from 'lucide-react';
import { CROP_PRICES, SCHEMES, FARMING_TIPS } from './constants';
import { askGemini, Message as GeminiMessage } from './gemini';

import { translations, Language } from './translations';

// --- Types ---
type Screen = 'welcome' | 'register' | 'home' | 'market' | 'ask-ai' | 'prices' | 'schemes' | 'scanner' | 'alerts' | 'profile';

interface FarmData {
  location: string;
  cropType: string;
  landSize: string;
  landUnit: 'acres' | 'hectares' | 'bigha';
}

// --- Components ---

const Sidebar = ({ current, onNavigate, lang, onLogout }: { current: Screen, onNavigate: (s: Screen) => void, lang: Language, onLogout: () => void }) => {
  const t = translations[lang];
  const items: { screen: Screen, icon: any, label: string }[] = [
    { screen: 'home', icon: HomeIcon, label: t.home },
    { screen: 'ask-ai', icon: MessageSquare, label: t.ask_ai },
    { screen: 'prices', icon: TrendingUp, label: t.prices },
    { screen: 'schemes', icon: Gavel, label: t.schemes },
    { screen: 'scanner', icon: ScanLine, label: t.detection },
    { screen: 'market', icon: Store, label: t.marketplace },
    { screen: 'profile', icon: FileText, label: t.profile },
  ];

  return (
    <aside className="hidden lg:flex w-72 bg-slate-900 text-slate-300 flex-col border-r border-slate-800 h-screen sticky top-0 shrink-0">
      <div className="p-8 border-b border-slate-800 mb-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
            <Leaf size={24} />
          </div>
          <span className="text-white font-black text-xl tracking-tight">AgriAssistant</span>
        </div>
      </div>
      <nav className="flex-1 py-6 overflow-y-auto no-scrollbar">
        <div className="px-8 mb-4 text-[10px] uppercase tracking-[.25em] text-slate-500 font-black">Main Menu</div>
        <div className="space-y-1">
          {items.map((item) => {
            const isActive = current === item.screen;
            return (
              <button
                key={item.screen}
                onClick={() => onNavigate(item.screen)}
                className={`w-full flex items-center gap-4 px-8 py-4 transition-all text-left group relative ${
                  isActive 
                    ? 'text-white' 
                    : 'text-slate-500 hover:text-slate-200'
                }`}
              >
                {isActive && (
                  <motion.div 
                    layoutId="sidebar-active"
                    className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500 rounded-r-full"
                  />
                )}
                <div className={`transition-transform group-hover:scale-110 ${isActive ? 'text-emerald-500' : ''}`}>
                  <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                </div>
                <span className={`font-bold text-sm tracking-tight ${isActive ? 'translate-x-1' : ''} transition-transform`}>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
      <div className="p-8 border-t border-slate-800 bg-slate-950/30">
        <div className="flex items-center gap-3 mb-6 p-3 bg-slate-800/50 rounded-2xl border border-slate-700/50">
          <div className="w-10 h-10 bg-emerald-600/20 border border-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-500 font-black uppercase text-xs">{lang}</div>
          <div className="flex-1">
            <div className="text-[9px] text-slate-500 font-black uppercase tracking-widest leading-none mb-1">{t.language}</div>
            <div className="text-white text-xs font-bold">{lang === 'hi' ? 'Hindi' : 'English'}</div>
          </div>
        </div>
        <button 
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 bg-red-500/10 text-red-500 py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all"
        >
          <LogOut size={14} />
          <span>{t.logout}</span>
        </button>
      </div>
    </aside>
  );
};

const BottomNav = ({ current, onNavigate, lang }: { current: Screen, onNavigate: (s: Screen) => void, lang: Language }) => {
  const t = translations[lang];
  const items: { screen: Screen, icon: any, label: string }[] = [
    { screen: 'home', icon: HomeIcon, label: t.home.split(' ')[0] },
    { screen: 'ask-ai', icon: MessageSquare, label: t.ask_ai.split(' ')[0] },
    { screen: 'prices', icon: TrendingUp, label: t.prices.split(' ')[0] },
    { screen: 'schemes', icon: Gavel, label: t.schemes.split(' ')[0] },
    { screen: 'market', icon: Store, label: t.marketplace.split(' ')[0] },
  ];

  return (
    <nav className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[92%] bg-white/80 backdrop-blur-2xl border border-white/60 px-2 py-3 z-50 flex justify-around items-center shadow-[0_20px_50px_-15px_rgba(0,0,0,0.2)] rounded-[2.5rem]">
      {items.map((item) => {
        const isActive = current === item.screen;
        return (
          <button
            key={item.screen}
            onClick={() => onNavigate(item.screen)}
            className={`flex flex-col items-center justify-center w-14 h-14 transition-all duration-500 rounded-full relative ${
              isActive ? 'text-emerald-600' : 'text-slate-400'
            }`}
          >
            <div className={`relative z-10 p-2 rounded-2xl transition-all duration-500 ${isActive ? 'bg-emerald-50 shadow-inner' : ''}`}>
               <item.icon size={22} strokeWidth={isActive ? 3 : 2} />
            </div>
            <span className={`text-[8px] font-black mt-0.5 uppercase tracking-tighter transition-all duration-500 ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}>{item.label}</span>
            {isActive && (
              <motion.div 
                layoutId="nav-active-pill" 
                className="absolute inset-0 bg-emerald-500/5 rounded-full -z-0"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
          </button>
        );
      })}
    </nav>
  );
};

const TopBar = ({ title, location, lang, onNotifyClick, onProfileClick }: { title: string, location: string, lang: Language, onNotifyClick?: () => void, onProfileClick?: () => void }) => {
  const t = translations[lang];
  return (
    <header className="h-16 md:h-28 bg-white/60 backdrop-blur-[40px] border-b border-slate-200/30 px-6 md:px-16 flex items-center justify-between sticky top-0 z-40 shrink-0 shadow-[0_1px_0_0_rgba(0,0,0,0.02)]">
      <div className="flex items-center gap-6 md:gap-10">
        <div className="lg:hidden w-13 h-13 bg-slate-900 rounded-[1.5rem] flex items-center justify-center text-white shadow-2xl shadow-slate-900/20 transition-all hover:scale-110 active:scale-90">
          <Leaf size={26} className="text-emerald-400" />
        </div>
        <div className="flex flex-col">
          <p className="text-[11px] text-emerald-600 font-black uppercase tracking-[0.3em] mb-1.5 opacity-70 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            {title}
          </p>
          <h1 className="text-base md:text-3xl font-black text-slate-950 leading-none tracking-[-0.03em]">
            {t.welcome.split(',')[0]}<span className="text-emerald-500">.</span>
          </h1>
        </div>
      </div>
      <div className="flex items-center gap-5 md:gap-10">
        <div className="hidden xl:flex flex-col items-end mr-6">
           <div className="flex items-center gap-3 mb-1 px-5 py-2 bg-white/40 border border-slate-200/50 rounded-full backdrop-blur-md shadow-sm">
              <div className="relative flex items-center justify-center">
                 <MapPin size={12} className="text-emerald-500" />
                 <span className="absolute inset-0 bg-emerald-400/20 blur-sm rounded-full"></span>
              </div>
              <p className="text-[11px] text-slate-600 font-black uppercase tracking-[0.1em] truncate max-w-[200px]">{location}</p>
           </div>
        </div>
        <button 
          onClick={onNotifyClick} 
          className="group w-12 h-12 md:w-16 md:h-16 bg-white text-slate-500 rounded-[1.5rem] flex items-center justify-center hover:bg-slate-50 transition-all relative border border-slate-200/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-xl hover:-translate-y-1 active:translate-y-0 active:scale-95 duration-300"
        >
          <Bell size={24} className="group-hover:rotate-[15deg] transition-transform duration-500" />
          <span className="absolute top-4 right-4 w-3.5 h-3.5 bg-red-500 rounded-full border-2 border-white shadow-lg ring-4 ring-red-500/10"></span>
        </button>
        <div className="h-12 w-px bg-slate-200/30 mx-2"></div>
        <button 
          onClick={onProfileClick}
          className="flex items-center gap-5 text-right group pl-3"
        >
          <div className="hidden md:block">
            <div className="text-sm font-black text-slate-950 tracking-tighter leading-none mb-1.5 flex items-center justify-end gap-2">
               Yashaswi <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            </div>
            <div className="text-[10px] text-emerald-600 font-black uppercase tracking-[0.2em] opacity-60">Architect Member</div>
          </div>
          <div className="w-12 h-12 md:w-18 md:h-18 p-1.5 bg-white rounded-[1.8rem] flex items-center justify-center border border-slate-200 shadow-[0_20px_50px_rgba(0,0,0,0.1)] overflow-hidden shrink-0 group-hover:scale-105 group-hover:-rotate-3 transition-all group-active:scale-95 duration-700 ring-8 ring-emerald-500/0 group-hover:ring-emerald-500/5">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Farmer" alt="Avatar" className="w-full h-full object-cover rounded-[1.4rem]" />
          </div>
        </button>
      </div>
    </header>
  );
};

// --- Screens ---

const WelcomeScreen = ({ onStart, onSetLanguage, lang }: { onStart: () => void, onSetLanguage: (l: Language) => void, lang: Language }) => {
  const t = translations[lang];
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-10 max-w-lg mx-auto relative">
      <div className="w-full text-center mb-10">
        <div className="inline-flex items-center justify-center p-6 bg-emerald-500 rounded-full mb-6 shadow-xl shadow-emerald-500/20">
          <HomeIcon size={48} className="text-white" />
        </div>
        <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-2">AgriAssistant</h1>
        <p className="text-slate-500 font-medium">{t.welcome_sub}</p>
      </div>

      <div className="w-full space-y-4 bg-white p-8 rounded-3xl border border-slate-200 shadow-xl overflow-hidden relative group">
        <h2 className="text-2xl font-bold text-slate-800 text-center mb-6">{t.select_language}</h2>
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => onSetLanguage('en')}
            className={`flex flex-col items-center justify-center p-6 transition-all rounded-2xl border-2 ${lang === 'en' ? 'bg-emerald-50 border-emerald-500' : 'bg-slate-50 border-transparent hover:bg-slate-100'}`}
          >
            <span className="text-xl font-bold text-slate-800">English</span>
          </button>
          <button
            onClick={() => onSetLanguage('hi')}
            className={`flex flex-col items-center justify-center p-6 transition-all rounded-2xl border-2 ${lang === 'hi' ? 'bg-emerald-50 border-emerald-500' : 'bg-slate-50 border-transparent hover:bg-slate-100'}`}
          >
            <span className="text-xl font-bold text-slate-800">हिन्दी</span>
          </button>
        </div>
        
        <div className="mt-8 pt-6 border-t border-slate-100">
           <button 
            onClick={onStart}
            className="w-full h-16 bg-emerald-600 text-white font-bold text-lg rounded-2xl flex items-center justify-center gap-3 shadow-xl active:scale-95 transition-transform"
          >
            {t.get_started} <ArrowRight />
          </button>
        </div>
      </div>

      <div className="w-full mt-12 text-center">
        <p className="text-slate-500 font-semibold">
          New user? <button onClick={() => onSetLanguage(lang === 'hi' ? 'hi' : 'en')} className="text-emerald-600 font-bold hover:underline">Register your farm</button>
        </p>
      </div>
    </div>
  );
};

const RegisterFarmScreen = ({ onComplete, lang }: { onComplete: (data: FarmData) => void, lang: Language }) => {
  const t = translations[lang];
  const [formData, setFormData] = useState<FarmData>({ 
    location: '', 
    cropType: '', 
    landSize: '',
    landUnit: 'acres'
  });

  const cropSuggestions: Record<string, string[]> = {
    'punjab': ['Wheat', 'Rice', 'Cotton', 'Sugarcane'],
    'haryana': ['Wheat', 'Mustard', 'Rice', 'Bajra'],
    'maharashtra': ['Cotton', 'Soybean', 'Sugarcane', 'Tomato', 'Grapes'],
    'madhya pradesh': ['Soybean', 'Wheat', 'Gram', 'Garlic'],
    'karnataka': ['Coffee', 'Rice', 'Sugarcane', 'Maize'],
    'default': ['Wheat', 'Rice', 'Tomato', 'Potato', 'Onion', 'Maize']
  };

  const currentSuggestions = useMemo(() => {
    const loc = formData.location.toLowerCase();
    for (const key in cropSuggestions) {
      if (loc.includes(key)) return cropSuggestions[key];
    }
    return cropSuggestions.default;
  }, [formData.location]);

  return (
    <div className="min-h-screen bg-slate-50 p-6 flex flex-col items-center justify-center max-w-lg mx-auto">
      <div className="w-full bg-white rounded-3xl p-8 shadow-2xl border border-slate-200">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 bg-emerald-100 text-emerald-600 rounded-2xl">
            <FileText size={28} />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-800 leading-none mb-1">{t.register_farm}</h2>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">{t.farm_info}</p>
          </div>
        </div>

        <div className="space-y-6 mb-10">
          <div>
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 block">{t.location}</label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="e.g. Punjab, Maharashtra..." 
                value={formData.location}
                onChange={e => setFormData({...formData, location: e.target.value})}
                className="w-full bg-slate-50 border-2 border-transparent focus:border-emerald-500 focus:bg-white rounded-2xl px-12 py-4 text-slate-800 font-bold transition-all outline-none"
              />
            </div>
          </div>
          <div>
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 block">{t.crop_type}</label>
            <div className="relative">
               <input 
                type="text" 
                placeholder="Select or type crop..." 
                value={formData.cropType}
                onChange={e => setFormData({...formData, cropType: e.target.value})}
                className="w-full bg-slate-50 border-2 border-transparent focus:border-emerald-500 focus:bg-white rounded-2xl px-6 py-4 text-slate-800 font-bold transition-all outline-none"
              />
              <div className="mt-3 flex flex-wrap gap-2">
                {currentSuggestions.map(crop => (
                  <button 
                    key={crop}
                    onClick={() => setFormData({...formData, cropType: crop})}
                    type="button"
                    className={`px-3 py-1.5 rounded-full text-[10px] font-bold transition-all border ${formData.cropType === crop ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-slate-50 text-slate-500 border-slate-200 hover:border-emerald-300'}`}
                  >
                    {crop}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div>
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 block">{t.land_size}</label>
            <div className="flex gap-2">
              <input 
                type="number" 
                placeholder="0" 
                value={formData.landSize}
                onChange={e => setFormData({...formData, landSize: e.target.value})}
                className="flex-1 bg-slate-50 border-2 border-transparent focus:border-emerald-500 focus:bg-white rounded-2xl px-6 py-4 text-slate-800 font-bold transition-all outline-none"
              />
              <select 
                value={formData.landUnit}
                onChange={e => setFormData({...formData, landUnit: e.target.value as any})}
                className="bg-slate-50 border-2 border-transparent focus:border-emerald-500 focus:bg-white rounded-2xl px-4 py-4 text-slate-800 font-bold transition-all outline-none"
              >
                <option value="acres">{lang === 'hi' ? 'एकड़' : 'Acres'}</option>
                <option value="hectares">{lang === 'hi' ? 'हेक्टेयर' : 'Hectares'}</option>
                <option value="bigha">{lang === 'hi' ? 'बीघा' : 'Bigha'}</option>
              </select>
            </div>
          </div>
        </div>

        <button 
          onClick={() => onComplete(formData)}
          className="w-full py-5 bg-emerald-600 text-white font-black rounded-2xl shadow-xl shadow-emerald-500/20 active:scale-95 transition-all"
        >
          {t.submit}
        </button>
      </div>
    </div>
  );
};

const DailyTips = ({ lang }: { lang: Language }) => {
  const t = translations[lang];
  const tipIndex = useMemo(() => {
    const today = new Date();
    const start = new Date(today.getFullYear(), 0, 0);
    const diff = today.getTime() - start.getTime();
    const oneDay = 1000 * 60 * 60 * 24;
    const day = Math.floor(diff / oneDay);
    return day % FARMING_TIPS.length;
  }, []);

  const tip = FARMING_TIPS[tipIndex];

  return (
    <div className="col-span-1 md:col-span-12 bg-white border border-slate-200/40 rounded-[3rem] p-8 md:p-12 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.04)] overflow-hidden relative group">
      <div className="flex flex-col md:flex-row items-start md:items-center gap-10 md:gap-16 relative z-10">
        <div className="relative shrink-0">
          <div className="p-8 md:p-10 bg-slate-950 text-emerald-400 rounded-[2.5rem] group-hover:scale-105 group-hover:-rotate-3 transition-all duration-1000 shadow-2xl shadow-emerald-900/10 border-t border-white/10 ring-8 ring-emerald-500/0 group-hover:ring-emerald-500/5">
            <Lightbulb size={48} className="md:size-60" />
          </div>
          <div className="absolute -right-3 -bottom-3 w-12 h-12 bg-amber-500 rounded-2xl flex items-center justify-center shadow-2xl transform rotate-12 group-hover:rotate-0 transition-all duration-700">
            <Sparkles size={20} className="text-white" />
          </div>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-5 mb-6">
            <span className="text-[11px] font-black text-amber-600 bg-amber-50 px-5 py-2 rounded-full uppercase tracking-[0.3em] border border-amber-100/50 shadow-sm">{t.daily_tips}</span>
            <div className="h-px flex-1 bg-gradient-to-r from-slate-100 via-slate-200 to-transparent"></div>
            <span className="text-[11px] font-black text-slate-400 uppercase tracking-[0.25em]">{tip.category}</span>
          </div>
          <h4 className="font-black text-slate-950 text-3xl md:text-5xl leading-[1.05] mb-6 tracking-[-0.04em]">
            {lang === 'hi' ? tip.titleHi : tip.titleEn}
          </h4>
          <p className="text-lg md:text-2xl text-slate-500 font-medium leading-relaxed max-w-3xl opacity-70 mb-4 tracking-[-0.02em]">
            {lang === 'hi' ? tip.descriptionHi : tip.descriptionEn}
          </p>
        </div>
        <div className="hidden xl:block">
           <button className="flex items-center gap-5 text-white font-black text-[11px] uppercase tracking-[0.25em] hover:bg-slate-800 transition-all bg-slate-950 px-10 py-7 rounded-[2rem] shadow-2xl shadow-slate-900/10 active:scale-95 group/btn border-t border-white/10">
              {lang === 'hi' ? 'अगला सुझाव' : 'Next Tip'} 
              <ArrowRight size={22} className="group-hover/btn:translate-x-3 transition-transform duration-700" />
           </button>
        </div>
      </div>
      
      {/* Premium Technical Decorative Elements */}
      <div className="absolute -right-32 -bottom-32 w-[30rem] h-[30rem] bg-emerald-50/20 rounded-full blur-[120px] pointer-events-none opacity-40 group-hover:scale-110 transition-transform duration-[2000ms]"></div>
      <div className="absolute left-0 top-0 w-3 h-full bg-slate-950"></div>
      
      {/* Technical Grid Pattern Overlay */}
      <div className="absolute right-24 top-1/2 -translate-y-1/2 text-slate-200 pointer-events-none -z-0 opacity-10 group-hover:opacity-20 transition-all duration-1000">
         <div className="grid grid-cols-8 gap-8">
            {[...Array(40)].map((_, i) => (
              <div key={i} className="w-2.5 h-2.5 bg-slate-950/10 rounded-full"></div>
            ))}
         </div>
      </div>
    </div>
  );
};

const HomeScreen = ({ onNavigate, lang, location }: { onNavigate: (s: Screen) => void, lang: Language, location: string }) => {
  const t = translations[lang];
  return (
    <div className="p-4 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 max-w-7xl mx-auto overflow-y-auto no-scrollbar h-full pb-32">
      {/* Daily Farming Tips Overlay */}
      <DailyTips lang={lang} />

      {/* Quick Action: Ask AI */}
      <div 
        onClick={() => onNavigate('ask-ai')}
        className="col-span-1 md:col-span-8 bg-slate-950 rounded-[3.5rem] p-10 md:p-16 text-white shadow-[0_50px_100px_-20px_rgba(0,0,0,0.4)] relative overflow-hidden cursor-pointer group hover:shadow-emerald-900/50 transition-all duration-1000 active:scale-[0.98] border border-white/5"
      >
        <div className="relative z-10 flex flex-col h-full justify-between">
          <div className="mb-12">
            <div className="inline-flex items-center gap-4 bg-white/5 backdrop-blur-[30px] px-6 py-3 rounded-full mb-12 border border-white/10 shadow-2xl">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 shadow-[0_0_15px_rgba(52,211,153,1)]"></span>
              </span>
              <span className="text-[12px] font-black uppercase tracking-[0.4em] text-emerald-400">Neural Engine v5.0</span>
            </div>
            <h2 className="text-5xl md:text-8xl font-black mb-8 tracking-[-0.06em] leading-[0.9] group-hover:translate-x-6 transition-transform duration-1000 ease-out bg-gradient-to-br from-white via-white to-slate-600 bg-clip-text text-transparent italic">
              {t.ask_ai}
            </h2>
            <p className="text-slate-400 text-lg md:text-2xl mb-16 max-w-2xl font-medium leading-[1.3] opacity-70 group-hover:text-white transition-all duration-1000 tracking-[-0.03em]">
              {t.ask_input_placeholder}
            </p>
          </div>
          <div className="flex gap-6 flex-col sm:flex-row items-stretch">
            <div className="flex-1 bg-white/[0.02] border border-white/10 rounded-[2rem] px-10 py-8 text-slate-400 text-lg md:text-xl flex items-center justify-between group-hover:border-white/30 transition-all backdrop-blur-[40px] shadow-inner">
              <span className="truncate opacity-20 font-bold tracking-tight italic">Initiate secure neural query...</span>
              <Mic size={30} className="text-emerald-500 shrink-0 group-hover:scale-125 transition-all duration-700 cursor-pointer" />
            </div>
            <button className="bg-emerald-600 hover:bg-emerald-500 px-16 py-8 sm:py-0 rounded-[2rem] font-black transition-all shadow-[0_30px_70px_-15px_rgba(16,185,129,0.5)] flex items-center justify-center gap-5 text-base uppercase tracking-[0.3em] active:scale-90 duration-700 border-t border-white/30">
              <span className="hidden sm:inline">{t.ask_button}</span> <ArrowRight size={32} />
            </button>
          </div>
        </div>
        
        {/* Extreme AI Architectural Design */}
        <div className="absolute right-0 top-0 w-full h-full bg-[radial-gradient(circle_at_100%_0%,rgba(16,185,129,0.15)_0%,transparent_50%)] pointer-events-none"></div>
        <div className="absolute -right-40 -top-40 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[150px] pointer-events-none group-hover:scale-125 transition-transform duration-[2000ms]"></div>
        
        {/* Kinetic Lines Background */}
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none group-hover:opacity-[0.1] transition-opacity duration-1000">
          <div className="absolute top-[20%] left-0 w-full h-[1px] bg-white transform -skew-y-12"></div>
          <div className="absolute top-[40%] left-0 w-full h-[1px] bg-white transform -skew-y-12"></div>
          <div className="absolute top-[60%] left-0 w-full h-[1px] bg-white transform -skew-y-12"></div>
        </div>
        
        {/* Structural Hex Pattern */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/hexellence.png')] opacity-[0.05] pointer-events-none mix-blend-overlay"></div>
      </div>

      {/* Market Pulse Summary */}
      <div className="col-span-1 md:col-span-4 bg-slate-950 border border-white/5 rounded-[3.5rem] p-10 shadow-3xl relative group overflow-hidden">
        <div className="flex justify-between items-center mb-10 relative z-10">
          <div className="flex items-center gap-3">
             <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(52,211,153,1)]"></div>
             <h3 className="font-black text-white tracking-[0.3em] uppercase text-[10px] opacity-70">{t.prices}</h3>
          </div>
          <button onClick={() => onNavigate('prices')} className="w-10 h-10 flex items-center justify-center bg-white/5 text-emerald-400 rounded-xl hover:bg-white/10 transition-all border border-white/10 backdrop-blur-xl group-hover:rotate-12">
            <ArrowRight size={20} />
          </button>
        </div>
        <div className="space-y-8 relative z-10">
          {[
            { name: lang === 'hi' ? 'गेहूं' : 'Wheat', price: '2,450', change: '+1.2%', up: true, char: 'W', color: 'text-emerald-400 bg-emerald-400/5' },
            { name: lang === 'hi' ? 'चावल' : 'Rice', price: '3,100', change: '-0.4%', up: false, char: 'R', color: 'text-red-400 bg-red-400/5' },
            { name: lang === 'hi' ? 'सोयाबीन' : 'Soybean', price: '4,820', change: '0.0%', up: null, char: 'S', color: 'text-slate-400 bg-slate-400/5' }
          ].map((item, idx) => (
            <div key={idx} className="flex items-center justify-between group/item p-3 -mx-3 rounded-[1.5rem] hover:bg-white/[0.04] transition-all duration-700 border border-transparent hover:border-white/5 active:scale-95">
              <div className="flex items-center gap-5">
                <div className={`w-12 h-12 rounded-[1.25rem] flex items-center justify-center font-black shadow-2xl border border-white/5 group-hover/item:rotate-[15deg] group-hover/item:scale-110 transition-all duration-700 ${item.color} text-lg animate-in fade-in zoom-in duration-1000`} style={{ animationDelay: `${idx * 200}ms` }}>{item.char}</div>
                <div className="flex flex-col">
                  <span className="text-sm font-black text-white tracking-tight leading-none mb-1 group-hover/item:text-emerald-400 transition-colors">{item.name}</span>
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] leading-none">{lang === 'hi' ? 'प्रति क्विंटल' : 'QUINTAL'}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xl font-black text-white leading-none mb-1.5 tracking-tighter tabular-nums group-hover/item:scale-110 transition-transform origin-right">₹{item.price}</div>
                <div className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-[0.1em] ${item.up === true ? 'text-emerald-400 bg-emerald-400/10' : item.up === false ? 'text-red-400 bg-red-400/10' : 'text-slate-500 bg-slate-500/10'}`}>
                  {item.change} {item.up === true ? '↑' : item.up === false ? '↓' : '—'}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Technical Design Accents */}
        <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-emerald-500/[0.03] to-transparent pointer-events-none"></div>
        <div className="absolute left-10 top-1/2 -translate-y-1/2 flex flex-col gap-10 opacity-10">
           {[...Array(8)].map((_, i) => (
             <div key={i} className="h-[1px] w-4 bg-white"></div>
           ))}
        </div>
      </div>

      {/* Govt Schemes Summary */}
      <div className="col-span-1 md:col-span-5 bg-white border border-slate-200/50 rounded-[3rem] p-10 shadow-2xl relative group overflow-hidden">
        <div className="flex justify-between items-center mb-10">
          <h3 className="font-black text-slate-950 text-xl tracking-tight leading-none">{t.schemes}</h3>
          <div className="flex items-center gap-2">
             <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
             <span className="text-emerald-600 text-[10px] font-black uppercase tracking-[0.2em]">{t.new}</span>
          </div>
        </div>
        
        <div className="bg-slate-950 rounded-[2.5rem] p-8 mb-8 text-white shadow-2xl relative overflow-hidden group/card border border-white/5">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
               <div className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center font-black text-blue-400 text-xs shadow-inner border border-blue-500/20">PM</div>
               <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Direct Benefit Transfer</span>
            </div>
            <h4 className="text-xl font-black mb-2 tracking-tight leading-none italic uppercase italic">Kisan Samman Nidhi</h4>
            <p className="text-xs text-slate-400 font-medium mb-8 leading-relaxed tracking-tight group-hover/card:text-blue-200 transition-colors">75% Application Verification Completed</p>
            <button className="w-full flex items-center justify-center gap-3 py-5 bg-white text-slate-950 rounded-[1.5rem] font-black text-[11px] uppercase tracking-[0.2em] shadow-2xl hover:bg-slate-50 transition-all active:scale-95 border-b-4 border-slate-200">
               {lang === 'hi' ? 'विवरण' : 'EXPLORE STATUS'} <ArrowRight size={18} />
            </button>
          </div>
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
        </div>

        <button 
          onClick={() => onNavigate('schemes')}
          className="w-full bg-slate-50 border border-slate-100 rounded-[2rem] p-8 hover:bg-emerald-50 hover:border-emerald-200 transition-all cursor-pointer group/btn"
        >
          <div className="flex items-center gap-6">
             <div className="w-14 h-14 bg-white border border-slate-200 text-slate-400 rounded-2xl flex items-center justify-center group-hover/btn:scale-110 group-hover/btn:text-emerald-500 group-hover/btn:border-emerald-200 transition-all shadow-sm">
                <FileText size={24} />
             </div>
             <div className="text-left">
                <p className="text-sm font-black text-slate-950 mb-1">{lang === 'hi' ? 'अन्य सरकारी योजनाएं' : 'GOVT CATALOG'}</p>
                <div className="flex items-center gap-2">
                   <div className="flex -space-x-2">
                      {[...Array(3)].map((_, i) => (
                        <div key={i} className="w-5 h-5 rounded-full bg-emerald-100 border-2 border-slate-50"></div>
                      ))}
                   </div>
                   <p className="text-[9px] text-emerald-600 font-black uppercase tracking-widest">15+ Programs</p>
                </div>
             </div>
          </div>
        </button>
      </div>

      {/* Quick Tools */}
      <div className="col-span-1 md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
        <div className="bg-white border border-slate-200/60 rounded-[2.5rem] p-8 shadow-xl shadow-slate-200/40 flex flex-col items-start group cursor-pointer hover:border-emerald-400 transition-all relative overflow-hidden" onClick={() => onNavigate('scanner')}>
          <div className="w-16 h-16 bg-red-50 text-red-500 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-inner">
            <ScanLine size={32} />
          </div>
          <h4 className="font-black text-slate-900 text-xl md:text-2xl mb-2 tracking-tighter">{t.detection}</h4>
          <p className="text-sm text-slate-500 mb-8 font-medium leading-relaxed opacity-80">{t.scan_desc}</p>
          <div className="mt-auto w-full">
            <button className="flex items-center gap-2 text-emerald-600 font-black text-xs uppercase tracking-widest group-hover:gap-4 transition-all">
              {t.open_scanner} <ArrowRight size={18} />
            </button>
          </div>
          <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-red-50/50 rounded-tl-full -z-0 group-hover:scale-110 transition-transform"></div>
        </div>
        <div className="bg-emerald-600 rounded-[2.5rem] p-8 shadow-xl shadow-emerald-500/20 flex flex-col items-start group cursor-pointer hover:bg-emerald-500 transition-all relative overflow-hidden" onClick={() => onNavigate('market')}>
          <div className="w-16 h-16 bg-white/20 text-white rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 backdrop-blur-md">
            <Store size={32} />
          </div>
          <h4 className="font-black text-white text-xl md:text-2xl mb-2 tracking-tighter">{t.marketplace}</h4>
          <p className="text-emerald-100/80 text-sm mb-8 font-medium leading-relaxed">{t.market_desc}</p>
          <div className="mt-auto w-full">
            <button className="flex items-center gap-2 text-white font-black text-xs uppercase tracking-widest group-hover:gap-4 transition-all">
              {t.browse_shop} <ArrowRight size={18} />
            </button>
          </div>
          <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-1000"></div>
        </div>
      </div>

      {/* Alert Banner Bottom */}
      <div className="col-span-1 md:col-span-12 mt-6 bg-white border border-amber-100 rounded-[2rem] p-6 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl shadow-amber-500/5 relative overflow-hidden">
        <div className="flex items-center gap-5 relative z-10">
          <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center shadow-inner">
             <AlertCircle size={28} />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
               <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></span>
               <p className="text-[10px] text-amber-600 font-black uppercase tracking-[0.2em]">{t.weather_alert}</p>
            </div>
            <p className="text-sm font-bold text-slate-800 leading-tight">
              {t.weather_desc}
            </p>
          </div>
        </div>
        <button className="px-6 py-3 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-lg active:scale-95 relative z-10">
          View Emergency Plan
        </button>
        <div className="absolute right-0 top-0 w-32 h-full bg-amber-50/30 -z-0 skew-x-12 translate-x-10"></div>
      </div>
    </div>
  );
};

const MarketPricesScreen = ({ lang, location }: { lang: Language, location: string }) => {
  const t = translations[lang];
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCrop, setFilterCrop] = useState('');
  const [filterRegion, setFilterRegion] = useState('');
  const [filterDate, setFilterDate] = useState('');

  const filteredPrices = CROP_PRICES.filter(crop => {
    const matchesSearch = crop.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          (lang === 'hi' && (crop.id === '1' ? 'गेहूं' : crop.id === '2' ? 'चावल' : 'टमाटर').includes(searchTerm));
    const matchesCrop = filterCrop === '' || crop.name === filterCrop;
    const matchesRegion = filterRegion === '' || crop.region === filterRegion;
    const matchesDate = filterDate === '' || crop.date === filterDate;
    
    return matchesSearch && matchesCrop && matchesRegion && matchesDate;
  });

  const uniqueCrops = Array.from(new Set(CROP_PRICES.map(c => c.name)));
  const uniqueRegions = Array.from(new Set(CROP_PRICES.map(c => c.region)));
  const uniqueDates = Array.from(new Set(CROP_PRICES.map(c => c.date)));

  return (
    <div className="pb-40 px-6 pt-6 max-w-2xl mx-auto space-y-6 overflow-y-auto no-scrollbar h-full">
      <header>
        <h2 className="text-3xl font-black text-slate-800 mb-4">{t.prices}</h2>
      </header>

      {/* Search and Filters */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text"
            placeholder={lang === 'hi' ? "फसल या मंडी खोजें..." : "Search crop or mandi..."}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-slate-800 font-bold focus:border-emerald-500 outline-none transition-all shadow-sm"
          />
        </div>

        <div className="grid grid-cols-3 gap-3">
          <select 
            value={filterCrop}
            onChange={(e) => setFilterCrop(e.target.value)}
            className="bg-white border border-slate-200 rounded-xl px-2 py-2 text-xs font-bold text-slate-700 outline-none focus:border-emerald-500 shadow-sm"
          >
            <option value="">{lang === 'hi' ? 'फसल' : 'Crop'}</option>
            {uniqueCrops.map(name => (
              <option key={name} value={name}>{name}</option>
            ))}
          </select>

          <select 
            value={filterRegion}
            onChange={(e) => setFilterRegion(e.target.value)}
            className="bg-white border border-slate-200 rounded-xl px-2 py-2 text-xs font-bold text-slate-700 outline-none focus:border-emerald-500 shadow-sm"
          >
            <option value="">{lang === 'hi' ? 'क्षेत्र' : 'Region'}</option>
            {uniqueRegions.map(region => (
              <option key={region} value={region}>{region}</option>
            ))}
          </select>

          <select 
            value={filterDate}
            onChange={(e) => setFilterDate(e.target.value)}
            className="bg-white border border-slate-200 rounded-xl px-2 py-2 text-xs font-bold text-slate-700 outline-none focus:border-emerald-500 shadow-sm"
          >
            <option value="">{lang === 'hi' ? 'तारीख' : 'Date'}</option>
            {uniqueDates.map(date => (
              <option key={date} value={date}>{date}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="bg-white border border-slate-200 p-4 md:p-6 rounded-2xl flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <MapPin className="text-emerald-600 size-5 md:size-6" />
          <div>
            <p className="text-[9px] md:text-[10px] font-bold text-slate-500 uppercase tracking-wider">{t.nearby_mandi}</p>
            <p className="text-sm md:text-base font-black text-slate-800">{location}</p>
          </div>
        </div>
        <button className="text-emerald-600 text-[10px] md:text-sm font-bold bg-emerald-50 px-3 py-1.5 md:px-4 md:py-2 rounded-xl border border-emerald-100">Change</button>
      </div>

      <div className="space-y-4">
        {filteredPrices.length > 0 ? (
          filteredPrices.map(crop => (
            <div key={crop.id} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 transition-all hover:border-emerald-500 group">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 transition-transform group-hover:scale-105">
                    <img src={crop.imageUrl} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-slate-800">{lang === 'hi' ? (crop.id === '1' ? 'गेहूं' : crop.id === '2' ? 'चावल' : 'टमाटर') : crop.name}</h4>
                    <p className="text-xs font-semibold text-slate-500">{crop.grade} • {crop.mandi}</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{crop.date}</p>
                  </div>
                </div>
                  <div className="text-right">
                    <p className="text-xl font-black text-slate-800">₹{crop.price.toLocaleString()}</p>
                    <div className={`flex items-center gap-1 justify-end ${crop.change > 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                      <span className="text-xs font-black">{crop.change > 0 ? '+' : ''}{crop.change}%</span>
                    </div>
                    {/* Price Prediction - AI Edge */}
                    <div className="mt-2 text-[9px] font-black uppercase tracking-tighter flex items-center justify-end gap-1">
                       <TrendingUp size={10} className={crop.change > 0 ? 'text-emerald-500' : 'text-red-500'} />
                       <span className={crop.change > 0 ? 'text-emerald-600' : 'text-red-500'}>
                        {crop.change > 0 ? t.price_rise : t.price_fall}
                       </span>
                    </div>
                  </div>
              </div>
              <button className="w-full py-4 bg-slate-50 rounded-xl text-slate-800 font-bold text-xs uppercase tracking-widest transition-colors hover:bg-emerald-50 group-hover:text-emerald-600">View History</button>
            </div>
          ))
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
            <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">
              {lang === 'hi' ? 'कोई परिणाम नहीं मिला' : 'No results found'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

const AskAIScreen = ({ lang }: { lang: Language }) => {
  const t = translations[lang];
  const [messages, setMessages] = useState<GeminiMessage[]>([
    { role: 'model', content: lang === 'hi' ? "नमस्ते! मैं आपका डिजिटल सहायक हूँ। आज मैं आपकी कैसे मदद कर सकता हूँ? हम फसल स्वास्थ्य, मौसम पूर्वानुमान या बाजार भाव के बारे में बात कर सकते हैं।" : "Namaste! I am your Digital Steward. How can I assist your farm today? We can talk about crop health, weather forecasts, or market prices." }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async (voiceText?: string) => {
    const query = voiceText || input;
    if (!query.trim() || loading) return;
    
    const userMsg: GeminiMessage = { role: 'user', content: query };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const response = await askGemini(query, messages, lang);
    setMessages(prev => [...prev, { role: 'model', content: response }]);
    setLoading(false);
    
    // Voice Output simulation
    if (window.speechSynthesis) {
      const utterance = new SpeechSynthesisUtterance(response);
      utterance.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
      window.speechSynthesis.speak(utterance);
    }
  };

  const startVoiceInput = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice recognition not supported in this browser.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      handleSend(transcript);
    };
    recognition.start();
  };

  return (
    <div className="flex flex-col h-[calc(100vh-160px)] px-6 pt-4 max-w-2xl mx-auto w-full">
      <div className="flex-grow space-y-6 overflow-y-auto pb-6 no-scrollbar pt-2">
        {messages.map((msg, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            key={i} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`p-5 rounded-3xl max-w-[85%] shadow-sm ${
              msg.role === 'user' 
                ? 'bg-emerald-600 text-white rounded-tr-none shadow-emerald-500/10' 
                : 'bg-white border border-slate-200/60 rounded-tl-none text-slate-800 shadow-slate-200/50'
            }`}>
              <p className="text-sm font-semibold leading-relaxed tracking-tight">{msg.content}</p>
              <div className={`mt-2 text-[10px] font-black uppercase tracking-widest opacity-40 ${msg.role === 'user' ? 'text-white text-right' : 'text-slate-400'}`}>
                {msg.role === 'user' ? 'You' : 'AgriAI'}
              </div>
            </div>
          </motion.div>
        ))}
        {loading && (
          <div className="flex justify-start">
             <div className="p-5 bg-white border border-slate-100 rounded-3xl rounded-tl-none shadow-sm h-14 flex items-center">
                <div className="flex gap-1.5">
                  <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ repeat: Infinity, duration: 1 }} className="w-2 h-2 bg-emerald-500 rounded-full" />
                  <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-2 h-2 bg-emerald-500 rounded-full" />
                  <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-2 h-2 bg-emerald-500 rounded-full" />
                </div>
             </div>
          </div>
        )}
      </div>

      <div className="sticky bottom-0 bg-slate-50 pt-4 pb-12 w-full">
        <div className="bg-white rounded-3xl p-2 flex items-center gap-2 border border-slate-200 shadow-xl">
          <button 
            onClick={startVoiceInput}
            className="w-12 h-12 flex items-center justify-center text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-2xl transition-colors"
          >
            <Mic size={22} />
          </button>
          <input 
            type="text" 
            value={input} 
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder={t.ask_input_placeholder}
            className="flex-1 bg-transparent px-2 outline-none text-sm font-bold text-slate-800"
          />
          <button 
            onClick={() => handleSend()}
            disabled={loading}
            className="w-12 h-12 bg-emerald-600 text-white rounded-2xl flex items-center justify-center hover:bg-emerald-500 transition-all shadow-lg active:scale-95 shadow-emerald-500/20 disabled:opacity-50"
          >
            {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : <ArrowRight size={22} />}
          </button>
        </div>
      </div>
    </div>
  );
};

const MarketplaceScreen = ({ lang }: { lang: Language }) => {
  const t = translations[lang];
  return (
    <div className="pb-40 px-6 pt-6 max-w-2xl mx-auto space-y-10 overflow-y-auto h-full no-scrollbar">
      <header className="flex justify-between items-end">
        <div>
           <p className="text-[11px] text-emerald-600 font-black uppercase tracking-[0.4em] mb-1 opacity-70 italic">Verified Inventory</p>
           <h2 className="text-4xl font-black text-slate-950 tracking-[-0.04em]">{t.marketplace}</h2>
        </div>
        <button className="w-14 h-14 flex items-center justify-center bg-slate-950 text-white rounded-[1.5rem] shadow-2xl border-t border-white/10 hover:bg-slate-800 transition-all active:scale-90"><Search size={24} /></button>
      </header>

      <div className="flex gap-4 font-black">
         <button className="flex-1 py-6 bg-slate-950 text-white rounded-[2rem] transition-all active:scale-95 shadow-2xl border-t border-white/10 uppercase tracking-[0.3em] text-[11px] italic">
           {lang === 'hi' ? 'खरीदें' : 'Procure'}
         </button>
         <button className="flex-1 py-6 bg-white text-slate-950 rounded-[2rem] border border-slate-200 transition-all uppercase tracking-[0.3em] text-[11px] shadow-sm active:scale-95 hover:bg-slate-50">
           {lang === 'hi' ? 'बेचें' : 'Liquidate'}
         </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
         {[
           { name: lang === 'hi' ? 'जैविक आलू' : 'Organic Potatoes', price: '₹1,200', user: 'Ram Singh', region: 'MP', color: 'bg-amber-50', icon: Wheat },
           { name: lang === 'hi' ? 'नया ट्रैक्टर' : 'New Tractor', price: '₹5,40,000', user: 'Kisan Corp', region: 'Punjab', color: 'bg-blue-50', icon: Zap },
           { name: lang === 'hi' ? 'देसी खाद' : 'Desi Manure', price: '₹800', user: 'Babu Lal', region: 'UP', color: 'bg-orange-50', icon: Droplets },
           { name: lang === 'hi' ? 'बीज पैक' : 'Seeds Pack', price: '₹450', user: 'Agri Store', region: 'Delhi', color: 'bg-emerald-50', icon: Leaf }
         ].map((p, i) => (
           <div key={i} className="bg-white rounded-[3rem] overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.06)] border border-slate-100 flex flex-col group active:scale-[0.98] transition-all hover:border-emerald-500/20 hover:shadow-2xl">
              <div className={`h-48 md:h-56 ${p.color} flex items-center justify-center relative overflow-hidden`}>
                <p.icon size={64} className="md:size-80 text-slate-950/[0.03] group-hover:scale-110 group-hover:rotate-12 transition-all duration-1000" />
                <div className="absolute top-6 left-6 px-4 py-2 bg-white/80 backdrop-blur-md rounded-full text-[10px] font-black uppercase text-emerald-600 border border-white shadow-xl shadow-emerald-900/10 tracking-widest">Verified Assets</div>
                <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-white/20 rounded-full blur-[80px]"></div>
              </div>
              <div className="p-8">
                 <p className="font-black text-slate-950 text-xl truncate mb-2 tracking-tight italic uppercase">{p.name}</p>
                 <p className="text-emerald-600 font-black text-3xl tracking-tighter tabular-nums mb-8">
                   {p.price.split(' ')[0]}<span className="text-xs uppercase opacity-40 ml-2 tracking-widest">ASKING PRICE</span>
                 </p>
                 <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
                    <div className="flex flex-col">
                       <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest leading-none mb-2">{p.region} REGION</span>
                       <span className="text-sm font-black text-slate-600 leading-none flex items-center gap-2">
                         <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                         {p.user}
                       </span>
                    </div>
                    <button 
                      onClick={() => alert('Contacting ' + p.user + '...')}
                      className="w-14 h-14 flex items-center justify-center bg-slate-950 text-emerald-400 rounded-2xl shadow-xl hover:bg-emerald-500 hover:text-white transition-all active:scale-90 border-t border-white/10"
                    >
                       <MessageSquare size={22} />
                    </button>
                 </div>
              </div>
           </div>
         ))}
      </div>
    </div>
  );
};

const SchemesScreen = ({ lang }: { lang: Language }) => {
  const t = translations[lang];
  return (
    <div className="pb-40 px-4 md:px-6 pt-6 max-w-2xl mx-auto space-y-6 md:space-y-8 overflow-y-auto h-full no-scrollbar">
       <header>
        <h2 className="text-2xl md:text-3xl font-black text-slate-800 mb-2 md:mb-4">{t.schemes}</h2>
      </header>
      <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar">
         {['All', 'Irrigation', 'Financial Aid', 'Insurance'].map((tag, i) => (
            <button key={tag} className={`px-4 md:px-6 py-2 rounded-full whitespace-nowrap font-bold text-xs md:text-sm ${i === 0 ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/20' : 'bg-white border border-slate-200 text-slate-600'}`}>
              {lang === 'hi' ? (tag === 'All' ? 'सभी' : tag === 'Irrigation' ? 'सिंचाई' : tag === 'Financial Aid' ? 'वित्तीय सहायता' : 'बीमा') : tag}
            </button>
         ))}
      </div>
      <div className="space-y-4 md:space-y-6">
         {SCHEMES.map(scheme => (
            <div key={scheme.id} className="bg-white rounded-2xl md:rounded-3xl overflow-hidden shadow-sm border border-slate-100 flex flex-col group">
               <div className="h-36 md:h-44 bg-slate-50 overflow-hidden relative">
                <img src={scheme.imageUrl} className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-700" />
                <div className="absolute top-3 right-3 md:top-4 md:right-4 shadow-lg">
                  <span className="bg-white text-emerald-600 text-[8px] md:text-[10px] font-black px-2 py-1 md:px-3 md:py-1.5 rounded-full uppercase tracking-widest">{t.new}</span>
                </div>
              </div>
              <div className="p-5 md:p-6">
                 <h4 className="text-base md:text-xl font-black text-slate-800 mb-4 md:mb-6 leading-tight">
                    {lang === 'hi' ? (scheme.id === '1' ? 'प्रधानमंत्री कृषि सिंचाई योजना' : 'पीएम-किसान सम्मान निधि') : scheme.name}
                 </h4>
                 <div className="space-y-4 md:space-y-6 mb-6 md:mb-8">
                    <div>
                      <label className="text-[9px] md:text-[10px] font-black text-emerald-600 tracking-widest uppercase block mb-1 md:mb-2">{lang === 'hi' ? 'लाभ' : 'Benefits'}</label>
                      <p className="text-xs md:text-sm text-slate-600 font-medium leading-relaxed">
                        {lang === 'hi' ? (scheme.id === '1' ? 'ड्रिप और स्प्रिंकलर सिस्टम जैसे सूक्ष्म सिंचाई प्रणालियों पर 75% तक की सब्सिडी।' : '₹6,000 प्रति वर्ष की प्रत्यक्ष आय सहायता।') : scheme.benefits}
                      </p>
                    </div>
                    <div>
                      <label className="text-[9px] md:text-[10px] font-black text-emerald-600 tracking-widest uppercase block mb-1 md:mb-2">{lang === 'hi' ? 'पात्रता' : 'Eligibility'}</label>
                      <p className="text-xs md:text-sm text-slate-600 font-medium leading-relaxed">
                        {lang === 'hi' ? (scheme.id === '1' ? 'वैध भूमि स्वामित्व दस्तावेजों वाले छोटे और सीमांत किसान।' : 'देश भर के सभी जोत वाले किसान परिवार।') : scheme.eligibility}
                      </p>
                    </div>
                 </div>
                 <button className="w-full py-4 bg-emerald-600 text-white rounded-xl md:rounded-2xl font-black shadow-xl shadow-emerald-500/20 active:scale-[0.98] transition-transform text-xs md:text-base uppercase tracking-widest">
                   {lang === 'hi' ? 'अभी आवेदन करें' : 'Apply Now'}
                 </button>
              </div>
            </div>
         ))}
      </div>
    </div>
  );
};

const WeatherForecast = ({ lang }: { lang: Language }) => {
  const t = translations[lang];
  const forecast = [
    { day: t.today, icon: Sun, temp: '34°', low: '22°', status: 'Sunny', hum: '35%', color: 'text-amber-400' },
    { day: t.tomorrow, icon: Cloud, temp: '31°', low: '21°', status: 'Partly Cloudy', hum: '42%', color: 'text-slate-400' },
    { day: t.day_after, icon: CloudRain, temp: '28°', low: '20°', status: 'Light Rain', hum: '78%', color: 'text-blue-400' },
  ];

  return (
    <div className="bg-slate-950 border border-white/5 rounded-[3rem] p-10 shadow-3xl overflow-hidden relative group">
      <div className="flex justify-between items-start mb-12 relative z-10">
        <div>
          <p className="text-[11px] text-emerald-400 font-black uppercase tracking-[0.4em] mb-2 opacity-60">Atmos Dynamics</p>
          <h3 className="text-3xl font-black text-white tracking-tight leading-none italic">{t.weather_forecast}</h3>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex flex-col items-end">
            <span className="text-4xl font-black text-white leading-none tracking-tighter">34°<span className="text-emerald-500">C</span></span>
            <span className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em] mt-2">Surface Temp</span>
          </div>
          <div className="w-16 h-16 bg-white/5 text-amber-400 rounded-2xl flex items-center justify-center border border-white/10 backdrop-blur-xl shadow-2xl">
            <Sun size={32} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 relative z-10">
        {forecast.map((f, i) => (
          <div key={i} className="bg-white/5 border border-white/5 rounded-[2.5rem] p-8 flex flex-col items-center text-center transition-all hover:bg-white/[0.08] hover:border-white/10 group/day backdrop-blur-md">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-6 group-hover/day:text-emerald-400 transition-colors">{f.day}</span>
            <div className={`mb-6 ${f.color} group-hover/day:scale-125 transition-transform duration-700`}>
              <f.icon size={36} />
            </div>
            <div className="text-2xl font-black text-white mb-2 leading-none tabular-nums tracking-tighter">{f.temp}</div>
            <div className="text-[11px] font-bold text-slate-500 mb-6 font-mono">{f.low} MIN</div>
            <div className="mt-auto opacity-40 group-hover:opacity-100 transition-all duration-700">
               <div className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-slate-400">
                 <Droplets size={12} className="text-blue-400" /> {f.hum} HUM
               </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 pt-10 border-t border-white/5 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3">
             <Wind size={18} className="text-emerald-500" />
             <span className="text-[11px] font-black text-slate-400 uppercase tracking-[0.15em]">12 km/h <span className="opacity-40 ml-1">W-SW</span></span>
          </div>
          <div className="flex items-center gap-3">
             <Droplets size={18} className="text-blue-400" />
             <span className="text-[11px] font-black text-slate-400 uppercase tracking-[0.15em]">35% <span className="opacity-40 ml-1">PRECIPITATION</span></span>
          </div>
        </div>
        <button className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.3em] hover:text-white transition-colors">Satellite Map</button>
      </div>

      {/* Modern Background Accents */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_100%_0%,rgba(16,185,129,0.05)_0%,transparent_50%)] pointer-events-none"></div>
      <div className="absolute left-0 bottom-0 w-1/3 h-1 bg-gradient-to-r from-emerald-500 to-transparent"></div>
    </div>
  );
};

const AlertsScreen = ({ lang }: { lang: Language }) => {
  const t = translations[lang];
  return (
    <div className="pb-40 px-6 pt-6 max-w-2xl mx-auto space-y-10 overflow-y-auto h-full no-scrollbar">
      <header>
        <p className="text-[10px] text-emerald-600 font-black uppercase tracking-[0.25em] mb-1">Intelligence Stream</p>
        <h2 className="text-4xl font-black text-slate-950 tracking-[-0.03em]">{t.alerts}</h2>
      </header>

      {/* Weather Forecast Section */}
      <WeatherForecast lang={lang} />
  
      <div className="space-y-6">
         {/* Heavy Rainfall Alert */}
         <div className="bg-slate-950 p-10 rounded-[3rem] shadow-2xl border border-white/5 relative overflow-hidden group">
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-8">
                <div className="p-5 bg-white/5 text-emerald-400 rounded-[1.5rem] border border-white/10 shadow-inner">
                  <CloudRain size={28} />
                </div>
                <div className="flex flex-col items-end">
                   <span className="bg-emerald-500 text-white text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest animate-pulse shadow-[0_0_20px_rgba(16,185,129,0.4)]">Live Alert</span>
                   <span className="text-[9px] text-slate-500 font-bold mt-2 uppercase tracking-widest">Priority ALPHA-1</span>
                </div>
              </div>
              <h3 className="text-3xl font-black text-white mb-3 tracking-tight italic">{t.heavy_rain}</h3>
              <p className="text-slate-400 text-base mb-10 leading-relaxed opacity-90 max-w-md">{t.heavy_rain_desc}</p>
              <button 
                onClick={() => alert(t.protection_plan_activated)}
                className="w-full py-5 bg-emerald-600 text-white rounded-2xl font-black transition-all active:scale-95 shadow-[0_20px_40px_rgba(16,185,129,0.3)] hover:bg-emerald-500 uppercase tracking-widest text-[11px] border-t border-white/20"
              >
                {t.view_protection_plan}
              </button>
            </div>
            {/* Background design elements */}
            <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-emerald-500/5 to-transparent"></div>
            <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-emerald-500/10 rounded-full blur-[100px]"></div>
            <div className="absolute left-8 top-1/2 -translate-y-1/2 w-0.5 h-16 bg-emerald-500/20 blur-sm"></div>
         </div>

         <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-red-100 relative overflow-hidden group">
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-8">
                 <div className="p-5 bg-red-50 text-red-500 rounded-[1.5rem] border border-red-100 shadow-inner">
                    <Bell size={28} className="animate-bounce" />
                 </div>
                 <div className="flex flex-col items-end">
                    <span className="bg-red-500 text-white text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-[0_10px_20px_rgba(239,68,68,0.3)]">CRITICAL EVENT</span>
                    <span className="text-[9px] text-slate-400 font-bold mt-2 uppercase tracking-widest">Advisory RAD-2</span>
                 </div>
              </div>
              <h3 className="text-3xl font-black text-slate-950 mb-3 tracking-tight italic uppercase">{lang === 'hi' ? 'तापमान चेतावनी' : 'Heatwave Warning'}</h3>
              <p className="text-slate-500 text-base mb-10 leading-relaxed font-medium opacity-80 max-w-md">{t.weather_desc}</p>
              <button className="w-full py-5 bg-slate-950 text-white rounded-2xl font-black transition-all active:scale-95 shadow-2xl hover:bg-slate-800 uppercase tracking-widest text-[11px] border-t border-white/10">
                {t.view_details}
              </button>
            </div>
            {/* Design accents */}
            <div className="absolute right-0 bottom-0 w-1/3 h-full bg-gradient-to-t from-red-50 to-transparent pointer-events-none opacity-50"></div>
            <div className="absolute -left-10 -top-10 w-40 h-40 bg-red-100/30 rounded-full blur-3xl pointer-events-none"></div>
         </div>
  
         <div className="space-y-6">
            <div className="flex items-center gap-4 px-2">
               <div className="w-1.5 h-1.5 rounded-full bg-slate-400"></div>
               <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">
                 {lang === 'hi' ? 'आगामी समय सीमा' : 'Operational Deadlines'}
               </h4>
            </div>
            <div className="grid gap-4">
               {[
                 { title: lang === 'hi' ? 'फसल बीमा नवीनीकरण' : 'Insurance Renewal', sub: 'PMFBY • Due 15 Aug', icon: Gavel, color: 'bg-slate-950 text-emerald-400' },
                 { title: lang === 'hi' ? 'मृदा रिपोर्ट तैयार' : 'Soil Analysis Report', sub: lang === 'hi' ? 'नाइट्रोजन का स्तर कम' : 'Nitrogen deficit detected', icon: FileText, color: 'bg-slate-950 text-emerald-400' }
               ].map((item, i) => (
                 <div key={i} className="bg-white p-6 rounded-[2rem] border border-slate-100 flex items-center justify-between group cursor-pointer hover:border-emerald-500 transition-all shadow-sm hover:shadow-xl hover:-translate-y-1">
                   <div className="flex items-center gap-6">
                     <div className={`p-5 rounded-2xl ${item.color} shadow-lg shadow-slate-900/10 group-hover:rotate-12 transition-transform duration-500 border-t border-white/10`}>
                       <item.icon size={24} />
                     </div>
                     <div>
                       <p className="font-black text-slate-950 text-lg tracking-tight leading-none mb-2 italic uppercase">{item.title}</p>
                       <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest opacity-80">{item.sub}</p>
                     </div>
                   </div>
                   <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                      <ChevronRight size={20} />
                   </div>
                 </div>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
};

const ProfileScreen = ({ lang, farmData, onLogout, onUpdateFarmData }: { lang: Language, farmData: FarmData, onLogout: () => void, onUpdateFarmData: (data: FarmData) => void }) => {
  const t = translations[lang];
  const [isEditing, setIsEditing] = useState(false);
  const [editFormData, setEditFormData] = useState<FarmData>(farmData);

  const cropSuggestions: Record<string, string[]> = {
    'punjab': ['Wheat', 'Rice', 'Cotton', 'Sugarcane'],
    'haryana': ['Wheat', 'Mustard', 'Rice', 'Bajra'],
    'maharashtra': ['Cotton', 'Soybean', 'Sugarcane', 'Tomato', 'Grapes'],
    'madhya pradesh': ['Soybean', 'Wheat', 'Gram', 'Garlic'],
    'karnataka': ['Coffee', 'Rice', 'Sugarcane', 'Maize'],
    'default': ['Wheat', 'Rice', 'Tomato', 'Potato', 'Onion', 'Maize']
  };

  const currentSuggestions = useMemo(() => {
    const loc = editFormData.location.toLowerCase();
    for (const key in cropSuggestions) {
      if (loc.includes(key)) return cropSuggestions[key];
    }
    return cropSuggestions.default;
  }, [editFormData.location]);

  return (
    <div className="pb-40 px-6 pt-6 max-w-2xl mx-auto space-y-10 overflow-y-auto h-full no-scrollbar">
      <header className="flex items-center justify-between">
        <h2 className="text-3xl font-black text-slate-800">{isEditing ? (lang === 'hi' ? 'प्रोफ़ाइल संपादित करें' : 'Edit Profile') : t.profile}</h2>
        <button onClick={onLogout} className="p-3 bg-red-50 text-red-500 rounded-2xl hover:bg-red-100 transition-colors">
          <LogOut size={24} />
        </button>
      </header>

      {isEditing ? (
        <div className="bg-white rounded-[3rem] p-8 border border-slate-100 shadow-xl space-y-6">
          <div className="space-y-6">
            <div>
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 block">{t.location}</label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  value={editFormData.location}
                  onChange={e => setEditFormData({...editFormData, location: e.target.value})}
                  className="w-full bg-slate-50 border-2 border-transparent focus:border-emerald-500 focus:bg-white rounded-2xl px-12 py-4 text-slate-800 font-bold transition-all outline-none"
                />
              </div>
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 block">{t.crop_type}</label>
              <div className="relative">
                <input 
                  type="text" 
                  value={editFormData.cropType}
                  onChange={e => setEditFormData({...editFormData, cropType: e.target.value})}
                  className="w-full bg-slate-50 border-2 border-transparent focus:border-emerald-500 focus:bg-white rounded-2xl px-6 py-4 text-slate-800 font-bold transition-all outline-none"
                />
                <div className="mt-3 flex flex-wrap gap-2">
                  {currentSuggestions.map(crop => (
                    <button 
                      key={crop}
                      onClick={() => setEditFormData({...editFormData, cropType: crop})}
                      type="button"
                      className={`px-3 py-1.5 rounded-full text-[10px] font-bold transition-all border ${editFormData.cropType === crop ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-slate-50 text-slate-500 border-slate-200 hover:border-emerald-300'}`}
                    >
                      {crop}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 block">{t.land_size}</label>
              <div className="flex gap-2">
                <input 
                  type="number" 
                  value={editFormData.landSize}
                  onChange={e => setEditFormData({...editFormData, landSize: e.target.value})}
                  className="flex-1 bg-slate-50 border-2 border-transparent focus:border-emerald-500 focus:bg-white rounded-2xl px-6 py-4 text-slate-800 font-bold transition-all outline-none"
                />
                <select 
                  value={editFormData.landUnit}
                  onChange={e => setEditFormData({...editFormData, landUnit: e.target.value as any})}
                  className="bg-slate-50 border-2 border-transparent focus:border-emerald-500 focus:bg-white rounded-2xl px-4 py-4 text-slate-800 font-bold transition-all outline-none"
                >
                  <option value="acres">{lang === 'hi' ? 'एकड़' : 'Acres'}</option>
                  <option value="hectares">{lang === 'hi' ? 'हेक्टेयर' : 'Hectares'}</option>
                  <option value="bigha">{lang === 'hi' ? 'बीघा' : 'Bigha'}</option>
                </select>
              </div>
            </div>
          </div>
          <div className="flex gap-4 pt-4">
            <button 
              onClick={() => setIsEditing(false)}
              className="flex-1 py-4 bg-slate-100 text-slate-600 font-bold rounded-2xl transition-all"
            >
              {lang === 'hi' ? 'रद्द करें' : 'Cancel'}
            </button>
            <button 
              onClick={() => {
                onUpdateFarmData(editFormData);
                setIsEditing(false);
              }}
              className="flex-1 py-4 bg-emerald-600 text-white font-black rounded-2xl shadow-xl shadow-emerald-500/20 active:scale-95 transition-all"
            >
              {lang === 'hi' ? 'सहेजें' : 'Save Changes'}
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="bg-white rounded-[3rem] p-8 border border-slate-100 shadow-sm relative overflow-hidden">
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-32 h-32 bg-emerald-100 rounded-full border-4 border-white shadow-xl mb-6 overflow-hidden">
                 <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Farmer" alt="Avatar" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-2xl font-black text-slate-800 mb-1">Yashaswi</h3>
              <p className="text-sm text-slate-500 font-bold uppercase tracking-widest mb-6">{t.premium_member}</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-8 w-full border-t border-slate-100 pt-8">
                 <div className="flex flex-col items-center sm:items-start">
                   <p className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{t.location}</p>
                   <p className="font-bold text-slate-700 text-sm md:text-base">{farmData.location}</p>
                 </div>
                 <div className="flex flex-col items-center sm:items-start">
                   <p className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{t.crop_type}</p>
                   <p className="font-bold text-slate-700 text-sm md:text-base">{farmData.cropType}</p>
                 </div>
                 <div className="flex flex-col items-center sm:items-start">
                   <p className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{t.land_size}</p>
                   <p className="font-bold text-slate-700 text-sm md:text-base">{farmData.landSize} {farmData.landUnit === 'acres' ? (lang === 'hi' ? 'एकड़' : 'Acres') : farmData.landUnit}</p>
                 </div>
              </div>
            </div>
            <div className="absolute -left-20 -top-20 w-64 h-64 bg-emerald-50 rounded-full blur-[80px] opacity-40"></div>
          </div>

          <div className="space-y-4">
            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">{t.account_settings}</h4>
            {[
              { icon: User, label: t.edit_profile, color: 'bg-blue-50 text-blue-600', action: () => setIsEditing(true) },
              { icon: ShieldCheck, label: lang === 'hi' ? 'सुरक्षा और गोपनीयता' : 'Security & Privacy', color: 'bg-emerald-50 text-emerald-600' },
              { icon: Settings, label: lang === 'hi' ? 'ऐप सेटिंग्स' : 'App Settings', color: 'bg-slate-50 text-slate-600' },
            ].map((item, i) => (
              <button 
                key={i} 
                onClick={item.action}
                className="w-full bg-white p-5 rounded-3xl border border-slate-100 flex items-center gap-4 hover:border-emerald-500 transition-all group"
              >
                <div className={`p-4 rounded-2xl ${item.color}`}>
                  <item.icon size={20} />
                </div>
                <span className="font-bold text-slate-700 flex-grow text-left">{item.label}</span>
                <ChevronRight className="text-slate-300 group-hover:translate-x-1 transition-transform" />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const ScannerScreen = ({ lang }: { lang: Language }) => {
  const t = translations[lang];
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<any>(null);

  const startScan = () => {
    setIsScanning(true);
    setResult(null);
    setTimeout(() => {
      setIsScanning(false);
      setResult({
        disease: lang === 'hi' ? 'गेहूं का रतुआ (Rust)' : 'Wheat Leaf Rust',
        solution: lang === 'hi' ? 'फफूंदनाशक प्रोपिकोनाज़ोल (Propiconazole) का छिड़काव करें और जल निकासी में सुधार करें।' : 'Apply Propiconazole fungicide and improve field drainage.'
      });
    }, 2000);
  };

  return (
    <div className="pb-40 px-6 pt-6 max-w-2xl mx-auto space-y-10 overflow-y-auto h-full no-scrollbar">
       <header>
        <p className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.2em] mb-1">AI Diagnostics</p>
        <h2 className="text-4xl font-black text-slate-900 tracking-tight">{t.detection}</h2>
      </header>
  
      <div 
        onClick={!isScanning && !result ? startScan : undefined}
        className="relative aspect-square md:aspect-auto md:h-[400px] rounded-[3rem] bg-white border-4 border-dashed border-slate-100 flex flex-col items-center justify-center p-8 md:p-12 text-center group overflow-hidden shadow-2xl shadow-slate-200/50 cursor-pointer transition-all hover:border-emerald-500/50"
      >
         {isScanning ? (
           <div className="flex flex-col items-center relative z-10">
              <div className="relative w-24 h-24 md:w-32 md:h-32 mb-8">
                <motion.div 
                  animate={{ rotate: 360 }} 
                  transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                  className="absolute inset-0 border-4 border-emerald-500 border-t-transparent rounded-full shadow-[0_0_20px_rgba(16,185,129,0.2)]"
                />
                <div className="absolute inset-4 bg-emerald-50 rounded-full flex items-center justify-center">
                  <ScanLine size={32} className="text-emerald-600 animate-pulse" />
                </div>
              </div>
              <p className="text-xs md:text-sm font-black text-emerald-600 uppercase tracking-[0.3em] animate-pulse">Scanning Bio-Data...</p>
           </div>
         ) : result ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full flex flex-col items-center text-left relative z-10"
            >
               <div className="w-20 h-20 bg-red-50 text-red-500 rounded-3xl flex items-center justify-center mb-8 shadow-inner">
                 <AlertCircle size={32} />
               </div>
               <div className="w-full bg-slate-900 p-8 rounded-[2.5rem] border border-slate-800 shadow-2xl relative overflow-hidden">
                  <div className="relative z-10">
                    <span className="text-[10px] font-black text-red-400 uppercase tracking-[0.2em] block mb-2">{t.detected}</span>
                    <h3 className="text-2xl md:text-3xl font-black text-white mb-4 tracking-tight">{result.disease}</h3>
                    <div className="h-px bg-slate-800 w-full mb-6"></div>
                    <span className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.2em] block mb-2">{t.solution}</span>
                    <p className="text-sm md:text-base text-slate-300 font-medium leading-relaxed opacity-90">{result.solution}</p>
                  </div>
                  <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl"></div>
               </div>
               <button onClick={() => setResult(null)} className="mt-8 px-8 py-4 bg-slate-100 text-slate-800 rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] hover:bg-slate-200 transition-colors">Scan Another Leaf</button>
            </motion.div>
         ) : (
           <>
             <div className="w-20 h-20 md:w-28 md:h-28 bg-emerald-600 rounded-[2rem] flex items-center justify-center text-white mb-8 shadow-2xl shadow-emerald-500/30 group-hover:scale-110 transition-transform duration-700 relative z-10">
               <Camera size={40} />
             </div>
             <div className="relative z-10">
               <p className="font-black text-slate-900 text-2xl md:text-3xl mb-3 tracking-tighter">{t.tap_to_scan}</p>
               <p className="text-sm md:text-base text-slate-400 font-bold max-w-xs mx-auto leading-relaxed">Position the leaf within the frame for instant disease analysis</p>
               <div className="mt-10 flex flex-wrap justify-center gap-2">
                  {['Light', 'Focus', 'Steady'].map(tag => (
                    <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-500 rounded-full text-[10px] font-black uppercase tracking-widest">{tag}</span>
                  ))}
               </div>
             </div>
           </>
         )}
         
         {/* Decorative edges */}
         <div className="absolute top-8 left-8 w-12 h-12 border-t-4 border-l-4 border-slate-200 group-hover:border-emerald-500 transition-colors rounded-tl-xl"></div>
         <div className="absolute top-8 right-8 w-12 h-12 border-t-4 border-r-4 border-slate-200 group-hover:border-emerald-500 transition-colors rounded-tr-xl"></div>
         <div className="absolute bottom-8 left-8 w-12 h-12 border-b-4 border-l-4 border-slate-200 group-hover:border-emerald-500 transition-colors rounded-bl-xl"></div>
         <div className="absolute bottom-8 right-8 w-12 h-12 border-b-4 border-r-4 border-slate-200 group-hover:border-emerald-500 transition-colors rounded-br-xl"></div>
      </div>
  
      {!result && (
        <div className="p-6 bg-white rounded-3xl border border-slate-100 flex items-start gap-4">
           <div className="p-3 bg-emerald-50 text-emerald-600 rounded-full mt-1 shrink-0">
              <Bell size={18} />
           </div>
           <div>
             <p className="font-black text-slate-800 text-sm tracking-tight">{lang === 'hi' ? 'किसान टिप' : 'Farmer Tip'}</p>
             <p className="text-xs text-slate-500 font-medium leading-relaxed">Ensure good natural light and keep the leaf flat. Zoom in on the spots for better results.</p>
           </div>
        </div>
      )}
    </div>
  );
};

// --- Root Component ---

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [showWelcome, setShowWelcome] = useState(true);
  const [lang, setLang] = useState<Language>('en');
  const [farmData, setFarmData] = useState<FarmData>({ 
    location: 'Nagpur, MH', 
    cropType: 'Wheat', 
    landSize: '5',
    landUnit: 'acres'
  });

  useEffect(() => {
    // Reset messages when language changes to match default localized greeting
  }, [lang]);

  if (showWelcome && currentScreen === 'welcome') {
    return <WelcomeScreen 
      lang={lang}
      onSetLanguage={(l) => { setLang(l); setCurrentScreen('register'); }}
      onStart={() => {
        setShowWelcome(false);
        setCurrentScreen('home');
      }} 
    />;
  }

  if (currentScreen === 'register') {
    return <RegisterFarmScreen 
      lang={lang}
      onComplete={(data) => {
        setFarmData(data);
        setShowWelcome(false);
        setCurrentScreen('home');
      }}
    />;
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home': return <HomeScreen onNavigate={setCurrentScreen} lang={lang} location={farmData.location} />;
      case 'market': return <MarketplaceScreen lang={lang} />;
      case 'ask-ai': return <AskAIScreen lang={lang} />;
      case 'prices': return <MarketPricesScreen lang={lang} location={farmData.location} />;
      case 'schemes': return <SchemesScreen lang={lang} />;
      case 'scanner': return <ScannerScreen lang={lang} />;
      case 'alerts': return <AlertsScreen lang={lang} />;
      case 'profile': return <ProfileScreen lang={lang} farmData={farmData} onLogout={() => { setShowWelcome(true); setCurrentScreen('welcome'); }} onUpdateFarmData={setFarmData} />;
      default: return <HomeScreen onNavigate={setCurrentScreen} lang={lang} location={farmData.location} />;
    }
  };

  const t = translations[lang];

  return (
    <div className="min-h-screen bg-slate-50 flex overflow-hidden selection:bg-emerald-100 selection:text-emerald-900 transition-colors">
      <Sidebar 
        current={currentScreen} 
        onNavigate={setCurrentScreen} 
        lang={lang}
        onLogout={() => { setShowWelcome(true); setCurrentScreen('welcome'); }}
      />
      
      <div className="flex-grow flex flex-col h-screen overflow-hidden">
        <TopBar 
          title="AgriAssistant" 
          location={farmData.location}
          lang={lang}
          onNotifyClick={() => setCurrentScreen('alerts')}
          onProfileClick={() => setCurrentScreen('profile')}
        />
        
        <main className="flex-1 overflow-y-auto no-scrollbar bg-slate-50 relative pb-24 lg:pb-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentScreen}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="h-full"
            >
              {renderScreen()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      <BottomNav 
        current={currentScreen} 
        onNavigate={setCurrentScreen} 
        lang={lang}
      />

      {/* Persistent AI Trigger for mobile */}
      {currentScreen !== 'ask-ai' && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          onClick={() => setCurrentScreen('ask-ai')}
          className="lg:hidden fixed bottom-24 right-6 w-14 h-14 bg-emerald-600 text-white rounded-full shadow-2xl flex items-center justify-center z-40 active:scale-90 transition-transform ring-4 ring-white"
        >
          <Mic size={24} />
        </motion.button>
      )}
    </div>
  );
}
