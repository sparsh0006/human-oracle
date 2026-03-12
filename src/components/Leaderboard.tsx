"use client";
import { Card } from "@/components/ui";

const LEADERBOARD = [
  { rank: 1, addr: "0xAlice…f4a2", tasks: 147, rep: 98, badges: ["Street Interviewer", "Urban Explorer"] },
  { rank: 2, addr: "0xBob…c31e",   tasks: 122, rep: 94, badges: ["Human Sensor", "Creative Performer"] },
  { rank: 3, addr: "0xCarla…8d90", tasks: 98,  rep: 91, badges: ["Urban Explorer"] },
  { rank: 4, addr: "0xDave…2f11",  tasks: 76,  rep: 87, badges: ["Human Sensor"] },
  { rank: 5, addr: "0xEve…a445",   tasks: 61,  rep: 83, badges: ["Street Interviewer"] },
];

const rankColors = ["text-oracle-gold", "text-oracle-text/70", "text-orange-600"];

export function Leaderboard() {
  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-slide-up">
      <div>
        <h2 className="font-display text-4xl text-oracle-text">LEADERBOARD</h2>
        <p className="font-mono text-xs text-oracle-muted mt-1">Top verified human oracles</p>
      </div>

      <Card>
        <div className="space-y-3">
          {LEADERBOARD.map(entry => (
            <div key={entry.rank} className={`flex items-center gap-4 p-3 rounded-lg ${entry.rank === 1 ? "bg-oracle-gold/5 border border-oracle-gold/20" : "bg-oracle-bg/40"}`}>
              <div className={`font-display text-3xl w-8 text-center ${rankColors[entry.rank - 1] || "text-oracle-muted"}`}>
                {entry.rank}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-mono text-xs text-oracle-text font-bold">{entry.addr}</div>
                <div className="flex gap-1.5 flex-wrap mt-1">
                  {entry.badges.map(b => (
                    <span key={b} className="font-mono text-[0.5rem] text-oracle-muted border border-oracle-border rounded-full px-2 py-0.5">{b}</span>
                  ))}
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="font-display text-xl text-oracle-accent">{entry.rep}</div>
                <div className="font-mono text-[0.55rem] text-oracle-muted">REP</div>
              </div>
              <div className="text-right shrink-0">
                <div className="font-mono text-sm text-oracle-text font-bold">{entry.tasks}</div>
                <div className="font-mono text-[0.55rem] text-oracle-muted">TASKS</div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Architecture diagram */}
      <Card>
        <div className="font-mono text-[0.65rem] text-oracle-muted uppercase tracking-widest mb-4">System Flow</div>
        <div className="space-y-1 font-mono text-xs">
          {[
            ["→", "World ID ZK Proof", "text-oracle-accent"],
            ["→", "Task Assignment", "text-oracle-text/60"],
            ["→", "Human performs task", "text-oracle-text/60"],
            ["→", "Proof → IPFS (CID)", "text-blue-400"],
            ["→", "2/3 Consensus Vote", "text-oracle-text/60"],
            ["→", "USDC Reward Released", "text-oracle-gold"],
            ["→", "SBT Badge Minted", "text-purple-400"],
          ].map(([arrow, label, color], i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="text-oracle-border">│</span>
              <span className={color as string}>{arrow} {label as string}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
