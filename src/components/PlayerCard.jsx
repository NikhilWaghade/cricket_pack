import React from 'react'
import { motion } from 'framer-motion'


const tierCls = (t)=> ({
'Common':'rarity-common', 'Rare':'rarity-rare', 'Epic':'rarity-epic', 'Legend':'rarity-legend'
}[t] || 'rarity-common')


export default function PlayerCard({card, big=false}) {
return (
<motion.div layout className={`card-metal ${tierCls(card.tier)} card-glass ${big?'p-5':'p-3'} w-full`}>
<div className="flex gap-3 items-center">
<img src={card.photo} alt={card.name} className={`rounded-xl object-contain ${big?'w-24 h-24':'w-12 h-12'}`} />
<div className="flex-1">
<div className="flex items-center justify-between">
<h4 className={`font-semibold ${big?'text-xl':'text-base'}`}>{card.name}</h4>
<span className="text-white/70 text-sm">{card.team}</span>
</div>
<div className="flex items-center gap-3 text-sm mt-1">
<span className="px-2 py-0.5 rounded bg-white/10">{card.role}</span>
<span className="px-2 py-0.5 rounded bg-white/10">Rating {card.rating}</span>
<span className="px-2 py-0.5 rounded bg-white/10">{card.tier}</span>
</div>
</div>
</div>
</motion.div>
)
}