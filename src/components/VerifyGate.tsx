"use client";
import { useState } from "react";
import { IDKitWidget, VerificationLevel, ISuccessResult } from "@worldcoin/idkit";
import { WLD_CONFIG, verifyWorldIDProof } from "@/lib/worldid";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui";

export function VerifyGate() {
  const store = useStore();
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleVerify(result: ISuccessResult) {
    setVerifying(true);
    setError(null);
    try {
      const ok = await verifyWorldIDProof(result as any);
      if (ok) {
        const mockAddress = `0x${Array.from({ length: 40 }, () => "0123456789abcdef"[Math.floor(Math.random() * 16)]).join("")}`;
        store.setVerified(result.proof, mockAddress);
      } else {
        setError("Verification failed. Please try again.");
      }
    } catch {
      setError("Unexpected error. Please retry.");
    } finally {
      setVerifying(false);
    }
  }

  return (
    <div className="min-h-screen grid-bg scanline-overlay flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center animate-fade-in">

        {/* Logo */}
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full border border-oracle-accent/40 bg-oracle-accent/5 mb-4 glow-accent">
            <span className="text-3xl">◎</span>
          </div>
          <h1 className="font-display text-6xl tracking-wider text-oracle-text">HUMAN ORACLE</h1>
          <p className="font-mono text-xs text-oracle-muted uppercase tracking-widest mt-2">Network</p>
        </div>

        {/* Tagline */}
        <p className="text-oracle-text/70 text-sm leading-relaxed mb-2">
          A decentralized network of verified humans providing real-world signals AI cannot replicate.
        </p>
        <div className="flex justify-center gap-3 text-[0.6rem] font-mono text-oracle-muted uppercase tracking-wider mb-10">
          <span>World ID</span>
          <span className="text-oracle-border">·</span>
          <span>IPFS Proofs</span>
          <span className="text-oracle-border">·</span>
          <span>Human Consensus</span>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-3 gap-3 mb-10">
          {[
            { icon: "⬡", label: "Sybil-Proof", sub: "World ID ZK" },
            { icon: "⬡", label: "On-Chain Proof", sub: "IPFS + CID" },
            { icon: "⬡", label: "Consensus", sub: "2/3 Majority" },
          ].map(item => (
            <div key={item.label} className="border border-oracle-border bg-oracle-surface/60 rounded-lg p-3">
              <div className="text-oracle-accent text-xl mb-1">{item.icon}</div>
              <div className="font-mono text-xs text-oracle-text font-bold">{item.label}</div>
              <div className="font-mono text-[0.6rem] text-oracle-muted mt-0.5">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="space-y-3">
          <IDKitWidget
            app_id={WLD_CONFIG.app_id}
            action={WLD_CONFIG.action}
            verification_level={VerificationLevel.Device}
            onSuccess={handleVerify}
          >
            {({ open }: { open: () => void }) => (
              <Button size="lg" variant="accent" onClick={open} disabled={verifying} className="w-full">
                {verifying ? (
                  <><span className="animate-spin inline-block mr-1">◌</span> Verifying…</>
                ) : (
                  <><span>◎</span> Verify with World ID</>
                )}
              </Button>
            )}
          </IDKitWidget>

          {error && (
            <p className="font-mono text-xs text-oracle-red animate-fade-in">{error}</p>
          )}

          <p className="font-mono text-[0.6rem] text-oracle-muted">
            ZK proof · No personal data stored · Sybil-resistant
          </p>
        </div>

        {/* Demo skip */}
        <button
          onClick={() => store.setVerified("demo_proof_0x000", "0xDemoUser1234567890")}
          className="mt-6 font-mono text-[0.6rem] text-oracle-muted/40 hover:text-oracle-muted transition-colors underline underline-offset-2"
        >
          [skip verification — demo mode]
        </button>
      </div>
    </div>
  );
}
