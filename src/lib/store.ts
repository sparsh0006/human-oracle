"use client";
import { create } from "zustand";

export type TaskStatus = "open" | "in_progress" | "verifying" | "completed";
export type TaskCategory = "verify" | "interview" | "rate" | "explore" | "sensor";

export interface Task {
  id: string;
  title: string;
  description: string;
  reward: number;
  category: TaskCategory;
  proofType: "photo" | "video" | "text";
  requiredVerifiers: number;
  status: TaskStatus;
  creator: string;
  submissions: Submission[];
  createdAt: number;
}

export interface Submission {
  id: string;
  taskId: string;
  worker: string;
  cid: string;
  votes: { approve: number; reject: number };
  status: "pending" | "approved" | "rejected";
  submittedAt: number;
}

export interface AppState {
  isVerified: boolean;
  worldIdProof: string | null;
  userAddress: string | null;
  reputation: number;
  tasksCompleted: number;
  sbtBadges: string[];
  tasks: Task[];
  activeTab: "explore" | "create" | "my-work" | "leaderboard";
  setVerified: (proof: string, address: string) => void;
  setActiveTab: (tab: AppState["activeTab"]) => void;
  addTask: (task: Omit<Task, "id" | "submissions" | "createdAt">) => void;
  submitProof: (taskId: string, cid: string) => void;
  voteOnSubmission: (submissionId: string, taskId: string, approve: boolean) => void;
}

const SAMPLE_TASKS: Task[] = [
  {
    id: "t1", title: "Verify restaurant is open", description: "Take a photo of the entrance showing it's currently open and active with customers.", reward: 8, category: "verify", proofType: "photo", requiredVerifiers: 3, status: "open", creator: "0xAI_Agent_42", submissions: [], createdAt: Date.now() - 3600000,
  },
  {
    id: "t2", title: "Street interview: opinions on AI", description: "Interview 2 strangers about their feelings on AI replacing jobs. Record a 60-second video.", reward: 15, category: "interview", proofType: "video", requiredVerifiers: 2, status: "open", creator: "0xResearch_DAO", submissions: [], createdAt: Date.now() - 7200000,
  },
  {
    id: "t3", title: "Rate these 5 AI-generated logos", description: "Review and score 5 logos on creativity, professionalism, and brand-fit (1-10 each).", reward: 5, category: "rate", proofType: "text", requiredVerifiers: 3, status: "open", creator: "0xBrandLab", submissions: [], createdAt: Date.now() - 1800000,
  },
  {
    id: "t4", title: "Report crowd density at Times Square", description: "Send a live photo with timestamp showing current foot traffic conditions.", reward: 6, category: "sensor", proofType: "photo", requiredVerifiers: 2, status: "in_progress", creator: "0xCity_DAO", submissions: [{ id: "s1", taskId: "t4", worker: "0xAlice", cid: "QmX4abc...", votes: { approve: 1, reject: 0 }, status: "pending", submittedAt: Date.now() - 600000 }], createdAt: Date.now() - 5400000,
  },
  {
    id: "t5", title: "Explore & document new art installation", description: "Visit the new downtown mural, photograph it, and write a 3-sentence description.", reward: 12, category: "explore", proofType: "photo", requiredVerifiers: 2, status: "completed", creator: "0xArtDAO", submissions: [], createdAt: Date.now() - 86400000,
  },
];

// Inline zustand-like store using React context + useReducer alternative
// Using a simple module-level store to avoid zustand dependency issues
let _state: AppState;
const _listeners: Set<() => void> = new Set();

function notify() { _listeners.forEach(fn => fn()); }

const initialState = {
  isVerified: false,
  worldIdProof: null,
  userAddress: null,
  reputation: 0,
  tasksCompleted: 0,
  sbtBadges: [],
  tasks: SAMPLE_TASKS,
  activeTab: "explore" as const,
};

export function getStore(): AppState { return _state; }

export function useStore() {
  const [, rerender] = (typeof window !== "undefined")
    ? require("react").useReducer((x: number) => x + 1, 0)
    : [0, () => {}];

  if (typeof window !== "undefined") {
    require("react").useEffect(() => {
      _listeners.add(rerender);
      return () => { _listeners.delete(rerender); };
    }, []);
  }

  return _state;
}

// Initialize
_state = {
  ...initialState,
  setVerified: (proof, address) => {
    _state = { ..._state, isVerified: true, worldIdProof: proof, userAddress: address, reputation: 72, tasksCompleted: 14, sbtBadges: ["Urban Explorer", "Human Sensor"] };
    notify();
  },
  setActiveTab: (tab) => { _state = { ..._state, activeTab: tab }; notify(); },
  addTask: (task) => {
    const newTask: Task = { ...task, id: `t${Date.now()}`, submissions: [], createdAt: Date.now() };
    _state = { ..._state, tasks: [newTask, ..._state.tasks] };
    notify();
  },
  submitProof: (taskId, cid) => {
    const submission: Submission = { id: `s${Date.now()}`, taskId, worker: _state.userAddress || "0xAnon", cid, votes: { approve: 0, reject: 0 }, status: "pending", submittedAt: Date.now() };
    _state = {
      ..._state,
      tasks: _state.tasks.map(t => t.id === taskId ? { ...t, status: "verifying" as TaskStatus, submissions: [...t.submissions, submission] } : t),
    };
    notify();
  },
  voteOnSubmission: (submissionId, taskId, approve) => {
    _state = {
      ..._state,
      tasks: _state.tasks.map(t => {
        if (t.id !== taskId) return t;
        const updated = t.submissions.map(s => {
          if (s.id !== submissionId) return s;
          const votes = { approve: s.votes.approve + (approve ? 1 : 0), reject: s.votes.reject + (approve ? 0 : 1) };
          const total = votes.approve + votes.reject;
          const status: "pending" | "approved" | "rejected" = total >= t.requiredVerifiers ? (votes.approve / total >= 0.67 ? "approved" : "rejected") : "pending";
          return { ...s, votes, status };
        });
        const allApproved = updated.some(s => s.status === "approved");
        return { ...t, submissions: updated, status: allApproved ? "completed" : t.status };
      }),
      reputation: approve ? _state.reputation + 2 : _state.reputation,
    };
    notify();
  },
};
