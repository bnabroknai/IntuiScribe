import { useState, useRef, useEffect } from 'react';
import {
  Settings,
  User,
  Shield,
  Palette,
  BookOpen,
  RefreshCcw,
  Send,
  BrainCircuit,
  Loader2,
  Sparkles,
  Zap
} from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import { AppSettings, BeliefSystem, DOCTRINES } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

const updateSettingsTool = {
  name: 'updateSettings',
  description: 'Update the application settings like theme, user name, belief system, or doctrine.',
  parameters: {
    type: 'OBJECT',
    properties: {
      theme: { type: 'STRING', description: 'The visual theme of the app.' },
      user_name: { type: 'STRING', description: 'The name of the user.' },
      belief_system: { type: 'STRING', description: 'The religious or philosophical foundation.' },
      doctrine: { type: 'STRING', description: 'The specific doctrine within the belief system.' },
      tier: { type: 'STRING', enum: ['free', 'paid'], description: 'The subscription tier.' }
    }
  }
};

export default function AppManager({ settings, onUpdate }: { settings: AppSettings, onUpdate: () => void }) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: string, content: string }[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const updateSettings = async (newSettings: Partial<AppSettings>) => {
    try {
      const updated = { ...settings, ...newSettings };
      await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ settings: updated }),
      });
      onUpdate();
      return "Settings updated successfully.";
    } catch (err) {
      console.error('Update failed', err);
      return "Failed to update settings.";
    }
  };

  const handleReset = async () => {
    if (confirm('Reset all settings to default?')) {
      await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ settings: { ...settings, onboarding_complete: false } }),
      });
      window.location.reload();
    }
  };

  const handleAssistantAction = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const chat = (genAI as any).chats.create({
        model: "gemini-3-flash-preview",
        config: {
          systemInstruction: `You are Scribe, the app manager. You help the user with their settings.
          Current settings: ${JSON.stringify(settings)}.
          Available Themes: light, dark, sepia, christian, islamic, bahai, gnostic, secular, stoic.
          If the user wants to change something, use the updateSettings tool.`,
        },
        tools: [{ functionDeclarations: [updateSettingsTool] }],
      });

      const response = await chat.sendMessage({ message: input });
      const functionCalls = response.functionCalls;

      if (functionCalls) {
        for (const call of functionCalls) {
          if (call.name === 'updateSettings') {
            const result = await updateSettings(call.args as any);
            setMessages(prev => [...prev, { role: 'assistant', content: result }]);
          }
        }
      } else {
        setMessages(prev => [...prev, { role: 'assistant', content: response.text || "I'm here to help with your app settings." }]);
      }
    } catch (err) {
      console.error('Assistant Error', err);
      setMessages(prev => [...prev, { role: 'assistant', content: "I encountered an error." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-3 gap-10 animate-in fade-in duration-500">
      {/* Settings Panel */}
      <div className="lg:col-span-1 space-y-8">
        <div className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[3rem] p-10 shadow-2xl">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-xl font-black uppercase tracking-tighter text-indigo-400 italic flex items-center gap-3">
              <Settings className="w-6 h-6" /> System
            </h3>
            <button 
              onClick={handleReset}
              className="p-3 hover:bg-rose-500/20 text-rose-500 rounded-xl transition-colors flex items-center gap-2 text-[10px] font-black uppercase tracking-widest border border-rose-500/20"
            >
              <RefreshCcw className="w-3 h-3" /> Reset
            </button>
          </div>
          
          <div className="space-y-8">
            <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-current/40 flex items-center gap-3 ml-1">
                <Palette className="w-3 h-3 text-indigo-400" /> Visual Theme
              </label>
              <div className="grid grid-cols-3 gap-3">
                {['light', 'dark', 'sepia', 'christian', 'islamic', 'bahai', 'gnostic', 'secular', 'stoic'].map((t) => (
                  <button
                    key={t}
                    onClick={() => updateSettings({ theme: t as any })}
                    className={`px-3 py-3 rounded-2xl border font-black uppercase text-[8px] tracking-widest transition-all ${
                      settings.theme === t 
                        ? 'bg-indigo-600 border-indigo-400 text-white shadow-xl shadow-indigo-500/20 -translate-y-1'
                        : 'bg-white/5 border-white/10 text-current/40 hover:border-indigo-500/30'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-current/40 flex items-center gap-3 ml-1">
                <User className="w-3 h-3 text-indigo-400" /> Identity
              </label>
              <input
                type="text"
                value={settings.user_name}
                onChange={(e) => updateSettings({ user_name: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm font-black text-current outline-none focus:border-indigo-500 transition-all"
                placeholder="Your Name"
              />
            </div>

            <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-current/40 flex items-center gap-3 ml-1">
                <BookOpen className="w-3 h-3 text-indigo-400" /> Foundation
              </label>
              <div className="p-6 bg-black/20 border border-white/10 rounded-[2rem] space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-[9px] font-black uppercase text-current/30">Belief System</span>
                  <span className="text-[10px] font-black uppercase text-indigo-400">{settings.belief_system}</span>
                </div>
                <div className="flex justify-between items-center border-t border-white/5 pt-4">
                  <span className="text-[9px] font-black uppercase text-current/30">Active Doctrine</span>
                  <span className="text-[10px] font-black uppercase text-emerald-400">{settings.doctrine}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-current/40 flex items-center gap-3 ml-1">
                <Shield className="w-3 h-3 text-indigo-400" /> Authorization
              </label>
              <div className={`p-6 rounded-[2rem] border transition-all flex items-center justify-between ${
                settings.tier === 'paid'
                  ? 'bg-amber-600/10 border-amber-500/50 text-amber-400'
                  : 'bg-white/5 border-white/10 text-current/40'
              }`}>
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl ${settings.tier === 'paid' ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20' : 'bg-white/10 text-current/40'}`}>
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest">{settings.tier === 'paid' ? 'Pro Access' : 'Trial Access'}</p>
                    <p className="text-[8px] font-bold opacity-50">{settings.tier === 'paid' ? 'All features unlocked' : 'Limited intelligence'}</p>
                  </div>
                </div>
                {settings.tier === 'free' && (
                  <button 
                    onClick={() => updateSettings({ tier: 'paid' })}
                    className="text-[9px] font-black uppercase tracking-widest bg-indigo-600 text-white px-5 py-2.5 rounded-xl border border-indigo-400 shadow-xl shadow-indigo-500/20 active:scale-95 transition-all"
                  >
                    Upgrade
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Assistant Chat */}
      <div className="lg:col-span-2 flex flex-col bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[3.5rem] overflow-hidden shadow-2xl h-[700px]">
        <div className="px-10 py-8 bg-white/5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <div className="p-4 bg-indigo-600 rounded-2xl shadow-2xl shadow-indigo-500/30">
              <BrainCircuit className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-black uppercase tracking-widest text-sm text-current">{settings.assistant_name}</h3>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                <p className="text-[9px] text-current/40 font-black uppercase tracking-[0.2em]">System Liaison Agent</p>
              </div>
            </div>
          </div>
          <Sparkles className="w-6 h-6 text-indigo-400 opacity-20" />
        </div>

        <div className="flex-1 overflow-y-auto p-10 space-y-8 custom-scrollbar">
          <div className="flex justify-start">
            <div className="max-w-[85%] p-8 rounded-[2.5rem] bg-white/5 border border-white/10 text-sm font-medium leading-relaxed italic text-current/80 shadow-sm">
              Hello {settings.user_name}. I am {settings.assistant_name}, your interface for system configuration. I can re-align the visual themes, belief foundations, and doctrinal RAG parameters. How shall we proceed?
            </div>
          </div>
          
          <AnimatePresence>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[85%] p-8 rounded-[2.5rem] border shadow-sm text-sm font-medium leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow-xl shadow-indigo-500/10'
                    : 'bg-white/5 border-white/10 text-current/80 italic'
                }`}>
                  {msg.content}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {isLoading && (
            <div className="flex justify-start pl-4">
              <div className="flex gap-4 items-center text-indigo-400 font-black uppercase tracking-[0.2em] text-[10px]">
                <Loader2 className="w-4 h-4 animate-spin" />
                Calculating adjustments...
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        <footer className="p-10 bg-white/5 border-t border-white/10">
          <div className="flex gap-5 relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAssistantAction()}
              placeholder="Command Scribe to modify the sanctuary environment..."
              className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-8 py-5 text-sm font-medium outline-none focus:border-indigo-500 focus:bg-white/10 transition-all placeholder:text-current/30"
            />
            <button
              onClick={handleAssistantAction}
              disabled={isLoading || !input.trim()}
              className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 p-5 rounded-2xl border border-indigo-400 shadow-2xl shadow-indigo-500/30 active:scale-95 transition-all text-white"
            >
              <Send className="w-6 h-6" />
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
