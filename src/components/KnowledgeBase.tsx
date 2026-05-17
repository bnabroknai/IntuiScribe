import { useState, useEffect } from 'react';
import { Search, Plus, FileText, Trash2, Book, Loader2, BookOpen } from 'lucide-react';
import { Document } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

export default function KnowledgeBase() {
  const [docs, setDocs] = useState<Document[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newDoc, setNewDoc] = useState({ title: '', content: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchDocs();
  }, []);

  const fetchDocs = async () => {
    try {
      const res = await fetch('/api/docs');
      const data = await res.json();
      setDocs(data);
    } catch (err) {
      console.error('Failed to fetch docs', err);
    }
  };

  const handleAdd = async () => {
    if (!newDoc.title || !newDoc.content) return;
    setIsLoading(true);
    try {
      await fetch('/api/docs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newDoc),
      });
      setNewDoc({ title: '', content: '' });
      setIsAdding(false);
      fetchDocs();
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    await fetch(`/api/docs?id=${id}`, { method: 'DELETE' });
    fetchDocs();
  };

  const filteredDocs = docs.filter(doc =>
    doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full max-w-6xl space-y-10">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="flex items-center gap-6">
          <div className="p-5 bg-amber-600 rounded-[2rem] shadow-xl shadow-amber-600/20 border border-amber-500/50">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 className="text-4xl font-black uppercase tracking-tighter text-current italic">Knowledge Base</h2>
            <p className="text-[10px] text-current/50 font-black uppercase tracking-[0.2em]">Personal RAG Memory & Documentation</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-current/30 group-focus-within:text-amber-500 transition-colors" />
            <input
              type="text"
              placeholder="Search memory..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 pr-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-sm font-medium outline-none focus:border-amber-500/50 focus:bg-white/10 transition-all w-64"
            />
          </div>
          <button
            onClick={() => setIsAdding(true)}
            className="p-4 bg-amber-600 hover:bg-amber-500 rounded-2xl shadow-xl shadow-amber-600/20 text-white transition-all active:scale-95 border border-amber-500"
          >
            <Plus className="w-6 h-6" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isAdding && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="p-10 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[3rem] shadow-2xl space-y-8"
          >
            <div className="flex items-center gap-4 mb-2">
              <div className="p-2 bg-amber-600/20 rounded-lg">
                <FileText className="w-5 h-5 text-amber-500" />
              </div>
              <h3 className="text-xl font-black uppercase tracking-tighter italic">Ingest New Knowledge</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-current/40 ml-1">Document Title</label>
                <input
                  type="text"
                  value={newDoc.title}
                  onChange={(e) => setNewDoc(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm font-medium outline-none focus:border-amber-500/50"
                  placeholder="E.g., Personal Reflection #1"
                />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-current/40 ml-1">Content Body</label>
                <textarea
                  value={newDoc.content}
                  onChange={(e) => setNewDoc(prev => ({ ...prev, content: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-[2rem] px-6 py-6 text-sm font-medium outline-none focus:border-amber-500/50 min-h-[150px] resize-none"
                  placeholder="Paste context, thoughts, or history here..."
                />
              </div>
            </div>
            <div className="flex justify-end gap-4 pt-4">
              <button
                onClick={() => setIsAdding(false)}
                className="px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest text-current/40 hover:text-current transition-colors"
              >
                Discard
              </button>
              <button
                onClick={handleAdd}
                disabled={isLoading}
                className="bg-amber-600 hover:bg-amber-500 px-10 py-4 rounded-2xl text-white font-black uppercase tracking-widest text-[10px] shadow-xl shadow-amber-600/20 active:scale-95 transition-all flex items-center gap-3"
              >
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
                Add to Database
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredDocs.length === 0 ? (
          <div className="col-span-full py-20 text-center flex flex-col items-center justify-center bg-white/5 border-2 border-dashed border-white/10 rounded-[3rem]">
            <Book className="w-16 h-16 mb-4 opacity-10" />
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-current/20">No knowledge records found</p>
          </div>
        ) : (
          filteredDocs.map((doc) => (
            <motion.div
              layout
              key={doc.id}
              className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-[2.5rem] shadow-xl group hover:border-amber-500/30 transition-all flex flex-col h-[300px]"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-white/5 rounded-xl border border-white/10 group-hover:bg-amber-500/10 group-hover:border-amber-500/20 transition-colors">
                  <FileText className="w-5 h-5 text-amber-500" />
                </div>
                <button
                  onClick={() => handleDelete(doc.id)}
                  className="p-2 text-current/20 hover:text-rose-500 transition-colors rounded-lg hover:bg-rose-500/10"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-1 space-y-3 overflow-hidden">
                <h3 className="font-black uppercase tracking-widest text-xs text-current/80">{doc.title}</h3>
                <p className="text-[11px] text-current/40 line-clamp-6 font-medium leading-relaxed italic">
                  {doc.content}
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-white/5 flex justify-between items-center">
                <span className="text-[8px] font-black text-current/20 uppercase tracking-[0.2em]">
                  ID: {doc.id.toString().padStart(4, '0')} // {new Date(doc.createdAt).toLocaleDateString()}
                </span>
                <button className="text-[9px] font-black uppercase tracking-widest text-amber-500 hover:text-amber-400 transition-colors">
                  Read Full
                </button>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
