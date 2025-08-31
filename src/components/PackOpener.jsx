import React, { useState } from 'react'
import { PACK_CONFIG, openPack } from '../utils/rng'
import playersData from '../data/players.json'
import { useCollection } from '../context/CollectionContext'
import Card from './Card'
import Modal from './Modal'
import { motion } from 'framer-motion'
import ToggleMute from '../components/ToggleMute'
import { Howl } from 'howler'

// preload sounds (place mp3s in public/sounds/)
const sOpen = new Howl({ src: ['/sounds/open.mp3'], volume: 0.6 })
const sFlip = new Howl({ src: ['/sounds/flip.mp3'], volume: 0.6 })
const sRare = new Howl({ src: ['/sounds/rare.mp3'], volume: 0.8 })

export default function PackOpener() {
  const [selectedPack, setSelectedPack] = useState('Bronze')
  const [opening, setOpening] = useState(false)
  const [results, setResults] = useState([])
  const [modalOpen, setModalOpen] = useState(false)
  const [muted, setMuted] = useState(false)
  const { addPlayers } = useCollection()

  function play(sound) {
    if (muted) return
    try {
      sound.play()
    } catch (e) {
      console.error('Sound play error:', e)
    }
  }

  async function handleOpen() {
    setOpening(true)
    play(sOpen)

    const res = openPack(playersData, selectedPack)
    // start with card backs
    setResults(res.map(r => ({ ...r, flipped: false })))

    // reveal sequentially
    for (let i = 0; i < res.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 700))
      setResults(prev => prev.map((it, idx) => (idx === i ? { ...it, flipped: true } : it)))
      play(sFlip)

      if (['Epic', 'Legend'].includes(res[i].tier)) {
        play(sRare)
        await new Promise((resolve) => setTimeout(resolve, 400))
      }
    }

    // save to collection and open results modal
    addPlayers(res)
    setOpening(false)
    setModalOpen(true)
  }

  return (
    <div className="p-6 glass rounded-2xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">Pack Opener</h2>
        <ToggleMute muted={muted} setMuted={setMuted} />
      </div>

      {/* Pack options */}
      <div className="flex gap-4 mb-6">
        {Object.keys(PACK_CONFIG).map(k => (
          <button
            key={k}
            disabled={opening}
            className={`p-4 rounded-xl glass ${selectedPack === k ? 'ring-2 ring-white/30' : ''}`}
            onClick={() => setSelectedPack(k)}
          >
            <div className="font-semibold">{k}</div>
            <div className="text-sm">Price: {PACK_CONFIG[k].price}</div>
            <div className="text-xs mt-1">Odds: {PACK_CONFIG[k].odds.join('/')}</div>
          </button>
        ))}
      </div>

      {/* Open pack CTA */}
      <div className="flex gap-4 items-center">
        <button
          className="px-6 py-3 rounded-lg bg-gradient-to-r from-yellow-600 to-yellow-300 font-bold"
          onClick={handleOpen}
          disabled={opening}
        >
          {opening ? 'Opening...' : `Open ${selectedPack} Pack`}
        </button>

        <div className="text-sm text-gray-300">Pack size: {PACK_CONFIG[selectedPack].size}</div>
      </div>

      {/* Results grid */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-5 gap-4">
        {results.length === 0 ? (
          <div className="col-span-full text-sm text-gray-400">No active pack. Click Open.</div>
        ) : (
          results.map((r, idx) => (
            <motion.div
              key={idx}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              <div className="w-44 h-64">
                {r.flipped ? (
                  <Card player={r} />
                ) : (
                  <div className="w-44 h-64 rounded-xl flex items-center justify-center bg-black/30">
                    <div className="text-sm">Card Back</div>
                  </div>
                )}
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Modal with final results */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
        <h3 className="text-xl font-bold mb-4">Pack Results</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {results.map((r, idx) => (
            <Card key={idx} player={r} />
          ))}
        </div>

        <div className="mt-4 flex justify-end">
          <button className="px-4 py-2 rounded-md bg-white/10" onClick={() => setModalOpen(false)}>Close</button>
        </div>
      </Modal>
    </div>
  )
}
