"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles, LayoutDashboard, PlusCircle, Settings } from "lucide-react";
import { ReactNode } from "react";
import { ConnectButton } from "thirdweb/react";
import { client, chain } from "@/lib/thirdweb";

export function AppLayout({ children, title }: { children: ReactNode; title?: string }) {
  const pathname = usePathname();

  return (
    <div className="relative min-h-screen bg-[var(--background)] flex flex-col pb-24">
      <header className="sticky top-0 w-full p-4 md:px-6 flex justify-between items-center z-50 bg-[var(--background)]/80 backdrop-blur-md border-b border-[var(--divider)]">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[var(--primary)] text-white rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-wide hidden md:block">MintyGen</span>
          </Link>
          {title && (
            <>
              <div className="hidden md:block w-px h-6 bg-[var(--divider)] mx-2"></div>
              <span className="font-semibold text-lg">{title}</span>
            </>
          )}
        </div>
        
        <div className="flex items-center gap-4">
          <ConnectButton 
            client={client} 
            chain={chain}
            appMetadata={{
              name: "MintyGen",
              description: "AI-driven NFT Generation App",
            }}
          />
        </div>
      </header>
      
      <main className="flex-1 flex flex-col">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full bg-[var(--surface)] border-t border-[var(--divider)] pb-safe pt-2 px-6 z-50">
        <div className="max-w-md mx-auto flex justify-between items-center h-16">
          <Link href="/dashboard" className={`flex flex-col items-center gap-1 ${pathname === '/dashboard' ? 'text-[var(--primary)]' : 'text-[var(--secondary-text)]'}`}>
            <LayoutDashboard className="w-6 h-6" />
            <span className="text-[10px] font-bold">Collection</span>
          </Link>

          <Link href="/generate" className="relative -top-5">
            <div className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg ${pathname === '/generate' ? 'bg-[var(--secondary)] text-white shadow-pink-500/30' : 'bg-[var(--primary)] text-white shadow-blue-500/30'} transition-colors`}>
              <PlusCircle className="w-8 h-8" />
            </div>
          </Link>

          <Link href="/settings" className={`flex flex-col items-center gap-1 ${pathname === '/settings' ? 'text-[var(--primary)]' : 'text-[var(--secondary-text)]'}`}>
            <Settings className="w-6 h-6" />
            <span className="text-[10px] font-bold">Settings</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}
