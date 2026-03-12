"use client";
import { useStore } from "@/lib/store";
import { Card, SBTBadge } from "@/components/ui";

export function UserProfile() {
  const store = useStore();
  if (!store.isVerified) return null;

  const addr = store.userAddress || "";
  const shortAddr = `${addr.slice(0, 6)}…${addr.slice(-4)}`;

  return (
    <Card className="sticky top-4">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full border border-oracle-accent/50 bg-oracle-accent/10 flex items-center justify-center text-oracle-accent font-mono text-sm font-bold">
          ◎
        </div>
        <div>
          <div className="font-mono text-xs text-oracle-accent font-bold">VERIFIED HUMAN</div>
          <div className="font-mono text-[0.6rem] text-oracle-muted">{shortAddr}</div>
        </div>
        <div className="ml-auto">
          <span className="tag text-oracle-accent border-oracle-accent/30 bg-oracle-accent/5 text-[0.6rem]">
            ◎ World ID
          </span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {[
          { val: store.reputation, label: "REP", color: "text-oracle-accent" },
          { val: store.tasksCompleted, label: "TASKS", color: "text-oracle-gold" },
          { val: store.sbtBadges.length, label: "SBTs", color: "text-purple-400" },
        ].map(stat => (
          <div key={stat.label} className="bg-oracle-bg/60 rounded p-2 text-center">
            <div className={`font-display text-2xl ${stat.color}`}>{stat.val}</div>
            <div className="font-mono text-[0.55rem] text-oracle-muted">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Reputation bar */}
      <div className="mb-4">
        <div className="flex justify-between font-mono text-[0.6rem] text-oracle-muted mb-1">
          <span>REPUTATION</span>
          <span className="text-oracle-accent">{store.reputation}/100</span>
        </div>
        <div className="h-1.5 bg-oracle-border rounded-full overflow-hidden">
          <div
            className="h-full bg-oracle-accent transition-all duration-700"
            style={{ width: `${store.reputation}%` }}
          />
        </div>
      </div>

      {/* SBT Badges */}
      {store.sbtBadges.length > 0 && (
        <div>
          <div className="font-mono text-[0.6rem] text-oracle-muted uppercase tracking-widest mb-2">Soul Badges</div>
          <div className="flex flex-wrap gap-1.5">
            {store.sbtBadges.map((badge, i) => (
              <SBTBadge key={badge} label={badge} index={i} />
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}
