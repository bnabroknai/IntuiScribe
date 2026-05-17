import { useState, useEffect } from 'react';
import { 
  AudioLines, 
  Hand, 
  MessageSquare, 
  BookOpen, 
  Settings, 
  Activity, 
  Menu, 
  X, 
  Zap,
  Shield,
  BrainCircuit,
  Sparkles,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import VibeVizTab from './components/VibeVizTab';
import CustomAnalyticsTab from './components/CustomAnalyticsTab';
import TherapyChat from './components/TherapyChat';
import KnowledgeBase from './components/KnowledgeBase';
import AppManager from './components/AppManager';
import LivePanel from './components/LivePanel';
import Onboarding from './components/Onboarding';
import { AppSettings, BeliefSystem } from './types';
import { motion, AnimatePresence } from 'framer-motion';

type Tab = 'vibeviz' | 'sign' | 'chat' | 'knowledge' | 'manager' | 'live';

const THEMES_CONFIG: Record<string, { class: string, accent: string }> = {
  dark: { class: 'bg-slate-950 text-slate-100', accent: 'indigo' },
  light: { class: 'bg-slate-50 text-slate-900', accent: 'blue' },
  sepia: { class: 'bg-[#f4ecd8] text-[#5b4636]', accent: 'orange' },
  christian: { class: 'bg-[#FDFCF0] text-[#1A2A3A]', accent: 'amber' },
  islamic: { class: 'bg-[#F9F6F0] text-[#1A202C]', accent: 'emerald' },
  bahai: { class: 'bg-[#F7F9FA] text-[#1C1E21]', accent: 'indigo' },
  gnostic: { class: 'bg-[#0A0A0B] text-[#F8F9FA]', accent: 'purple' },
  secular: { class: 'bg-[#fcfcfc] text-slate-900', accent: 'slate' },
  stoic: { class: 'bg-[#07080D] text-[#E8E4DC]', accent: 'stone' },
};

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('chat');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [settings, setSettings] = useState<AppSettings | null>(null);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const res = await fetch('/api/settings');
      const data = await res.json();
      setSettings(data);
    } catch (err) {
      console.error('Failed to fetch settings', err);
    }
  };

  const handleOnboardingComplete = async (newSettings: { user_name: string, belief_system: BeliefSystem, doctrine: string }) => {
    try {
      const updated = {
        ...settings,
        ...newSettings,
        onboarding_complete: true,
        theme: newSettings.belief_system === 'none' ? 'secular' : newSettings.belief_system
      };
      
      await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ settings: updated }),
      });
      
      setSettings(updated as AppSettings);
    } catch (err) {
      console.error('Onboarding failed', err);
    }
  };

  if (!settings) return (
    <div className="h-screen w-screen bg-slate-950 flex flex-col items-center justify-center text-white gap-6">
      <div className="relative">
        <Sparkles className="w-16 h-16 text-indigo-500 animate-pulse" />
        <div className="absolute inset-0 bg-indigo-500 blur-2xl opacity-20 animate-pulse" />
      </div>
      <div className="flex flex-col items-center gap-2">
        <h1 className="text-xl font-black uppercase tracking-[0.3em] animate-pulse">IntuiScribe</h1>
        <div className="h-1 w-48 bg-slate-800 rounded-full overflow-hidden">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="h-full w-1/2 bg-indigo-500"
          />
        </div>
      </div>
    </div>
  );

  if (!settings.onboarding_complete) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  const currentTheme = THEMES_CONFIG[settings.theme] || THEMES_CONFIG.dark;

  const navItems = [
    { id: 'chat', label: 'Therapy Chat', icon: MessageSquare, color: 'text-indigo-400', bg: 'bg-indigo-600' },
    { id: 'vibeviz', label: 'Emotion Mesh', icon: AudioLines, color: 'text-rose-400', bg: 'bg-rose-600' },
    { id: 'sign', label: 'Sign Language', icon: Hand, color: 'text-emerald-400', bg: 'bg-emerald-600' },
    { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen, color: 'text-amber-400', bg: 'bg-amber-600' },
    { id: 'live', label: 'Live Panel', icon: Activity, color: 'text-orange-400', bg: 'bg-orange-600', premium: true },
    { id: 'manager', label: 'App Manager', icon: Settings, color: 'text-slate-400', bg: 'bg-slate-600' },
  ];

  return (
    <div
      data-theme={settings.theme}
      className={`min-h-screen flex font-sans transition-colors duration-700 ${currentTheme.class}`}
    >
      
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 280 : 88 }}
        className={`fixed left-0 top-0 h-full border-r border-white/10 z-50 flex flex-col transition-all duration-500 ${
          settings.theme === 'dark' || settings.theme === 'gnostic' || settings.theme === 'stoic'
            ? 'bg-black/20'
            : 'bg-white/20'
        } backdrop-blur-2xl`}
      >
        <div className="p-8 flex items-center justify-between">
          <AnimatePresence mode="wait">
            {isSidebarOpen ? (
              <motion.div
                key="logo"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="flex items-center gap-3"
              >
                <div className="p-2 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-500/20">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-xl font-black italic uppercase tracking-tighter text-indigo-500">
                  IntuiScribe
                </h1>
              </motion.div>
            ) : (
              <motion.div 
                key="icon"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="w-full flex justify-center"
              >
                <div className="p-2 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-500/20">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as Tab)}
              className={`w-full flex items-center gap-4 p-4 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all group relative ${
                activeTab === item.id 
                  ? `${item.bg} text-white shadow-xl shadow-${item.bg.split('-')[1]}-500/20 -translate-y-0.5`
                  : 'text-current/60 hover:bg-white/10 hover:text-current hover:scale-[1.02]'
              }`}
            >
              <item.icon className={`w-5 h-5 shrink-0 ${activeTab === item.id ? 'text-white' : item.color}`} />
              {isSidebarOpen && (
                <span className="flex-1 text-left flex items-center justify-between">
                  {item.label}
                  {item.premium && settings.tier === 'free' && (
                    <div className="p-1 bg-amber-500/20 rounded-md">
                      <Shield className="w-3 h-3 text-amber-500" />
                    </div>
                  )}
                </span>
              )}
              {activeTab === item.id && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute left-0 w-1 h-6 bg-white rounded-full"
                />
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="w-full flex items-center justify-center p-3 rounded-xl hover:bg-white/10 transition-colors text-current/60"
          >
            {isSidebarOpen ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className={`flex-1 transition-all duration-500 ${isSidebarOpen ? 'ml-[280px]' : 'ml-[88px]'} p-10 flex flex-col items-center`}>
        <header className="mb-12 text-center w-full max-w-6xl flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="flex items-center gap-6">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="p-5 bg-indigo-600 rounded-[2rem] shadow-2xl shadow-indigo-500/20"
            >
              <Zap className="w-10 h-10 text-white" />
            </motion.div>
            <div className="text-left space-y-1">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-500/80">
                {settings.belief_system} Foundation // {settings.doctrine}
              </p>
              <h2 className="text-5xl font-black uppercase tracking-tighter italic text-current">
                {navItems.find(n => n.id === activeTab)?.label}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white/5 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/10">
            <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-widest opacity-60">System Synchronized</span>
          </div>
        </header>

        <div className="w-full max-w-6xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="w-full"
            >
              {activeTab === 'vibeviz' && <VibeVizTab />}
              {activeTab === 'sign' && <CustomAnalyticsTab />}
              {activeTab === 'chat' && <TherapyChat settings={settings} />}
              {activeTab === 'knowledge' && <KnowledgeBase />}
              {activeTab === 'manager' && <AppManager settings={settings} onUpdate={fetchSettings} />}
              {activeTab === 'live' && <LivePanel tier={settings.tier} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Background Decoration */}
      <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[800px] h-[800px] bg-indigo-500/10 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-emerald-500/5 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03] mix-blend-overlay" />
      </div>
    </div>
  );
}
