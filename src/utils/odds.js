export const PACKS = {
  bronze: { price: 100, odds: [70, 25, 4.5, 0.5] },
  silver: { price: 250, odds: [40, 45, 13, 2] },
  gold:   { price: 500, odds: [20, 50, 25, 5] },
};

export const TIERS = ['Common','Rare','Epic','Legend'];

export function rollRarity(odds) {
  const r = Math.random() * 100;
  let acc = 0;
  for (let i = 0; i < odds.length; i++) {
    acc += odds[i];
    if (r <= acc) return TIERS[i];
  }
  return 'Common';
}

export function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * rollPack(packType, allPlayers)
 * returns: { packType, cards: [playerObj,...], rarityCounts, totalRating }
 */
export function rollPack(packType, allPlayers) {
  const cfg = PACKS[packType];
  const cards = [];
  const rarityCounts = { Common:0, Rare:0, Epic:0, Legend:0 };
  if (!cfg) throw new Error('Unknown pack type ' + packType);
  for (let i = 0; i < 5; i++) {
    const rarity = rollRarity(cfg.odds);
    const pool = allPlayers.filter(p => p.tier === rarity);
    const card = pool.length ? pickRandom(pool) : pickRandom(allPlayers);
    cards.push(card);
    rarityCounts[rarity] = (rarityCounts[rarity] || 0) + 1;
  }
  const totalRating = cards.reduce((a,c)=>a+(c.rating||0),0);
  return { packType, cards, rarityCounts, totalRating };
}
