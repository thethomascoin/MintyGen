"use client";

import { useState, useEffect } from "react";
import { AppLayout } from "@/components/AppLayout";
import { useActiveAccount, useActiveWallet, useDisconnect } from "thirdweb/react";
import { User, Settings, Sparkles, Rocket, Shield, Bell, Moon, Smartphone, LogOut, BookOpen, Download } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SettingsPage() {
  const account = useActiveAccount();
  const wallet = useActiveWallet();
  const { disconnect } = useDisconnect();
  const router = useRouter();

  const [isPremium, setIsPremium] = useState(false);
  const [settings, setSettings] = useState({
    highQualityEngine: true,
    autoMint: false,
    loreEngine: true, // New unique feature
    securityBiometric: false,
    notifications: true,
    darkMode: true,
    hapticFeedback: true,
  });

  useEffect(() => {
    // Check premium status
    const premiumStatus = localStorage.getItem("mintygen_premium");
    if (premiumStatus === "true") {
      setIsPremium(true);
    }

    // Load saved settings
    const savedSettings = localStorage.getItem("mintygen_settings");
    if (savedSettings) {
      try {
        setSettings({ ...settings, ...JSON.parse(savedSettings) });
      } catch (e) {
        console.error("Failed to parse settings", e);
      }
    }
  }, []);

  const toggleSetting = (key: keyof typeof settings) => {
    const newSettings = { ...settings, [key]: !settings[key] };
    setSettings(newSettings);
    localStorage.setItem("mintygen_settings", JSON.stringify(newSettings));
  };

  const handleSignOut = () => {
    if (wallet) {
      disconnect(wallet);
    }
    router.push("/");
  };

  const exportCollection = () => {
    // In a real app, we'd fetch from contract. Here we mock export for the demo.
    const data = {
      address: account?.address,
      exportedAt: new Date().toISOString(),
      network: "SKALE Nebula",
      platform: "MintyGen"
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `mintygen_backup_${account?.address?.substring(0,6) || "guest"}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const ToggleSwitch = ({ checked }: { checked: boolean }) => (
    <div className={`w-12 h-6 rounded-full relative transition-colors ${checked ? "bg-[var(--primary)]" : "bg-[var(--divider)]"}`}>
      <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${checked ? "right-1" : "left-1"}`}></div>
    </div>
  );

  return (
    <AppLayout title="Profile & Settings">
      <div className="p-6 max-w-3xl mx-auto w-full mt-4">
        
        {/* Profile Card */}
        <div className="bg-[var(--surface)] border border-[var(--divider)] rounded-3xl p-6 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center border-2 ${isPremium ? "bg-[var(--accent)]/20 border-[var(--accent)]" : "bg-[var(--primary)]/20 border-[var(--primary)]"}`}>
              <User className={`w-8 h-8 ${isPremium ? "text-[var(--accent)]" : "text-[var(--primary)]"}`} />
            </div>
            <div>
              <h2 className="text-xl font-bold">
                {account ? `${account.address.substring(0,6)}...${account.address.substring(account.address.length-4)}` : 'Not Connected'}
              </h2>
              <p className="text-[var(--secondary-text)] text-sm mt-1">
                {isPremium ? "Premium Member" : "Free Tier"}
              </p>
            </div>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <button onClick={exportCollection} className="flex-1 md:flex-none bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold px-4 py-2 rounded-full text-sm transition-colors flex items-center justify-center gap-2">
              <Download className="w-4 h-4" /> Backup
            </button>
            {!isPremium && (
              <Link href="/premium" className="flex-1 md:flex-none">
                <button className="w-full bg-[var(--accent)] text-black font-bold px-4 py-2 rounded-full text-sm hover:opacity-90 transition-opacity">
                  Upgrade
                </button>
              </Link>
            )}
          </div>
        </div>

        {/* Settings List */}
        <div className="space-y-6">
          <div>
            <h3 className="text-[var(--secondary-text)] font-semibold text-sm mb-3 ml-2 uppercase tracking-wider">Web3 & Generation</h3>
            <div className="bg-[var(--surface)] border border-[var(--divider)] rounded-3xl overflow-hidden divide-y divide-[var(--divider)]">
              
              <div onClick={() => toggleSetting("autoMint")} className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[var(--secondary)]/10 flex flex-shrink-0 items-center justify-center">
                    <Rocket className="w-5 h-5 text-[var(--secondary)]" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-sm">Auto-Mint to SKALE</h4>
                    <p className="text-xs text-[var(--secondary-text)] mt-0.5">Bypass confirmation and mint instantly</p>
                  </div>
                </div>
                <ToggleSwitch checked={settings.autoMint} />
              </div>

              <div onClick={() => toggleSetting("loreEngine")} className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-purple-500/10 flex flex-shrink-0 items-center justify-center">
                    <BookOpen className="w-5 h-5 text-purple-400" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-sm">AI Lore Engine</h4>
                    <p className="text-xs text-[var(--secondary-text)] mt-0.5">Auto-generate unique metadata/names for NFTs</p>
                  </div>
                </div>
                <ToggleSwitch checked={settings.loreEngine} />
              </div>

              <div onClick={() => toggleSetting("highQualityEngine")} className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[var(--primary)]/10 flex flex-shrink-0 items-center justify-center">
                    <Sparkles className="w-5 h-5 text-[var(--primary)]" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-sm">HD Render Priority</h4>
                    <p className="text-xs text-[var(--secondary-text)] mt-0.5">Prefer visual fidelity over speed</p>
                  </div>
                </div>
                <ToggleSwitch checked={settings.highQualityEngine} />
              </div>

            </div>
          </div>

          <div>
             <h3 className="text-[var(--secondary-text)] font-semibold text-sm mb-3 ml-2 uppercase tracking-wider">Device</h3>
             <div className="bg-[var(--surface)] border border-[var(--divider)] rounded-3xl overflow-hidden divide-y divide-[var(--divider)]">
                
                <div onClick={() => toggleSetting("darkMode")} className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer">
                  <div className="flex items-center gap-3">
                    <Moon className="w-5 h-5 text-[var(--secondary-text)]" />
                    <span className="font-semibold text-sm">Dark Mode Aura</span>
                  </div>
                  <ToggleSwitch checked={settings.darkMode} />
                </div>

                <div onClick={() => toggleSetting("hapticFeedback")} className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer">
                  <div className="flex items-center gap-3">
                    <Smartphone className="w-5 h-5 text-[var(--secondary-text)]" />
                    <span className="font-semibold text-sm">Haptic Feedback</span>
                  </div>
                  <ToggleSwitch checked={settings.hapticFeedback} />
                </div>

             </div>
          </div>

          {account && (
            <button onClick={handleSignOut} className="w-full bg-red-500/10 text-red-500 hover:bg-red-500/20 border border-red-500/20 py-4 rounded-2xl font-bold flex justify-center items-center gap-2 transition-colors mt-8">
              <LogOut className="w-5 h-5" />
              Disconnect Wallet
            </button>
          )}
        </div>

      </div>
    </AppLayout>
  );
}
