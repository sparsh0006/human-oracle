"use client";
import { clsx } from "clsx";
import { ReactNode } from "react";

// --- BUTTON ---
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "accent" | "ghost" | "danger" | "gold";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
}
export function Button({ variant = "accent", size = "md", className, children, ...props }: ButtonProps) {
  return (
    <button
      className={clsx(
        "relative inline-flex items-center justify-center gap-2 font-mono font-bold uppercase tracking-widest transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed",
        size === "sm" && "text-xs px-4 py-2",
        size === "md" && "text-sm px-6 py-3",
        size === "lg" && "text-base px-8 py-4",
        variant === "accent" && "bg-oracle-accent text-oracle-bg hover:opacity-90 active:scale-95 glow-accent",
        variant === "ghost" && "border border-oracle-border text-oracle-text hover:border-oracle-accent/50 hover:text-oracle-accent bg-transparent",
        variant === "danger" && "bg-oracle-red text-white hover:opacity-90 active:scale-95",
        variant === "gold" && "bg-oracle-gold text-oracle-bg hover:opacity-90 active:scale-95 glow-gold",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

// --- CARD ---
export function Card({ children, className, glow }: { children: ReactNode; className?: string; glow?: "accent" | "gold" | "red" }) {
  return (
    <div className={clsx(
      "rounded-lg border bg-oracle-surface p-5 transition-all duration-300",
      !glow && "border-oracle-border",
      glow === "accent" && "border-oracle-accent/40 glow-accent",
      glow === "gold" && "border-oracle-gold/40 glow-gold",
      glow === "red" && "border-oracle-red/40 glow-red",
      className
    )}>
      {children}
    </div>
  );
}

// --- CATEGORY TAG ---
const categoryConfig = {
  verify:    { label: "VERIFY",    color: "text-blue-400 border-blue-400/40 bg-blue-400/5" },
  interview: { label: "INTERVIEW", color: "text-purple-400 border-purple-400/40 bg-purple-400/5" },
  rate:      { label: "RATE",      color: "text-oracle-gold border-oracle-gold/40 bg-oracle-gold/5" },
  explore:   { label: "EXPLORE",   color: "text-oracle-accent border-oracle-accent/40 bg-oracle-accent/5" },
  sensor:    { label: "SENSOR",    color: "text-orange-400 border-orange-400/40 bg-orange-400/5" },
};

export function CategoryTag({ category }: { category: string }) {
  const cfg = categoryConfig[category as keyof typeof categoryConfig] || categoryConfig.verify;
  return <span className={clsx("tag text-[0.6rem]", cfg.color)}>{cfg.label}</span>;
}

// --- STATUS BADGE ---
const statusConfig = {
  open:        { label: "OPEN",       color: "text-oracle-accent border-oracle-accent/40 bg-oracle-accent/5" },
  in_progress: { label: "IN PROGRESS",color: "text-yellow-400 border-yellow-400/40 bg-yellow-400/5" },
  verifying:   { label: "VERIFYING",  color: "text-blue-400 border-blue-400/40 bg-blue-400/5" },
  completed:   { label: "COMPLETED",  color: "text-oracle-muted border-oracle-border bg-oracle-border/20" },
};

export function StatusBadge({ status }: { status: string }) {
  const cfg = statusConfig[status as keyof typeof statusConfig] || statusConfig.open;
  return <span className={clsx("tag", cfg.color)}>{cfg.label}</span>;
}

// --- SBT BADGE ---
const sbtColors = ["text-oracle-accent", "text-oracle-gold", "text-purple-400", "text-blue-400", "text-orange-400"];
export function SBTBadge({ label, index = 0 }: { label: string; index?: number }) {
  return (
    <div className={clsx("tag border-current/30 bg-current/5 text-[0.62rem]", sbtColors[index % sbtColors.length])}>
      ✦ {label}
    </div>
  );
}

// --- PROOF HASH ---
export function ProofHash({ cid }: { cid: string }) {
  return (
    <a
      href={`https://${cid}.ipfs.w3s.link`}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 font-mono text-xs text-oracle-accent hover:underline bg-oracle-accent/5 border border-oracle-accent/20 rounded px-3 py-1"
    >
      <span className="w-2 h-2 rounded-full bg-oracle-accent inline-block" />
      IPFS: {cid.slice(0, 10)}…{cid.slice(-6)}
    </a>
  );
}

// --- DIVIDER ---
export function Divider({ label }: { label?: string }) {
  return (
    <div className="flex items-center gap-4 my-6">
      <div className="flex-1 h-px bg-oracle-border" />
      {label && <span className="font-mono text-xs text-oracle-muted uppercase tracking-widest">{label}</span>}
      <div className="flex-1 h-px bg-oracle-border" />
    </div>
  );
}
