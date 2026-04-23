"use client";

import { AppLayout } from "@/components/AppLayout";
import Link from "next/link";
import { Plus, Image as ImageIcon, Sparkles, Loader2, ExternalLink } from "lucide-react";
import { useActiveAccount, useReadContract } from "thirdweb/react";
import { client, chain, contractAddress } from "@/lib/thirdweb";
import { getContract } from "thirdweb";

// Normally we'd use thirdweb extension `getOwnedNFTs`, but for a custom contract we can fetch balance and tokenURIs if enumerable, 
// or if we're using Thirdweb's standard NFT drop / ERC721 collection:
import { getOwnedNFTs } from "thirdweb/extensions/erc721";

export default function DashboardPage() {
  const account = useActiveAccount();
  
  const contract = getContract({
    client,
    chain,
    address: contractAddress,
  });

  // Fetch NFTs owned by the user
  const { data: nfts, isLoading } = useReadContract(getOwnedNFTs, {
    contract,
    owner: account?.address as string,
    queryOptions: {
      enabled: !!account?.address,
    }
  });

  return (
    <AppLayout title="Dashboard">
      <div className="p-6 max-w-7xl mx-auto w-full">
        <div className="mb-8 flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
          <div>
            <h1 className="text-3xl font-bold">My Collection</h1>
            <p className="text-[var(--secondary-text)] mt-1">Manage and mint your AI generated NFTs.</p>
          </div>
          <Link href="/generate" className="bg-[var(--primary)] text-white px-6 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-blue-600 transition-colors shadow-[0_0_15px_rgba(0,102,255,0.3)] hover:scale-105">
            <Plus className="w-5 h-5" />
            Generate New
          </Link>
        </div>

        {!account ? (
          <div className="rounded-2xl border border-[var(--divider)] bg-[var(--surface)] h-64 flex flex-col items-center justify-center text-center p-6">
            <h3 className="font-bold text-lg mb-2">Wallet Not Connected</h3>
            <p className="text-sm text-[var(--secondary-text)]">Please connect your wallet to view your collection.</p>
          </div>
        ) : isLoading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="w-10 h-10 animate-spin text-[var(--primary)]" />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {/* Create New Card */}
            <Link href="/generate" className="group rounded-2xl border-2 border-dashed border-[var(--divider)] bg-[var(--surface)] hover:border-[var(--primary)] transition-colors h-64 flex flex-col items-center justify-center text-center p-6 cursor-pointer">
              <div className="w-16 h-16 bg-[var(--primary)]/10 text-[var(--primary)] rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-lg">Create PFP</h3>
              <p className="text-sm text-[var(--secondary-text)] mt-1">Use AI to generate a unique character.</p>
            </Link>

            {/* Render NFTs */}
            {nfts && nfts.length > 0 ? (
              nfts.map((nft) => (
                <div key={nft.id} className="rounded-2xl border border-[var(--divider)] bg-[var(--surface)] flex flex-col overflow-hidden group">
                  <div className="aspect-square bg-black/50 relative overflow-hidden">
                    {nft.metadata.image ? (
                      <img src={nft.metadata.image} alt={nft.metadata.name || "NFT"} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-white/20">
                        <ImageIcon className="w-12 h-12" />
                      </div>
                    )}
                  </div>
                  <div className="p-4 flex flex-col flex-1 justify-between gap-4">
                    <div>
                      <h3 className="font-bold text-lg truncate">{nft.metadata.name || `MintyGen #${nft.id}`}</h3>
                      <p className="text-xs text-[var(--secondary-text)] truncate">{nft.metadata.description || "Minted on SKALE Network"}</p>
                    </div>
                    <a href={`https://nebula.explorer.skalenodes.com/token/${contractAddress}/instance/${nft.id}`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full py-2 bg-white/5 hover:bg-white/10 rounded-xl text-sm font-medium transition-colors">
                      View on Explorer <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-1 sm:col-span-1 md:col-span-2 lg:col-span-3 rounded-2xl border border-[var(--divider)] bg-[var(--surface)] h-64 flex flex-col items-center justify-center text-center p-6">
                <div className="w-16 h-16 bg-[var(--divider)] text-[var(--secondary-text)] rounded-full flex items-center justify-center mb-4">
                  <ImageIcon className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-lg">No NFTs yet</h3>
                <p className="text-sm text-[var(--secondary-text)] mt-1">Generate your first NFT to start building your collection.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
