import { create } from "zustand"; 

export const PACKS = {
  Bronze: { price: 100, odds: [70, 25, 4.5, 0.5], size: 5 },
  Silver: { price: 250, odds: [40, 45, 13, 2], size: 5 },
  Gold:   { price: 500, odds: [20, 50, 25, 5], size: 5 },
};

export const TIERS = ["Common", "Rare", "Epic", "Legend"];

// =========================
// RNG helpers
// =========================
export function rollRarity(odds) {
  const r = Math.random() * 100;
  let acc = 0;
  for (let i = 0; i < odds.length; i++) {
    acc += odds[i];
    if (r <= acc) return TIERS[i];
  }
  return "Common"; // fallback
}

export function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// =========================
// Roll one pack
// =========================
export function rollPack(packType, allPlayers) {
  const cfg = PACKS[packType];
  if (!cfg) throw new Error(`Unknown pack type: ${packType}`);

  const cards = [];
  const rarityCounts = { Common: 0, Rare: 0, Epic: 0, Legend: 0 };

  for (let i = 0; i < cfg.size; i++) {
    const rarity = rollRarity(cfg.odds);
    const pool = allPlayers.filter((p) => p.tier === rarity);
    if (pool.length === 0) continue; // defensive: skip if no players of that rarity
    const card = pickRandom(pool);
    cards.push(card);
    rarityCounts[rarity]++;
  }

  const totalRating = cards.reduce((a, c) => a + c.rating, 0);

  return { packType, cards, rarityCounts, totalRating };
}
