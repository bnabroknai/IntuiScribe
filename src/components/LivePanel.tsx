import { Activity, TrendingUp, Users, Zap, Lock, BarChart3, PieChart as PieChartIcon, Calendar } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Cell, Pie } from 'recharts';
import { motion } from 'framer-motion';

const MOCK_DATA = [
  { time: '00:00', vibe: 0.4, engagement: 0.6 },
  { time: '05:00', vibe: 0.6, engagement: 0.7 },
  { time: '10:00', vibe: 0.5, engagement: 0.8 },
  { time: '15:00', vibe: 0.8, engagement: 0.9 },
  { time: '20:00', vibe: 0.7, engagement: 0.85 },
  { time: '25:00', vibe: 0.9, engagement: 0.95 },
];

const EMOTION_DISTRIBUTION = [
  { name: 'Joy', value: 400, color: '#10b981' },
  { name: 'Neutral', value: 300, color: '#6366f1' },
  { name: 'Sadness', value: 100, color: '#3b82f6' },
  { name: 'Anger', value: 50, color: '#ef4444' },
];

export default function LivePanel({ tier }: { tier: 'free' | 'paid' }) {
  if (tier === 'free') {
    return (
      <div className="w-full max-w-4xl p-16 border border-white/10 rounded-[3rem] bg-white/5 backdrop-blur-2xl flex flex-col items-center justify-center text-center space-y-8 shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-transparent pointer-events-none" />
        <div className="p-8 bg-amber-500 rounded-[2rem] shadow-2xl shadow-amber-500/20 border border-amber-400/50">
          <Lock className="w-16 h-16 text-black" />
        </div>
        <div className="space-y-4">
          <h2 className="text-4xl font-black uppercase tracking-tighter text-white italic">Premium Analytics Locked</h2>
          <p className="text-current/60 font-bold uppercase tracking-widest text-[10px] max-w-md leading-relaxed">
            Unlock the Live Panel to access deep emotional insights, historical trends, and advanced RAG memory management.
          </p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-500 border border-indigo-400 px-12 py-5 rounded-2xl font-black text-white shadow-2xl shadow-indigo-500/30 transition-all active:scale-95 uppercase text-xs flex items-center gap-3">
          <Zap className="w-5 h-5 text-amber-300" /> Upgrade to Pro
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl space-y-10 animate-in fade-in duration-700">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <div className="p-5 bg-amber-500 rounded-3xl shadow-xl shadow-amber-500/20 border border-amber-400/50">
            <Activity className="w-8 h-8 text-black" />
          </div>
          <div>
            <h2 className="text-4xl font-black uppercase tracking-tighter text-amber-500 italic">Live Panel</h2>
            <p className="text-[10px] text-current/50 font-black uppercase tracking-[0.2em]">Advanced Emotional Intelligence Dashboard</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4 bg-white/5 p-2 rounded-2xl border border-white/10 backdrop-blur-md">
          <div className="flex items-center gap-3 px-5 py-2.5 bg-white/5 rounded-xl border border-white/10">
            <Calendar className="w-4 h-4 text-indigo-400" />
            <span className="text-[10px] font-black uppercase tracking-widest opacity-80">Last 30 Days</span>
          </div>
          <button className="p-2.5 hover:bg-white/10 rounded-xl transition-colors text-current/60">
            <BarChart3 className="w-5 h-5" />
          </button>
          <button className="p-2.5 hover:bg-white/10 rounded-xl transition-colors text-current/60">
            <PieChartIcon className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { label: 'Avg Vibe', value: '84%', trend: '+12%', icon: TrendingUp, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
          { label: 'Engagement', value: '92%', trend: '+5%', icon: Users, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
          { label: 'Sessions', value: '24', trend: '+2', icon: Activity, color: 'text-amber-400', bg: 'bg-amber-500/10' },
          { label: 'Insights', value: '156', trend: '+42', icon: Zap, color: 'text-rose-400', bg: 'bg-rose-500/10' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 shadow-xl hover:border-indigo-500/50 transition-all group hover:-translate-y-1"
          >
            <div className="flex items-start justify-between mb-6">
              <div className={`p-4 rounded-2xl ${stat.bg} border border-${stat.color.split('-')[1]}-500/20 group-hover:scale-110 transition-transform ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-black bg-emerald-500/20 text-emerald-400 px-3 py-1.5 rounded-xl border border-emerald-500/30">
                {stat.trend}
              </span>
            </div>
            <p className="text-[10px] font-black uppercase tracking-widest text-current/40 mb-2">{stat.label}</p>
            <h4 className="text-4xl font-black text-current italic tracking-tighter">{stat.value}</h4>
          </motion.div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[3rem] p-10 shadow-2xl">
          <div className="flex items-center justify-between mb-10">
            <h3 className="font-black uppercase tracking-widest text-xs text-current/80 flex items-center gap-3">
              <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />
              Vibe vs Engagement Trend
            </h3>
            <div className="flex gap-6">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-indigo-500 shadow-lg shadow-indigo-500/50" />
                <span className="text-[10px] font-black text-current/40 uppercase tracking-widest">Vibe</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/50" />
                <span className="text-[10px] font-black text-current/40 uppercase tracking-widest">Engagement</span>
              </div>
            </div>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_DATA}>
                <defs>
                  <linearGradient id="colorVibe" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorEng" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.05} vertical={false} />
                <XAxis dataKey="time" stroke="currentColor" opacity={0.3} fontSize={10} fontWeight="900" axisLine={false} tickLine={false} />
                <YAxis stroke="currentColor" opacity={0.3} fontSize={10} fontWeight="900" axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '20px', fontSize: '10px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '0.1em' }}
                />
                <Area type="monotone" dataKey="vibe" stroke="#6366f1" strokeWidth={5} fillOpacity={1} fill="url(#colorVibe)" />
                <Area type="monotone" dataKey="engagement" stroke="#10b981" strokeWidth={5} fillOpacity={1} fill="url(#colorEng)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[3rem] p-10 shadow-2xl flex flex-col">
          <h3 className="font-black uppercase tracking-widest text-xs text-current/80 mb-10">Emotion Distribution</h3>
          <div className="flex-1 flex items-center justify-center">
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={EMOTION_DISTRIBUTION}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={100}
                  paddingAngle={10}
                  dataKey="value"
                >
                  {EMOTION_DISTRIBUTION.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '20px', fontSize: '10px', fontWeight: '900' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-6 mt-10">
            {EMOTION_DISTRIBUTION.map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full shadow-lg" style={{ backgroundColor: item.color, boxShadow: `0 0 10px ${item.color}40` }} />
                <span className="text-[10px] font-black text-current/40 uppercase tracking-widest">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
