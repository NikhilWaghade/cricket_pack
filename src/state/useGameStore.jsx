import { create } from "zustand";

// =========================
// Pack configurations
// =========================
export const PACKS = {
  bronze: { price: 100, odds: [70, 25, 4.5, 0.5] },
  silver: { price: 250, odds: [40, 45, 13, 2] },
  gold: { price: 500, odds: [20, 50, 25, 5] },
};

export const TIERS = ["Common", "Rare", "Epic", "Legend"];

// =========================
// RNG Helpers
// =========================
export function rollRarity(odds) {
  const r = Math.random() * 100;
  let acc = 0;
  for (let i = 0; i < odds.length; i++) {
    acc += odds[i];
    if (r <= acc) return TIERS[i];
  }
  return "Common";
}

export function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// =========================
// Roll a pack
// =========================
export function rollPack(packType, allPlayers) {
  const cfg = PACKS[packType];
  if (!cfg) throw new Error(`Unknown pack type: ${packType}`);

  const cards = [];
  const rarityCounts = { Common: 0, Rare: 0, Epic: 0, Legend: 0 };

  for (let i = 0; i < 5; i++) {
    const rarity = rollRarity(cfg.odds);
    const pool = allPlayers.filter((p) => p.tier === rarity);
    if (pool.length === 0) continue;
    const card = pickRandom(pool);
    cards.push(card);
    rarityCounts[rarity]++;
  }

  const totalRating = cards.reduce((a, c) => a + c.rating, 0);

  return { packType, cards, rarityCounts, totalRating };
}

// =========================
// Zustand store
// =========================
export const useGameStore = create((set) => ({
  coins: 1000, // starting coins
  collection: [],
  history: [],
  muted: false, // add this since PackOpeningModal uses it

  addCoins: (amount) => set((state) => ({ coins: state.coins + amount })),
  spendCoins: (amount) =>
    set((state) => ({ coins: Math.max(0, state.coins - amount) })),

  addToCollection: (cards) =>
    set((state) => ({ collection: [...state.collection, ...cards] })),

  openPack: (packType, allPlayers) =>
    set((state) => {
      const pack = rollPack(packType, allPlayers);
      return {
        coins: state.coins - PACKS[packType].price,
        collection: [...state.collection, ...pack.cards],
        history: [...state.history, pack],
      };
    }),
}));
