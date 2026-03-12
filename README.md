# ◎ Human Oracle Network

> A decentralized network of verified humans providing real-world signals AI cannot replicate.

**PL_Genesis: Frontiers of Collaboration Hackathon**  
Sponsors: Protocol Labs (IPFS) · Worldcoin (World ID)

---

## What It Does

Human Oracle is a **sybil-resistant, proof-based gig network** where verified humans complete real-world tasks that AI cannot perform — location verification, street interviews, crowd sensing, AI output rating — and submit cryptographic proofs stored on IPFS.

| Layer | Technology |
|-------|-----------|
| Human Verification | World ID (ZK proof, IDKit) |
| Proof Storage | IPFS via web3.storage (CID = cryptographic proof) |
| Consensus | 2/3 majority human vote |
| Rewards | USDC smart contract |
| Reputation | Soulbound Token (SBT) badges |

---

## Setup

```bash
cp .env.example .env.local
# Add your World ID App ID and web3.storage credentials

npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## File Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Main app + routing
├── components/
│   ├── ui.tsx              # All reusable atoms (Button, Card, Badge…)
│   ├── VerifyGate.tsx      # World ID login screen
│   ├── TaskCard.tsx        # Task + proof submission + voting
│   ├── CreateTask.tsx      # Task creation form
│   ├── UserProfile.tsx     # Reputation + SBT sidebar
│   └── Leaderboard.tsx     # Rankings + system diagram
├── lib/
│   ├── store.ts            # Global state (module-level reactive store)
│   ├── ipfs.ts             # web3.storage upload utility
│   └── worldid.ts          # World ID config + verify helper
└── styles/
    └── globals.css         # Tailwind + custom tokens
```

---

## Sponsor Integration

### World ID
- `IDKitWidget` in `VerifyGate.tsx`
- Verification level: `Device` (demo) → upgrade to `Orb` for production
- ZK proof stored in global state, never logged
- Prevents bots, multi-accounts, and AI agent farming

### IPFS / web3.storage (Protocol Labs)
- All task proofs stored on IPFS
- CID = cryptographic, tamper-proof evidence
- `uploadToIPFS()` in `src/lib/ipfs.ts`
- Uncomment production code and add your Space DID to go live

---

## Demo Flow

1. **Verify** → World ID ZK proof → `Verified Human ✓`
2. **Explore** → Browse open tasks from AI agents + DAOs
3. **Accept** → Upload photo/video proof → stored on IPFS → CID returned
4. **Vote** → 3 humans vote 2/3 → consensus reached
5. **Reward** → USDC released automatically
6. **Badge** → SBT minted to wallet

---

## Pitch Line

> "We built a decentralized human oracle network — verified humans providing real-world signals and completing tasks AI cannot perform, with cryptographic proof stored on IPFS."
# human-oracle
