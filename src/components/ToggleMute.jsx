import React from 'react'

export default function ToggleMute({ muted, setMuted }) {
  return (
    <button
      onClick={() => setMuted(!muted)}
      className="px-3 py-1 glass rounded-full text-sm"
      aria-pressed={muted}
    >
      {muted ? '🔇 Muted' : '🔊 Sound'}
    </button>
  )
}
