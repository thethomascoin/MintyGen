"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ConnectButton, useActiveAccount } from "thirdweb/react";
import { client, chain } from "@/lib/thirdweb";
import { Sparkles, Image as ImageIcon, Zap, UploadCloud, CreditCard } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const account = useActiveAccount();

  return (
    <main className="min-h-screen relative overflow-hidden flex flex-col items-center pt-20 pb-10">
      {/* Abstract Animated Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[120px] mix-blend-screen z-0 animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-secondary/20 blur-[120px] mix-blend-screen z-0 animate-pulse" style={{ animationDelay: "2s" }} />

      {/* Navbar */}
      <nav className="absolute top-0 w-full p-6 flex justify-between items-center z-50 glass border-b-0 border-white/5">
        <div className="text-2xl font-bold tracking-tighter flex items-center gap-2">
          <Sparkles className="text-secondary w-6 h-6" />
          <span className="text-gradient">MintyGen</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/premium" className="text-sm font-medium hover:text-accent transition-colors flex items-center gap-2">
            <Zap className="w-4 h-4" /> Premium
          </Link>
          <ConnectButton client={client} chain={chain} />
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 text-center mt-20 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 leading-tight">
            Create. <span className="text-gradient">Mint.</span><br />
            Zero Gas.
          </h1>
          <p className="text-lg md:text-2xl text-secondaryText mb-10 max-w-2xl mx-auto font-light">
            AI-driven PFP generation seamlessly integrated with SKALE's zero-gas architecture and decentralized storage.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link href="/generate">
            <button className="px-8 py-4 rounded-full bg-primary text-white font-bold text-lg hover:bg-primary/90 hover:scale-105 transition-all shadow-[0_0_20px_rgba(0,102,255,0.4)] flex items-center gap-2">
              <ImageIcon className="w-5 h-5" /> Start Generating
            </button>
          </Link>
          <Link href="/premium">
            <button className="px-8 py-4 rounded-full glass font-bold text-lg hover:bg-white/10 hover:scale-105 transition-all flex items-center gap-2 border border-white/10">
              <CreditCard className="w-5 h-5 text-accent" /> Upgrade to Premium
            </button>
          </Link>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="relative z-10 w-full max-w-6xl mx-auto px-6 mt-32 grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: <Sparkles className="w-8 h-8 text-primary" />, title: "AI Powered", desc: "State-of-the-art Stable Diffusion XL models craft unique traits." },
          { icon: <UploadCloud className="w-8 h-8 text-secondary" />, title: "Decentralized", desc: "Directly buffered and stored on SKALE filestorage." },
          { icon: <Zap className="w-8 h-8 text-accent" />, title: "Zero Gas Fees", desc: "Mint your creations seamlessly on SKALE Nebula without paying gas." },
        ].map((feature, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + idx * 0.1, duration: 0.5 }}
            className="glass-panel p-8 rounded-3xl flex flex-col items-start gap-4 hover:-translate-y-2 transition-transform duration-300"
          >
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
              {feature.icon}
            </div>
            <h3 className="text-xl font-bold text-white">{feature.title}</h3>
            <p className="text-secondaryText leading-relaxed">{feature.desc}</p>
          </motion.div>
        ))}
      </section>
    </main>
  );
}
