import { useState, useRef } from 'react';
import { Activity, AudioLines, RefreshCw, ChevronUp, ChevronDown, AlertCircle, Zap } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';

export default function VibeVizTab() {
  const [emotions] = useState({ Joy: 0.8, Neutral: 0.5, Sad: 0.2, Angry: 0.1 });
  const [vibeHistory] = useState([
    { time: Date.now() - 5000, score: 0.6 },
    { time: Date.now() - 4000, score: 0.7 },
    { time: Date.now() - 3000, score: 0.65 },
    { time: Date.now() - 2000, score: 0.8 },
    { time: Date.now() - 1000, score: 0.85 },
  ]);
  const [isRecording, setIsRecording] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [geminiAnalysis, setGeminiAnalysis] = useState<any>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [timeWindow, setTimeWindow] = useState(30);

  const toggleRecording = () => setIsRecording(!isRecording);
  const analyzeWithGemini = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setGeminiAnalysis({
        summary: "The emotional landscape is shifting towards sustained positivity, with high engagement and minimal cognitive friction detected.",
        details: "Joy: 85%\nNeutral: 10%\nResilience: High\n\nDeep learning analysis suggests user is responsive to current therapeutic voice."
      });
      setIsAnalyzing(false);
    }, 1500);
  };

  return (
    <div className="w-full max-w-6xl space-y-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Camera Placeholder */}
        <div className="relative group">
          <div className="aspect-video bg-white/5 backdrop-blur-3xl rounded-[3rem] border border-white/10 overflow-hidden shadow-2xl flex items-center justify-center relative">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-transparent" />
            <Activity className="w-20 h-20 text-indigo-500/20 animate-pulse" />
            <div className="absolute top-8 left-8 flex items-center gap-3 bg-black/40 backdrop-blur-xl px-4 py-2 rounded-2xl border border-white/10">
              <div className="w-2 h-2 bg-rose-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-widest text-white">Live Input Required</span>
            </div>
          </div>
        </div>

        {/* Real-time Metrics */}
        <div className="bg-white/5 backdrop-blur-2xl rounded-[3rem] border border-white/10 p-10 shadow-2xl flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-black uppercase italic tracking-tighter text-current mb-8 flex items-center gap-3">
              <AudioLines className="w-6 h-6 text-rose-500" />
              Emotional Mesh
            </h3>
            <div className="space-y-8">
              <MetricBar label="Joy & Radiance" value={emotions.Joy} color="bg-emerald-500" />
              <MetricBar label="Equilibrium" value={emotions.Neutral} color="bg-indigo-500" />
              <MetricBar label="Melancholy" value={emotions.Sad} color="bg-blue-500" />
              <MetricBar label="Friction" value={emotions.Angry} color="bg-rose-500" />
            </div>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="bg-white/5 backdrop-blur-2xl border border-white/10 p-10 rounded-[3rem] shadow-2xl">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-xl font-black uppercase italic flex items-center gap-3 text-current">
            <div className="w-3 h-3 bg-emerald-500 rounded-full shadow-lg shadow-emerald-500/50" />
            Vibe History
          </h2>
          <select
            value={timeWindow}
            onChange={(e) => setTimeWindow(Number(e.target.value))}
            className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-[10px] font-black uppercase tracking-widest outline-none cursor-pointer focus:bg-white/10 transition-all text-current/60"
          >
            <option value={15}>15s Window</option>
            <option value={30}>30s Window</option>
            <option value={60}>1m Window</option>
          </select>
        </div>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={vibeHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.05} vertical={false} />
              <XAxis 
                dataKey="time" 
                stroke="currentColor"
                opacity={0.3}
                tick={{ fontSize: 10, fontWeight: 900 }}
                tickFormatter={(val) => new Date(val).toLocaleTimeString([], { second: '2-digit' })}
                axisLine={false}
                tickLine={false}
              />
              <YAxis 
                domain={[0, 1]} 
                stroke="currentColor"
                opacity={0.3}
                tick={{ fontSize: 10, fontWeight: 900 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '20px', fontSize: '10px', fontWeight: '900' }}
              />
              <Line 
                type="monotone" 
                dataKey="score" 
                stroke="#10b981"
                strokeWidth={5}
                dot={{ r: 6, fill: '#10b981', strokeWidth: 4, stroke: 'white' }}
                activeDot={{ r: 8, strokeWidth: 0 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Analysis Panel */}
      <div className="bg-indigo-600/10 backdrop-blur-2xl border border-indigo-500/20 p-10 rounded-[3rem] shadow-2xl">
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="w-full lg:w-1/3 space-y-6">
            <h2 className="text-xl font-black uppercase italic text-indigo-400 flex items-center gap-3">
              AI Insight
              <Zap className="w-5 h-5" />
            </h2>

            <div className="space-y-4">
              <button
                onClick={toggleRecording}
                className={`w-full border px-6 py-4 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] transition-all flex items-center justify-center gap-3 ${
                  isRecording
                    ? 'bg-rose-500 border-rose-400 text-white shadow-xl shadow-rose-500/20'
                    : 'bg-emerald-600 border-emerald-500 text-white shadow-xl shadow-emerald-500/20'
                }`}
              >
                {isRecording ? <RefreshCw className="w-4 h-4 animate-spin" /> : <div className="w-2 h-2 bg-white rounded-full animate-pulse" />}
                {isRecording ? 'Capturing...' : 'Start Session'}
              </button>

              <button
                onClick={analyzeWithGemini}
                disabled={isAnalyzing}
                className="w-full bg-white/5 hover:bg-white/10 border border-white/10 px-6 py-4 rounded-2xl font-black text-current uppercase tracking-[0.2em] text-[10px] transition-all disabled:opacity-50 flex items-center justify-center gap-3"
              >
                {isAnalyzing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Activity className="w-4 h-4" />}
                Generate Report
              </button>
            </div>
          </div>

          <div className="flex-1">
            {geminiAnalysis ? (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="bg-white/5 border border-white/10 p-8 rounded-[2rem] shadow-inner">
                  <p className="text-xl font-medium leading-relaxed italic text-current/90">
                    "{geminiAnalysis.summary}"
                  </p>
                </div>

                <div>
                  <button
                    onClick={() => setShowDetails(!showDetails)}
                    className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400 hover:text-indigo-300 transition-colors mb-4"
                  >
                    {showDetails ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    Technical Breakdown
                  </button>

                  <AnimatePresence>
                    {showDetails && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="p-6 bg-black/20 rounded-2xl border border-white/5 text-[10px] font-mono leading-relaxed text-current/60 whitespace-pre-wrap">
                          {geminiAnalysis.details}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ) : (
              <div className="h-full min-h-[200px] bg-white/5 border-2 border-dashed border-white/10 rounded-[2rem] flex flex-col items-center justify-center text-center p-10 text-current/30">
                <AlertCircle className="w-12 h-12 mb-4 opacity-20" />
                <p className="text-[10px] font-black uppercase tracking-[0.2em] max-w-[200px]">
                  Capture a segment to enable AI behavioral analysis
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricBar({ label, value, color }: { label: string, value: number, color: string }) {
  const percent = Math.round(value * 100);
  return (
    <div className="space-y-3">
      <div className="flex justify-between items-end">
        <span className="text-[10px] font-black uppercase tracking-widest text-current/60">{label}</span>
        <span className="text-xs font-black text-current">{percent}%</span>
      </div>
      <div className="h-3 w-full bg-white/5 rounded-full border border-white/5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={`h-full ${color} shadow-lg shadow-current/20`}
        />
      </div>
    </div>
  );
}
