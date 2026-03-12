"use client";
import { useStore } from "@/lib/store";
import { VerifyGate } from "@/components/VerifyGate";
import { TaskCard } from "@/components/TaskCard";
import { CreateTask } from "@/components/CreateTask";
import { UserProfile } from "@/components/UserProfile";
import { Leaderboard } from "@/components/Leaderboard";

const TABS = [
  { id: "explore",     label: "EXPLORE",     icon: "⬡" },
  { id: "create",      label: "CREATE",       icon: "+" },
  { id: "my-work",     label: "MY WORK",      icon: "◎" },
  { id: "leaderboard", label: "LEADERBOARD",  icon: "▲" },
] as const;

type TabId = typeof TABS[number]["id"];

export default function App() {
  const store = useStore();

  if (!store.isVerified) return <VerifyGate />;

  const activeTab = store.activeTab as TabId;

  return (
    <div className="min-h-screen grid-bg scanline-overlay">
      {/* Top Nav */}
      <header className="border-b border-oracle-border bg-oracle-bg/90 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-oracle-accent text-lg">◎</span>
            <span className="font-display text-xl tracking-widest text-oracle-text">HUMAN ORACLE</span>
            <span className="hidden sm:flex tag text-oracle-accent border-oracle-accent/30 bg-oracle-accent/5 text-[0.55rem]">NETWORK</span>
          </div>

          {/* Tabs */}
          <nav className="flex items-center gap-1">
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => store.setActiveTab(tab.id as any)}
                className={`px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-all rounded ${
                  activeTab === tab.id
                    ? "bg-oracle-accent/10 text-oracle-accent border border-oracle-accent/30"
                    : "text-oracle-muted hover:text-oracle-text"
                }`}
              >
                <span className="hidden sm:inline">{tab.icon} </span>{tab.label}
              </button>
            ))}
          </nav>

          {/* Status */}
          <div className="hidden sm:flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-oracle-accent animate-pulse-slow" />
            <span className="font-mono text-[0.6rem] text-oracle-muted">VERIFIED</span>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {activeTab === "explore" && (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-6">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-display text-4xl text-oracle-text">OPEN TASKS</h2>
                  <p className="font-mono text-xs text-oracle-muted mt-1">Real-world intelligence requests</p>
                </div>
                <div className="font-mono text-xs text-oracle-muted">
                  {store.tasks.filter(t => t.status === "open").length} <span className="text-oracle-accent">OPEN</span>
                </div>
              </div>
              <div className="space-y-4">
                {store.tasks.filter(t => t.status !== "completed").map(task => (
                  <TaskCard key={task.id} task={task} />
                ))}
              </div>
            </div>
            <aside>
              <UserProfile />
            </aside>
          </div>
        )}

        {activeTab === "create" && <CreateTask />}

        {activeTab === "my-work" && (
          <div className="max-w-2xl space-y-6 animate-slide-up">
            <div>
              <h2 className="font-display text-4xl text-oracle-text">MY WORK</h2>
              <p className="font-mono text-xs text-oracle-muted mt-1">Your completed and active tasks</p>
            </div>
            <UserProfile />
            <div>
              <div className="font-mono text-xs text-oracle-muted uppercase tracking-widest mb-4">All Tasks</div>
              <div className="space-y-4">
                {store.tasks.map(task => <TaskCard key={task.id} task={task} />)}
              </div>
            </div>
          </div>
        )}

        {activeTab === "leaderboard" && <Leaderboard />}
      </main>

      {/* Footer */}
      <footer className="border-t border-oracle-border mt-16 py-6">
        <div className="max-w-6xl mx-auto px-4 flex flex-wrap justify-between gap-4 font-mono text-[0.6rem] text-oracle-muted">
          <span>Human Oracle Network · PL_Genesis Hackathon 2025</span>
          <div className="flex gap-6">
            <span className="text-oracle-accent">◎ World ID</span>
            <span className="text-blue-400">⬡ IPFS / web3.storage</span>
            <span className="text-oracle-gold">▲ Protocol Labs</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
