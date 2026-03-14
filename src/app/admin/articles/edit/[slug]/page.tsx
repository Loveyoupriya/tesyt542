"use client";

import { useState, useRef, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function EditArticle({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    content: "",
    category: "Technology",
    author: "Editorial Team",
    coverImage: "",
    published: false,
    tags: "",
  });

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const res = await fetch(`/api/articles/${slug}`);
        const data = await res.json();
        if (data) {
          setFormData({
            title: data.title || "",
            description: data.description || "",
            content: data.content || "",
            category: data.category || "Technology",
            author: data.author || "Editorial Team",
            coverImage: data.coverImage || "",
            published: data.published || false,
            tags: data.tags ? data.tags.join(", ") : "",
          });
        }
      } catch (err) {
        console.error("Failed to fetch article", err);
      } finally {
        setFetching(false);
      }
    };
    fetchArticle();
  }, [slug]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const data = new FormData();
    data.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: data,
      });
      const result = await res.json();
      if (result.url) {
        setFormData({ ...formData, coverImage: result.url });
      }
    } catch (err) {
      alert("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const tagsArray = formData.tags.split(",").map(t => t.trim()).filter(t => t !== "");

    try {
      const res = await fetch(`/api/articles/${slug}`, {
        method: "PUT",
        body: JSON.stringify({
          ...formData,
          tags: tagsArray,
        }),
        headers: { "Content-Type": "application/json" },
      });
      
      if (res.ok) {
        router.push("/admin/articles");
      } else {
        const error = await res.json();
        alert(error.error || "Failed to update article");
      }
    } catch (error) {
      alert("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return (
    <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-12 h-12 border-4 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto space-y-10">
      <header className="flex items-center justify-between border-b border-white/5 pb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-serif">Edit Story</h1>
          <p className="text-[var(--color-text-muted)] mt-1">Refine your content and update your audience.</p>
        </div>
        <div className="flex gap-4">
           <button 
                onClick={() => router.back()}
                className="px-6 py-2.5 rounded-xl border border-white/5 hover:bg-white/5 transition-all text-sm font-medium"
            >
                Cancel
            </button>
            <button 
                onClick={handleSubmit}
                disabled={loading}
                className="px-8 py-2.5 rounded-xl bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-dark)] transition-all text-sm font-bold shadow-lg shadow-[var(--color-primary)]/20 disabled:opacity-50"
            >
                {loading ? "Saving..." : "Update Article"}
            </button>
        </div>
      </header>

      <form className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {}
        <div className="lg:col-span-2 space-y-8">
          <div className="space-y-6">
             <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Article Title..."
                className="w-full text-4xl lg:text-5xl font-black bg-transparent border-none focus:ring-0 placeholder:text-[var(--color-text-muted)] tracking-tight leading-tight"
                required
            />
            
            <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Give a brief summary of the article..."
                className="w-full text-xl bg-transparent border-none focus:ring-0 placeholder:text-[var(--color-text-muted)]/50 resize-none h-24 italic"
                required
            />

            <div className="h-px bg-white/5" />

            <div className="space-y-4">
               <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-text-muted)]">Content Body</p>
               <textarea
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    placeholder="Write your story here... Use ## for headers."
                    className="w-full min-h-[500px] bg-white/5 border border-white/5 rounded-2xl p-6 text-lg leading-relaxed placeholder:text-[var(--color-text-muted)]/30 focus:border-[var(--color-primary)]/50 transition-all outline-none"
                    required
                />
            </div>
          </div>
        </div>

        {}
        <div className="space-y-8">
            <div className="glass p-6 rounded-3xl border border-white/5 space-y-6">
                <h3 className="font-bold text-lg">Settings</h3>
                
                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-bold uppercase tracking-widest text-[var(--color-text-muted)] mb-2">Category</label>
                        <select 
                            value={formData.category}
                            onChange={(e) => setFormData({...formData, category: e.target.value})}
                            className="w-full px-4 py-2.5 bg-white/5 border border-white/5 rounded-xl text-sm focus:border-[var(--color-primary)] outline-none appearance-none"
                        >
                            {["Technology", "Design", "Business", "Lifestyle", "AI", "Development"].map(c => (
                                <option key={c} value={c} className="bg-[var(--color-surface-secondary)]">{c}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-xs font-bold uppercase tracking-widest text-[var(--color-text-muted)] mb-2">Author</label>
                        <input 
                            type="text"
                            value={formData.author}
                            onChange={(e) => setFormData({...formData, author: e.target.value})}
                            className="w-full px-4 py-2.5 bg-white/5 border border-white/5 rounded-xl text-sm focus:border-[var(--color-primary)] outline-none"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold uppercase tracking-widest text-[var(--color-text-muted)] mb-2">Tags (Comma separated)</label>
                        <input 
                            type="text"
                            value={formData.tags}
                            onChange={(e) => setFormData({...formData, tags: e.target.value})}
                            placeholder="AI, NextJS, Future..."
                            className="w-full px-4 py-2.5 bg-white/5 border border-white/5 rounded-xl text-sm focus:border-[var(--color-primary)] outline-none"
                        />
                    </div>

                    <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                        <span className="text-sm font-medium">Published</span>
                        <button
                            type="button"
                            onClick={() => setFormData({...formData, published: !formData.published})}
                            className={`w-10 h-6 rounded-full transition-all relative ${formData.published ? 'bg-emerald-500' : 'bg-white/10'}`}
                        >
                            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${formData.published ? 'left-5' : 'left-1'}`} />
                        </button>
                    </div>
                </div>
            </div>

            <div className="glass p-6 rounded-3xl border border-white/5 space-y-4">
                <h3 className="font-bold text-lg">Cover Image</h3>
                <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="relative aspect-video rounded-2xl border-2 border-dashed border-white/10 hover:border-[var(--color-primary)]/40 transition-all cursor-pointer overflow-hidden flex items-center justify-center bg-white/5"
                >
                    {formData.coverImage ? (
                        <img src={formData.coverImage} className="w-full h-full object-cover" alt="Preview" />
                    ) : (
                        <div className="text-center p-4">
                            <span className="text-2xl mb-2 block">🖼️</span>
                            <p className="text-xs font-medium text-[var(--color-text-muted)]">
                                {uploading ? "Uploading..." : "Click to upload cover image"}
                            </p>
                        </div>
                    )}
                    <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleFileUpload} 
                        className="hidden" 
                        accept="image/*"
                    />
                </div>
            </div>
        </div>
      </form>
    </div>
  );
}
