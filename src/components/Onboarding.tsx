import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrainCircuit, BookOpen, User, Check, ArrowRight, Sparkles } from 'lucide-react';
import { BeliefSystem, DOCTRINES } from '../types';

interface OnboardingProps {
  onComplete: (settings: { user_name: string, belief_system: BeliefSystem, doctrine: string }) => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(1);
  const [userName, setUserName] = useState('');
  const [belief, setBelief] = useState<BeliefSystem>('none');
  const [doctrine, setDoctrine] = useState('');

  const beliefs: { id: BeliefSystem, name: string, icon: string, description: string, color: string }[] = [
    { id: 'christian', name: 'Christianity', icon: '✝️', description: 'Faith in Christ, Scripture, and Grace.', color: 'amber' },
    { id: 'islamic', name: 'Islam', icon: '🌙', description: 'Submission to the Divine, Balance, and Reflection.', color: 'emerald' },
    { id: 'stoic', name: 'Stoicism', icon: '🏛️', description: 'Virtue, Reason, and Emotional Resilience.', color: 'stone' },
    { id: 'gnostic', name: 'Gnosticism', icon: '✨', description: 'Inner Light, Knowledge, and Spiritual Ascent.', color: 'purple' },
    { id: 'bahai', name: 'Baha\'i', icon: '🌸', description: 'Unity of Humanity, Religion, and God.', color: 'rose' },
    { id: 'secular', name: 'Secular / Universal', icon: '🌍', description: 'Humanist values and evidence-based therapy.', color: 'indigo' },
  ];

  const handleNext = () => {
    if (step === 1 && userName.trim()) setStep(2);
    else if (step === 2 && belief !== 'none') {
      if (DOCTRINES[belief].length > 0) setStep(3);
      else onComplete({ user_name: userName, belief_system: belief, doctrine: 'none' });
    }
    else if (step === 3 && doctrine) {
      onComplete({ user_name: userName, belief_system: belief, doctrine });
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-slate-950 flex items-center justify-center p-6 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[800px] h-[800px] bg-indigo-600/20 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[800px] h-[800px] bg-emerald-600/10 blur-[150px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.05] mix-blend-overlay" />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        className="w-full max-w-4xl bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[4rem] p-12 md:p-20 shadow-[0_64px_128px_-32px_rgba(0,0,0,0.5)] relative z-10"
      >
        <div className="flex justify-center mb-16">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-[-20%] w-64 h-64 border border-white/5 rounded-full pointer-events-none"
          />
          <div className="relative">
            <div className="p-8 bg-indigo-600 rounded-[2.5rem] shadow-2xl shadow-indigo-500/40 border border-indigo-400">
              <BrainCircuit className="w-12 h-12 text-white" />
            </div>
            <Sparkles className="absolute -top-4 -right-4 w-10 h-10 text-indigo-400 animate-pulse" />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              className="space-y-10 text-center"
            >
              <div className="space-y-4">
                <h2 className="text-5xl font-black uppercase tracking-tighter italic text-white">Initialize Sanctuary</h2>
                <p className="text-current/40 font-black uppercase tracking-[0.3em] text-xs">Awaiting primary identification</p>
              </div>
              <div className="relative group max-w-md mx-auto">
                <User className="absolute left-6 top-1/2 -translate-y-1/2 text-current/20 group-focus-within:text-indigo-500 transition-colors w-6 h-6" />
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="Designate identifier..."
                  className="w-full bg-white/5 border border-white/10 rounded-3xl py-6 pl-16 pr-6 text-xl font-black text-white outline-none focus:border-indigo-500 focus:bg-white/10 transition-all text-center"
                  autoFocus
                />
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              className="space-y-10"
            >
              <div className="text-center space-y-4">
                <h2 className="text-5xl font-black uppercase tracking-tighter italic text-white">Select Foundation</h2>
                <p className="text-current/40 font-black uppercase tracking-[0.3em] text-xs">Determines RAG parameters & historical voice</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-h-[45vh] overflow-y-auto pr-4 custom-scrollbar">
                {beliefs.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => setBelief(b.id)}
                    className={`p-8 rounded-[2rem] border transition-all relative group text-left h-full flex flex-col ${
                      belief === b.id 
                        ? 'bg-indigo-600 border-indigo-400 shadow-2xl shadow-indigo-500/30 -translate-y-2'
                        : 'bg-white/5 border-white/10 hover:border-white/30'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-4xl">{b.icon}</span>
                      {belief === b.id && <Check className="w-6 h-6 text-white" />}
                    </div>
                    <div className="space-y-2 mt-auto">
                      <h3 className={`font-black uppercase tracking-widest text-xs ${belief === b.id ? 'text-white' : 'text-current/80'}`}>{b.name}</h3>
                      <p className={`text-[10px] font-bold leading-relaxed ${belief === b.id ? 'text-indigo-100' : 'text-current/40'}`}>{b.description}</p>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              className="space-y-10"
            >
              <div className="text-center space-y-4">
                <h2 className="text-5xl font-black uppercase tracking-tighter italic text-white">Active Doctrine</h2>
                <p className="text-current/40 font-black uppercase tracking-[0.3em] text-xs">Specialized RAG context for methodology alignment</p>
              </div>
              <div className="space-y-4 max-h-[45vh] overflow-y-auto pr-4 custom-scrollbar">
                {DOCTRINES[belief].map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setDoctrine(d.id)}
                    className={`w-full p-8 rounded-[2rem] border text-left transition-all relative flex items-center gap-6 ${
                      doctrine === d.id 
                        ? 'bg-emerald-600 border-emerald-400 shadow-2xl shadow-emerald-500/30 -translate-y-1'
                        : 'bg-white/5 border-white/10 hover:border-white/30'
                    }`}
                  >
                    <div className={`p-4 rounded-2xl ${doctrine === d.id ? 'bg-white/20' : 'bg-white/5'}`}>
                      <BookOpen className={`w-6 h-6 ${doctrine === d.id ? 'text-white' : 'text-emerald-500'}`} />
                    </div>
                    <div className="flex-1 space-y-1">
                      <h3 className={`font-black uppercase tracking-widest text-xs ${doctrine === d.id ? 'text-white' : 'text-current/80'}`}>{d.name}</h3>
                      <p className={`text-[10px] font-bold leading-relaxed ${doctrine === d.id ? 'text-emerald-500/80' : 'text-current/40'}`}>{d.content}</p>
                    </div>
                    {doctrine === d.id && <Check className="w-6 h-6 text-white" />}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-16 flex justify-between items-center">
          <div className="flex gap-4">
            {[1, 2, 3].map((s) => (
              <div key={s} className={`h-1.5 rounded-full transition-all duration-500 ${step === s ? 'w-12 bg-indigo-500' : 'w-4 bg-white/10'}`} />
            ))}
          </div>
          <button
            onClick={handleNext}
            disabled={(step === 1 && !userName) || (step === 2 && belief === 'none') || (step === 3 && !doctrine)}
            className="bg-white text-black px-12 py-5 rounded-[2rem] font-black uppercase tracking-widest text-xs shadow-2xl shadow-white/10 active:scale-95 transition-all flex items-center gap-4 disabled:opacity-20 disabled:cursor-not-allowed group"
          >
            {step === 3 || (step === 2 && DOCTRINES[belief].length === 0) ? 'Enter Sanctuary' : 'Next Protocol'}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
