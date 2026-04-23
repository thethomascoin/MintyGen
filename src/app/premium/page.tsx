"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CreditCard, Sparkles, Zap, ArrowLeft, Loader2, Coins } from "lucide-react";
import { ConnectButton, useActiveAccount } from "thirdweb/react";
import { client, chain } from "@/lib/thirdweb";
import { prepareTransaction, sendTransaction, toWei } from "thirdweb";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function PremiumPage() {
  const account = useActiveAccount();
  const [isStripeLoading, setIsStripeLoading] = useState(false);
  const [isCryptoLoading, setIsCryptoLoading] = useState(false);
  const searchParams = useSearchParams();
  const isSuccess = searchParams.get("success");

  const handleStripeCheckout = async () => {
    setIsStripeLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ walletAddress: account?.address }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error(data.error);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to start checkout. Please try again.");
      setIsStripeLoading(false);
    }
  };

  const handleCryptoCheckout = async () => {
    if (!account) return alert("Connect wallet first!");
    setIsCryptoLoading(true);
    try {
      // Example standard transfer to a treasury address (mock address)
      const tx = prepareTransaction({
        to: "0x000000000000000000000000000000000000dEaD", // Replace with real treasury
        chain,
        client,
        value: toWei("10"), // e.g. 10 SKL tokens
      });
      const { transactionHash } = await sendTransaction({
        account,
        transaction: tx
      });
      alert(`Payment successful! Tx Hash: ${transactionHash}`);
    } catch (err: any) {
      console.error(err);
      alert("Crypto payment failed: " + err.message);
    } finally {
      setIsCryptoLoading(false);
    }
  };

  useEffect(() => {
    if (isSuccess) {
      localStorage.setItem("mintygen_premium", "true");
    }
  }, [isSuccess]);

  if (isSuccess) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <Sparkles className="w-16 h-16 text-success mb-4" />
        <h1 className="text-4xl font-bold mb-4">You are now Premium!</h1>
        <p className="text-secondaryText mb-8">Enjoy faster generation, exclusive styles, and variations.</p>
        <Link href="/generate">
          <button className="px-8 py-4 rounded-xl bg-primary text-white font-bold hover:bg-primary/90 transition-all">
            Start Generating
          </button>
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen relative flex flex-col items-center pt-24 pb-10 px-6">
      <div className="absolute top-[20%] right-[20%] w-[50%] h-[50%] rounded-full bg-accent/10 blur-[150px] mix-blend-screen z-0" />
      
      {/* Navbar Minimal */}
      <nav className="absolute top-0 w-full p-6 flex justify-between items-center z-50">
        <Link href="/">
          <div className="text-xl font-bold tracking-tighter flex items-center gap-2 hover:text-primary transition-colors">
            <ArrowLeft className="w-5 h-5" /> Back Home
          </div>
        </Link>
        <ConnectButton client={client} chain={chain} />
      </nav>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="z-10 w-full max-w-2xl glass-panel p-10 rounded-[3rem] flex flex-col items-center text-center mt-10 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary via-secondary to-accent" />
        
        <Zap className="w-16 h-16 text-accent mb-6" />
        <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter">
          Unlock <span className="text-gradient">MintyGen Pro</span>
        </h1>
        <p className="text-lg text-secondaryText mb-10 max-w-md">
          Get priority generation queue, exclusive Stable Diffusion XL refine models, 4K upscale, and increased SKALE storage allocation.
        </p>

        <div className="w-full flex flex-col gap-4">
          <button 
            onClick={handleStripeCheckout}
            disabled={isStripeLoading}
            className="w-full py-4 rounded-2xl bg-white text-black font-bold text-lg hover:bg-white/90 transition-all flex justify-center items-center gap-3 disabled:opacity-50"
          >
            {isStripeLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <CreditCard className="w-5 h-5" />}
            Pay with Fiat ($19.99)
          </button>
          
          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-white/10"></div>
            <span className="flex-shrink-0 mx-4 text-white/30 text-sm font-medium">OR</span>
            <div className="flex-grow border-t border-white/10"></div>
          </div>

          {!account ? (
            <div className="w-full py-4 rounded-2xl glass border border-white/10 flex flex-col items-center justify-center gap-2">
              <span className="text-sm text-secondaryText">Connect wallet to pay with Crypto</span>
              <ConnectButton client={client} chain={chain} />
            </div>
          ) : (
            <button 
              onClick={handleCryptoCheckout}
              disabled={isCryptoLoading}
              className="w-full py-4 rounded-2xl bg-[#0066FF] text-white font-bold text-lg hover:bg-[#0066FF]/90 transition-all flex justify-center items-center gap-3 disabled:opacity-50"
            >
              {isCryptoLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Coins className="w-5 h-5" />}
              Pay with Crypto (10 SKL)
            </button>
          )}
        </div>
      </motion.div>
    </main>
  );
}
