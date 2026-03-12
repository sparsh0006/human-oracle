"use client";
import { useState } from "react";
import { Task } from "@/lib/store";
import { useStore } from "@/lib/store";
import { uploadToIPFS } from "@/lib/ipfs";
import { Card, Button, CategoryTag, StatusBadge, ProofHash } from "@/components/ui";

interface TaskCardProps {
  task: Task;
  expanded?: boolean;
}

export function TaskCard({ task }: TaskCardProps) {
  const store = useStore();
  const [open, setOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [cid, setCid] = useState<string | null>(null);
  const [uploadStep, setUploadStep] = useState<"idle" | "uploading" | "done">("idle");

  const isCompleted = task.status === "completed";
  const canSubmit = store.isVerified && task.status === "open" && !isCompleted;
  const canVote = store.isVerified && task.status === "verifying";

  async function handleFileSubmit(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadStep("uploading");
    try {
      const result = await uploadToIPFS(file);
      setCid(result.cid);
      setUploadStep("done");
      store.submitProof(task.id, result.cid);
    } catch {
      setUploadStep("idle");
    } finally {
      setUploading(false);
    }
  }

  function handleTextSubmit() {
    const mockCid = `Qm${Math.random().toString(36).slice(2, 46)}`;
    setUploadStep("uploading");
    setTimeout(() => {
      setCid(mockCid);
      setUploadStep("done");
      store.submitProof(task.id, mockCid);
    }, 1200);
  }

  return (
    <Card className={`hover:border-oracle-border/80 cursor-pointer transition-all duration-300 ${open ? "border-oracle-accent/20" : ""}`}>
      {/* Header */}
      <div onClick={() => setOpen(!open)} className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <CategoryTag category={task.category} />
            <StatusBadge status={task.status} />
            <span className="font-mono text-[0.6rem] text-oracle-muted ml-auto">{task.proofType.toUpperCase()} PROOF</span>
          </div>
          <h3 className="font-sans font-semibold text-oracle-text text-sm leading-snug">{task.title}</h3>
        </div>
        <div className="text-right shrink-0">
          <div className="font-display text-2xl text-oracle-accent">${task.reward}</div>
          <div className="font-mono text-[0.55rem] text-oracle-muted">USDC</div>
        </div>
      </div>

      {/* Expanded */}
      {open && (
        <div className="mt-4 space-y-4 animate-slide-up">
          <p className="text-oracle-text/70 text-sm leading-relaxed">{task.description}</p>

          {/* Meta */}
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-oracle-bg/60 rounded p-2 text-center">
              <div className="font-mono text-xs text-oracle-accent font-bold">{task.requiredVerifiers}</div>
              <div className="font-mono text-[0.55rem] text-oracle-muted">VERIFIERS NEEDED</div>
            </div>
            <div className="bg-oracle-bg/60 rounded p-2 text-center">
              <div className="font-mono text-xs text-oracle-accent font-bold">{task.submissions.length}</div>
              <div className="font-mono text-[0.55rem] text-oracle-muted">SUBMISSIONS</div>
            </div>
          </div>

          {/* Creator */}
          <div className="flex items-center gap-2">
            <span className="font-mono text-[0.6rem] text-oracle-muted">CREATOR:</span>
            <span className="font-mono text-[0.6rem] text-oracle-text/60">{task.creator}</span>
          </div>

          {/* Submit Proof */}
          {canSubmit && uploadStep === "idle" && (
            <div className="space-y-2">
              <p className="font-mono text-[0.65rem] text-oracle-muted uppercase tracking-widest">Submit Proof</p>
              {task.proofType === "text" ? (
                <Button variant="accent" size="sm" onClick={handleTextSubmit} className="w-full">
                  Submit Text Evaluation
                </Button>
              ) : (
                <label className="block">
                  <input type="file" accept={task.proofType === "photo" ? "image/*" : "video/*"} onChange={handleFileSubmit} className="hidden" />
                  <div className="border-2 border-dashed border-oracle-accent/30 hover:border-oracle-accent/60 rounded-lg p-6 text-center cursor-pointer transition-colors">
                    <div className="font-mono text-oracle-accent text-sm">↑ Upload {task.proofType}</div>
                    <div className="font-mono text-[0.6rem] text-oracle-muted mt-1">Stored on IPFS via web3.storage</div>
                  </div>
                </label>
              )}
            </div>
          )}

          {uploadStep === "uploading" && (
            <div className="border border-oracle-accent/30 rounded-lg p-4 text-center animate-pulse-slow">
              <div className="font-mono text-oracle-accent text-sm">◌ Uploading to IPFS…</div>
              <div className="font-mono text-[0.6rem] text-oracle-muted mt-1">Pinning via web3.storage</div>
            </div>
          )}

          {uploadStep === "done" && cid && (
            <div className="space-y-2 animate-fade-in">
              <div className="flex items-center gap-2 bg-oracle-accent/5 border border-oracle-accent/20 rounded-lg p-3">
                <span className="text-oracle-accent">✓</span>
                <div>
                  <div className="font-mono text-xs text-oracle-accent font-bold">Proof uploaded!</div>
                  <div className="font-mono text-[0.6rem] text-oracle-muted">Awaiting human consensus</div>
                </div>
              </div>
              <ProofHash cid={cid} />
            </div>
          )}

          {/* Voting */}
          {canVote && task.submissions.filter(s => s.status === "pending").map(sub => (
            <div key={sub.id} className="space-y-2 animate-fade-in">
              <p className="font-mono text-[0.65rem] text-oracle-muted uppercase tracking-widest">Verify Submission</p>
              <ProofHash cid={sub.cid} />
              <div className="grid grid-cols-2 gap-2 mt-2">
                <div className="text-center bg-oracle-bg/60 rounded p-2">
                  <div className="font-mono text-xs text-oracle-accent">{sub.votes.approve} ✓</div>
                  <div className="font-mono text-[0.55rem] text-oracle-muted">APPROVE</div>
                </div>
                <div className="text-center bg-oracle-bg/60 rounded p-2">
                  <div className="font-mono text-xs text-oracle-red">{sub.votes.reject} ✗</div>
                  <div className="font-mono text-[0.55rem] text-oracle-muted">REJECT</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="accent" size="sm" onClick={() => store.voteOnSubmission(sub.id, task.id, true)}>
                  ✓ Approve
                </Button>
                <Button variant="danger" size="sm" onClick={() => store.voteOnSubmission(sub.id, task.id, false)}>
                  ✗ Reject
                </Button>
              </div>
            </div>
          ))}

          {isCompleted && (
            <div className="bg-oracle-border/30 rounded-lg p-3 text-center">
              <span className="font-mono text-xs text-oracle-muted">✓ Task completed · Reward distributed</span>
            </div>
          )}
        </div>
      )}
    </Card>
  );
}
