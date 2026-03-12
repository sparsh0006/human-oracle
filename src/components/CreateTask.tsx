"use client";
import { useState } from "react";
import { useStore, TaskCategory } from "@/lib/store";
import { Button, Card, Divider } from "@/components/ui";

const categories: { value: TaskCategory; label: string; desc: string }[] = [
  { value: "verify",    label: "VERIFY",    desc: "Confirm real-world facts" },
  { value: "interview", label: "INTERVIEW", desc: "Human opinion capture" },
  { value: "rate",      label: "RATE",      desc: "Judge AI outputs" },
  { value: "explore",   label: "EXPLORE",   desc: "Document physical spaces" },
  { value: "sensor",    label: "SENSOR",    desc: "Real-time environment data" },
];

export function CreateTask() {
  const store = useStore();
  const [form, setForm] = useState({
    title: "",
    description: "",
    reward: 5,
    category: "verify" as TaskCategory,
    proofType: "photo" as "photo" | "video" | "text",
    requiredVerifiers: 3,
  });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit() {
    if (!form.title || !form.description) return;
    store.addTask({ ...form, status: "open", creator: store.userAddress || "0xAnon" });
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setForm({ title: "", description: "", reward: 5, category: "verify", proofType: "photo", requiredVerifiers: 3 }); }, 2500);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
        <div className="w-16 h-16 rounded-full border border-oracle-accent flex items-center justify-center text-2xl glow-accent mb-4">✓</div>
        <h2 className="font-display text-4xl text-oracle-accent mb-2">TASK CREATED</h2>
        <p className="font-mono text-xs text-oracle-muted">Now open for human workers</p>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto space-y-6 animate-slide-up">
      <div>
        <h2 className="font-display text-4xl text-oracle-text">CREATE TASK</h2>
        <p className="font-mono text-xs text-oracle-muted mt-1">Request real-world human intelligence</p>
      </div>

      <Card>
        <div className="space-y-4">
          {/* Title */}
          <div>
            <label className="font-mono text-xs text-oracle-muted uppercase tracking-widest block mb-2">Task Title</label>
            <input
              value={form.title}
              onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
              placeholder="e.g. Verify if restaurant is open"
              className="w-full bg-oracle-bg border border-oracle-border rounded px-4 py-3 font-sans text-sm text-oracle-text placeholder:text-oracle-muted/50 focus:outline-none focus:border-oracle-accent/50 transition-colors"
            />
          </div>

          {/* Description */}
          <div>
            <label className="font-mono text-xs text-oracle-muted uppercase tracking-widest block mb-2">Instructions</label>
            <textarea
              value={form.description}
              onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
              placeholder="Describe exactly what the human worker needs to do..."
              rows={3}
              className="w-full bg-oracle-bg border border-oracle-border rounded px-4 py-3 font-sans text-sm text-oracle-text placeholder:text-oracle-muted/50 focus:outline-none focus:border-oracle-accent/50 transition-colors resize-none"
            />
          </div>

          <Divider />

          {/* Category */}
          <div>
            <label className="font-mono text-xs text-oracle-muted uppercase tracking-widest block mb-2">Category</label>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
              {categories.map(cat => (
                <button
                  key={cat.value}
                  onClick={() => setForm(f => ({ ...f, category: cat.value }))}
                  className={`p-2 rounded border text-center transition-all ${form.category === cat.value ? "border-oracle-accent bg-oracle-accent/10 text-oracle-accent" : "border-oracle-border text-oracle-muted hover:border-oracle-border/80"}`}
                >
                  <div className="font-mono text-[0.6rem] font-bold">{cat.label}</div>
                  <div className="font-mono text-[0.5rem] mt-0.5 hidden sm:block">{cat.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Proof type + verifiers */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="font-mono text-xs text-oracle-muted uppercase tracking-widest block mb-2">Proof Type</label>
              <select
                value={form.proofType}
                onChange={e => setForm(f => ({ ...f, proofType: e.target.value as any }))}
                className="w-full bg-oracle-bg border border-oracle-border rounded px-3 py-3 font-mono text-xs text-oracle-text focus:outline-none focus:border-oracle-accent/50"
              >
                <option value="photo">Photo</option>
                <option value="video">Video</option>
                <option value="text">Text</option>
              </select>
            </div>
            <div>
              <label className="font-mono text-xs text-oracle-muted uppercase tracking-widest block mb-2">Verifiers</label>
              <select
                value={form.requiredVerifiers}
                onChange={e => setForm(f => ({ ...f, requiredVerifiers: Number(e.target.value) }))}
                className="w-full bg-oracle-bg border border-oracle-border rounded px-3 py-3 font-mono text-xs text-oracle-text focus:outline-none focus:border-oracle-accent/50"
              >
                {[2, 3, 5].map(n => <option key={n} value={n}>{n} humans</option>)}
              </select>
            </div>
          </div>

          {/* Reward */}
          <div>
            <label className="font-mono text-xs text-oracle-muted uppercase tracking-widest block mb-2">
              Reward: <span className="text-oracle-accent">${form.reward} USDC</span>
            </label>
            <input
              type="range" min={1} max={50} value={form.reward}
              onChange={e => setForm(f => ({ ...f, reward: Number(e.target.value) }))}
              className="w-full accent-[#00FF87]"
            />
            <div className="flex justify-between font-mono text-[0.55rem] text-oracle-muted mt-1">
              <span>$1</span><span>$50</span>
            </div>
          </div>

          <Button
            variant="accent"
            size="lg"
            onClick={handleSubmit}
            disabled={!form.title || !form.description}
            className="w-full mt-2"
          >
            Post Task →
          </Button>
        </div>
      </Card>
    </div>
  );
}
