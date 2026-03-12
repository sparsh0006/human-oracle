// World ID Integration
// Uses @worldcoin/idkit for ZK proof-based human verification
// App ID: set in .env.local as NEXT_PUBLIC_WLD_APP_ID
// Action: "verify-human" (configure in World ID Developer Portal)

export const WLD_CONFIG = {
  app_id: (process.env.NEXT_PUBLIC_WLD_APP_ID || "app_staging_demo_human_oracle") as `app_${string}`,
  action: "verify-human",
};

export interface WorldIDProof {
  merkle_root: string;
  nullifier_hash: string;
  proof: string;
  verification_level: string;
}

// Verify on-chain or via API route
export async function verifyWorldIDProof(proof: WorldIDProof): Promise<boolean> {
  // PRODUCTION: POST to /api/verify → calls World ID verify endpoint
  // const res = await fetch("/api/verify", { method: "POST", body: JSON.stringify(proof) });
  // return res.ok;

  // DEMO: always returns true
  await new Promise(r => setTimeout(r, 500));
  return true;
}
