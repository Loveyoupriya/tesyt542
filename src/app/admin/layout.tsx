"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { motion } from "framer-motion";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { data: session } = useSession();

  if (pathname === "/admin/login") return <>{children}</>;

  const navItems = [
    { label: "Dashboard", href: "/admin", icon: "📊" },
    { label: "Articles", href: "/admin/articles", icon: "📝" },
    { label: "AI Tools", href: "/admin/ai-tools", icon: "🤖" },
    { label: "New Article", href: "/admin/articles/new", icon: "➕" },
  ];

  return (
    <div className="flex min-h-screen bg-[var(--color-surface)]">
      {}
      <aside className="w-64 border-r border-[var(--color-border)] hidden lg:flex flex-col fixed inset-y-0 p-6 bg-[var(--color-surface-secondary)] z-20">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] flex items-center justify-center">
            <span className="text-white font-bold text-sm">N</span>
          </div>
          <span className="font-bold text-lg">Adminflow</span>
        </div>

        <nav className="flex-1 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive
                    ? "bg-[var(--color-primary)]/10 text-[var(--color-primary-light)] border border-[var(--color-primary)]/20 shadow-lg shadow-[var(--color-primary)]/5"
                    : "text-[var(--color-text-secondary)] hover:bg-white/5 hover:text-[var(--color-text-primary)]"
                }`}
              >
                <span>{item.icon}</span>
                <span className="font-medium text-sm">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="pt-6 border-t border-[var(--color-border)] px-2">
          <div className="flex items-center gap-3 mb-4">
             <div className="w-8 h-8 rounded-full bg-[var(--color-surface-tertiary)] flex items-center justify-center text-xs font-bold text-[var(--color-primary)]">
                {session?.user?.name?.[0] || 'A'}
             </div>
             <div className="min-w-0">
               <p className="text-sm font-semibold truncate">{session?.user?.name}</p>
               <p className="text-[10px] text-[var(--color-text-muted)] truncate">{session?.user?.email}</p>
             </div>
          </div>
          <button
            onClick={() => signOut()}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-red-400 hover:bg-red-400/10 transition-all font-medium"
          >
            <span>🚪</span>
            Sign Out
          </button>
        </div>
      </aside>

      {}
      <main className="flex-1 lg:ml-64 p-4 md:p-8 lg:p-12">
        {children}
      </main>
    </div>
  );
}
