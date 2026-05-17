import { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Send, User, Bot, Volume2, VolumeX, Loader2, Sparkles, History, MessageCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Message, Document, HISTORICAL_VOICES, AppSettings, DOCTRINES } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

export default function TherapyChat({ settings }: { settings: AppSettings }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const availableVoices = HISTORICAL_VOICES.filter(v => 
    v.belief.includes(settings.belief_system) || v.id === 'system'
  );
  
  const [selectedVoice, setSelectedVoice] = useState(availableVoices[0] || HISTORICAL_VOICES[0]);
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(true);
  const [docs, setDocs] = useState<Document[]>([]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchHistory();
    fetchDocs();
  }, []);

  useEffect(() => {
    if (availableVoices.length > 0 && !availableVoices.find(v => v.id === selectedVoice.id)) {
      setSelectedVoice(availableVoices[0]);
    }
  }, [settings.belief_system]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const fetchHistory = async () => {
    try {
      const res = await fetch('/api/history');
      const data = await res.json();
      setMessages(data);
    } catch (err) {
      console.error('Failed to fetch history', err);
    }
  };

  const fetchDocs = async () => {
    try {
      const res = await fetch('/api/docs');
      const data = await res.json();
      setDocs(data);
    } catch (err) {
      console.error('Failed to fetch docs', err);
    }
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      await fetch('/api/history', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userMsg),
      });

      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const userContext = docs.map(d => `Document: ${d.title}\nContent: ${d.content}`).join('\n\n');
      const coreDoctrine = DOCTRINES[settings.belief_system]?.find(d => d.id === settings.doctrine);
      const doctrineContext = coreDoctrine ? `CORE DOCTRINE: ${coreDoctrine.name}\n${coreDoctrine.content}` : '';

      const systemInstruction = `
        You are ${selectedVoice.name}, ${selectedVoice.description}.
        Provide therapeutic guidance based on your historical perspective and the user's chosen belief system: ${settings.belief_system}.
        
        ${doctrineContext}
        
        Use the following user-provided documents as additional context for their personal history:
        ${userContext}
        
        STRICT RULES:
        1. Stay in character as ${selectedVoice.name}.
        2. Ground all advice in the CORE DOCTRINE provided above.
        3. Do not introduce secular or conflicting methodologies unless the user explicitly asks.
        4. Be empathetic, insightful, and use the language of the chosen tradition.
      `;

      const chat = ai.chats.create({
        model: "gemini-3-flash-preview",
        config: { systemInstruction },
      });

      const response = await chat.sendMessage({ message: input });
      const assistantMsg: Message = { role: 'assistant', content: response.text || '' };
      
      setMessages(prev => [...prev, assistantMsg]);
      
      await fetch('/api/history', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(assistantMsg),
      });

    } catch (err) {
      console.error('Chat Error', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[75vh] w-full bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[3rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.3)]">
      {/* Header */}
      <header className="px-8 py-6 bg-white/5 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="p-3 bg-indigo-600 rounded-2xl shadow-lg shadow-indigo-500/30">
              <MessageCircle className="w-6 h-6 text-white" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-slate-900 rounded-full animate-pulse" />
          </div>
          <div>
            <h3 className="font-black uppercase tracking-widest text-sm text-current">Therapy Session</h3>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-tighter">Voice:</span>
              <select
                value={selectedVoice.id}
                onChange={(e) => setSelectedVoice(availableVoices.find(v => v.id === e.target.value) || availableVoices[0])}
                className="bg-transparent border-none p-0 text-[10px] font-black uppercase text-current/60 outline-none focus:text-indigo-400 transition-colors cursor-pointer"
              >
                {availableVoices.map(v => (
                  <option key={v.id} value={v.id} className="bg-slate-900">{v.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-current/60">
            <History className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setIsVoiceEnabled(!isVoiceEnabled)}
            className={`p-2.5 rounded-xl border transition-all ${isVoiceEnabled ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-500/20' : 'bg-white/5 border-white/10 text-current/40'}`}
          >
            {isVoiceEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[85%] flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 shadow-lg ${
                  msg.role === 'user'
                    ? 'bg-emerald-600 shadow-emerald-500/20'
                    : 'bg-indigo-600 shadow-indigo-500/20'
                }`}>
                  {msg.role === 'user' ? <User className="w-5 h-5 text-white" /> : <Bot className="w-5 h-5 text-white" />}
                </div>
                <div className={`p-6 rounded-[2rem] border ${
                  msg.role === 'user'
                    ? 'bg-white/5 border-white/10 text-current'
                    : 'bg-indigo-600/10 border-indigo-500/20 text-current'
                } shadow-sm`}>
                  <div className="prose prose-invert prose-sm max-w-none prose-p:leading-relaxed prose-headings:font-black prose-headings:uppercase prose-headings:tracking-tighter prose-headings:italic">
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                  </div>
                  <div className={`mt-3 text-[8px] font-black uppercase tracking-widest ${msg.role === 'user' ? 'text-emerald-500/50' : 'text-indigo-500/50'}`}>
                    {msg.role === 'user' ? 'You' : selectedVoice.name} // 12:44 PM
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start pl-14"
          >
            <div className="flex gap-3 items-center text-indigo-400 font-black uppercase tracking-widest text-[10px]">
              <Loader2 className="w-4 h-4 animate-spin" />
              {selectedVoice.name} is reflecting...
            </div>
          </motion.div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input */}
      <footer className="p-8 bg-white/5 border-t border-white/10">
        <div className="flex gap-4 relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={`Message ${selectedVoice.name}...`}
            className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-sm font-medium outline-none focus:border-indigo-500 focus:bg-white/10 transition-all placeholder:text-current/30"
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed px-6 rounded-2xl border border-indigo-400 shadow-xl shadow-indigo-500/20 active:scale-95 transition-all text-white flex items-center justify-center gap-2 group"
          >
            <span className="font-black uppercase tracking-widest text-xs hidden md:block">Send Message</span>
            <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </footer>
    </div>
  );
}
