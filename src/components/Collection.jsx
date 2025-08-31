import React, { useMemo, useState } from 'react'
import { useGameStore } from '../state/useGameStore'
import PlayerCard from '../components/PlayerCard'


export default function Collection(){
const { inventory } = useGameStore()
const [query, setQuery] = useState('')
const [tier, setTier] = useState('All')
const items = useMemo(()=> Object.values(inventory).map(v=>v.card), [inventory])
const filtered = items.filter(c => (tier==='All' || c.tier===tier) && (c.name.toLowerCase().includes(query.toLowerCase()) || c.team.toLowerCase().includes(query.toLowerCase())))


return (
<div className="max-w-7xl mx-auto px-4 py-8">
<div className="flex flex-wrap gap-3 items-center mb-4">
<input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search name/team" className="px-3 py-2 rounded-lg bg-white/10 border border-white/10"/>
<select value={tier} onChange={e=>setTier(e.target.value)} className="px-3 py-2 rounded-lg bg-white/10 border border-white/10">
{['All','Common','Rare','Epic','Legend'].map(t=> <option key={t}>{t}</option>)}
</select>
<div className="text-white/60 text-sm ml-auto">Total: {filtered.length}</div>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
{filtered.map(card=> <PlayerCard key={card.id} card={card}/>) }
</div>
</div>
)
}