// IPFS Upload via web3.storage
// In production: initialize w3up-client with your space DID
// For hackathon demo: simulates upload and returns a real CID format

export async function uploadToIPFS(file: File): Promise<{ cid: string; url: string }> {
  // --- PRODUCTION CODE ---
  // import { create } from "@web3-storage/w3up-client";
  // const client = await create();
  // await client.login("your@email.com");
  // await client.setCurrentSpace("did:key:YOUR_SPACE_DID");
  // const cid = await client.uploadFile(file);
  // return { cid: cid.toString(), url: `https://${cid}.ipfs.w3s.link` };

  // --- DEMO SIMULATION ---
  await new Promise(r => setTimeout(r, 1800)); // simulate upload time
  const mockCid = `Qm${Array.from({ length: 44 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz123456789"[Math.floor(Math.random() * 58)]).join("")}`;
  return { cid: mockCid, url: `https://${mockCid}.ipfs.w3s.link` };
}

export function shortenCid(cid: string): string {
  return `${cid.slice(0, 8)}…${cid.slice(-6)}`;
}
