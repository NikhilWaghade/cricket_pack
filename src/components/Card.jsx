import React from 'react'
import { motion } from 'framer-motion'

const borderClass = {
  Common: 'card-border-common',
  Rare: 'card-border-rare',
  Epic: 'card-border-epic',
  Legend: 'card-border-legend',
}

export default function Card({ player }) {
  const p = player || {}
  return (
    <motion.div
      layout
      className={`w-44 h-64 rounded-xl glass p-3 flex flex-col items-center justify-between ${borderClass[p.tier] || ''}`}
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260 }}
    >
      <div className="w-full flex justify-between text-xs">
        <span className="font-semibold">{p.team}</span>
        <span className="font-semibold">{p.role}</span>
      </div>

      <img src={p.img || 'https://i.pravatar.cc/150'} alt={p.name} className="w-24 h-24 rounded-full object-cover shadow-lg" />

      <div className="text-center">
        <div className="font-bold text-sm">{p.name || 'Unknown'}</div>
        <div className="text-xs">Rating: {p.rating ?? '-'}</div>
      </div>
    </motion.div>
  )
}
