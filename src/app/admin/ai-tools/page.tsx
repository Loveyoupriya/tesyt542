"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface AITool {
  _id: string;
  name: string;
  description: string;
  category: string;
  logo: string;
  link: string;
}

export default function AdminAITools() {
  const [tools, setTools] = useState<AITool[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [newTool, setNewTool] = useState({ name: "", description: "", category: "writing", logo: "", link: "" });

  const fetchTools = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/ai-tools");
      const data = await res.json();
      setTools(data.tools || []);
    } catch (err) {
      console.error("Failed to fetch tools", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchTools();
  }, []);

  const handleAddTool = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/ai-tools", {
        method: "POST",
        body: JSON.stringify(newTool),
        headers: { "Content-Type": "application/json" },
      });
      if (res.ok) {
        setShowForm(false);
        setNewTool({ name: "", description: "", category: "writing", logo: "", link: "" });
        fetchTools();
      }
    } catch (err) {
      alert("Failed to add tool");
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">AI Tools Directory</h1>
          <p className="text-[var(--color-text-muted)] mt-1">
            Curate and manage the tools recommended on your platform.
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-6 py-3 bg-[var(--color-primary)] text-white font-bold rounded-xl hover:bg-[var(--color-primary-dark)] transition-all shadow-lg shadow-[var(--color-primary)]/20"
        >
          {showForm ? "Cancel" : "➕ Add New Tool"}
        </button>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="glass p-8 rounded-3xl border border-white/5 space-y-6 mb-8">
              <h2 className="text-xl font-bold font-serif">Add New AI Tool</h2>
              <form onSubmit={handleAddTool} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">Tool Name</label>
                  <input
                    type="text"
                    required
                    value={newTool.name}
                    onChange={(e) => setNewTool({ ...newTool, name: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-[var(--color-border)] rounded-xl text-sm focus:outline-none focus:border-[var(--color-primary)] transition-all"
                    placeholder="e.g. ChatGPT"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">Website Link</label>
                  <input
                    type="url"
                    required
                    value={newTool.link}
                    onChange={(e) => setNewTool({ ...newTool, link: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-[var(--color-border)] rounded-xl text-sm focus:outline-none focus:border-[var(--color-primary)] transition-all"
                    placeholder="https://chat.openai.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">Category</label>
                  <select
                    value={newTool.category}
                    onChange={(e) => setNewTool({ ...newTool, category: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-[var(--color-border)] rounded-xl text-sm focus:outline-none focus:border-[var(--color-primary)] transition-all appearance-none"
                  >
                    {["writing", "image generation", "video", "coding", "productivity", "other"].map((cat) => (
                      <option key={cat} value={cat} className="bg-[var(--color-surface-secondary)]">{cat}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">Logo URL</label>
                  <input
                    type="url"
                    value={newTool.logo}
                    onChange={(e) => setNewTool({ ...newTool, logo: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-[var(--color-border)] rounded-xl text-sm focus:outline-none focus:border-[var(--color-primary)] transition-all"
                    placeholder="https://example.com/logo.png"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">Description</label>
                  <textarea
                    required
                    value={newTool.description}
                    onChange={(e) => setNewTool({ ...newTool, description: e.target.value })}
                    className="w-full h-24 px-4 py-3 bg-white/5 border border-[var(--color-border)] rounded-xl text-sm focus:outline-none focus:border-[var(--color-primary)] transition-all resize-none"
                    placeholder="What does this tool do?"
                  />
                </div>
                <div className="md:col-span-2 flex justify-end">
                  <button
                    type="submit"
                    className="px-8 py-3 bg-[var(--color-primary)] text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-[var(--color-primary)]/20"
                  >
                    ✨ Add To Directory
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="glass rounded-3xl border border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/5 bg-white/5 font-semibold">
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Tool</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Category</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {loading ? (
                [...Array(5)].map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td colSpan={3} className="px-6 py-8"><div className="h-4 bg-white/5 rounded" /></td>
                  </tr>
                ))
              ) : (
                tools.map((tool) => (
                  <tr key={tool._id} className="hover:bg-white/5 transition-colors group">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                         <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center p-1 border border-white/10 flex-shrink-0">
                            {tool.logo ? (
                                <img src={tool.logo} alt="" className="object-contain w-full h-full" />
                            ) : (
                                <span className="font-bold text-[var(--color-primary)] text-xs">{tool.name[0]}</span>
                            )}
                         </div>
                         <div>
                            <p className="font-bold text-sm tracking-tight group-hover:text-[var(--color-primary-light)] transition-colors">{tool.name}</p>
                            <a href={tool.link} target="_blank" className="text-[10px] text-[var(--color-text-muted)] hover:underline truncate inline-block">Visit Website</a>
                         </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-widest rounded-md bg-[var(--color-surface-tertiary)] text-[var(--color-text-secondary)] border border-white/5">
                        {tool.category}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <p className="text-xs text-[var(--color-text-secondary)] line-clamp-1 max-w-md">{tool.description}</p>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
