"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

interface Stats {
  totalArticles: number;
  publishedArticles: number;
  draftArticles: number;
  totalViews: number;
  totalLikes: number;
  totalTools: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch("/api/analytics");
        const data = await res.json();
        setStats(data);
      } catch (err) {
        console.error("Failed to fetch dashboard stats", err);
      }
      setLoading(false);
    }
    fetchStats();
  }, []);

  const statCards = stats ? [
    { label: "Total Articles", value: stats.totalArticles, icon: "📝", color: "from-blue-500/20 to-indigo-500/20" },
    { label: "Published", value: stats.publishedArticles, icon: "✅", color: "from-green-500/20 to-emerald-500/20" },
    { label: "Total Views", value: stats.totalViews.toLocaleString(), icon: "👁️", color: "from-purple-500/20 to-pink-500/20" },
    { label: "Total Likes", value: stats.totalLikes.toLocaleString(), icon: "❤️", color: "from-red-500/20 to-orange-500/20" },
  ] : [];

  return (
    <div className="space-y-10">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
          <p className="text-[var(--color-text-muted)] mt-1">Monitor your platform's performance and analytics.</p>
        </div>
        <div className="flex items-center gap-3">
            <button 
                onClick={async () => {
                    if (confirm("Update all trending scores now?")) {
                        await fetch("/api/trending", { method: "POST" });
                        alert("Scores updated!");
                    }
                }}
                className="px-4 py-2 text-sm font-medium bg-white/5 border border-[var(--color-border)] rounded-xl hover:bg-white/10 transition-all"
            >
                🔄 Refresh Trending
            </button>
            <Link 
                href="/admin/articles/new"
                className="px-4 py-2 text-sm font-bold bg-[var(--color-primary)] text-white rounded-xl hover:bg-[var(--color-primary-dark)] transition-all shadow-lg shadow-[var(--color-primary)]/10"
            >
                ➕ New Article
            </Link>
        </div>
      </header>

      {}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {loading ? (
          [...Array(4)].map((_, i) => (
            <div key={i} className="h-32 rounded-3xl bg-white/5 animate-pulse" />
          ))
        ) : (
          statCards.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`p-6 rounded-3xl border border-white/5 bg-gradient-to-br ${stat.color} relative overflow-hidden group hover:scale-[1.02] transition-transform`}
            >
              <div className="relative z-10">
                <p className="text-sm font-medium text-[var(--color-text-secondary)]">{stat.label}</p>
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="text-3xl font-black">{stat.value}</span>
                </div>
              </div>
              <span className="absolute top-4 right-6 text-2xl group-hover:scale-125 transition-transform">{stat.icon}</span>
            </motion.div>
          ))
        )}
      </div>

      {}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass p-8 rounded-3xl space-y-6">
          <h2 className="text-xl font-bold">Content Management</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link href="/admin/articles" className="p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-all border border-white/5 group">
                <span className="block text-lg mb-1">📝</span>
                <span className="block font-bold">Manage Articles</span>
                <span className="text-xs text-[var(--color-text-muted)]">Edit, delete or publish articles</span>
            </Link>
            <Link href="/admin/ai-tools" className="p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-all border border-white/5 group">
                <span className="block text-lg mb-1">🤖</span>
                <span className="block font-bold">AI Tools Directory</span>
                <span className="text-xs text-[var(--color-text-muted)]">Add or remove featured tools</span>
            </Link>
          </div>
        </div>

        <div className="glass p-8 rounded-3xl space-y-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            Trending Algorithm <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-normal">Active</span>
          </h2>
          <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    Trending scores are calculated using:
                </p>
                <ul className="mt-3 space-y-2 text-sm font-medium">
                    <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                        40% Views weight
                    </li>
                    <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-pink-500" />
                        30% Likes weight
                    </li>
                    <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                        30% Recency bonus
                    </li>
                </ul>
              </div>
          </div>
        </div>
      </div>
    </div>
  );
}
