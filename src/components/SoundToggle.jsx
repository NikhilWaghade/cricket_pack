import React, { useEffect, useRef } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { useGameStore } from '../state/useGameStore'


export function SoundToggle(){
const { muted, toggleMute } = useGameStore()
return (
<button onClick={toggleMute} className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 flex items-center gap-2">
{muted ? <VolumeX size={16}/> : <Volume2 size={16}/>}
<span className="text-sm">{muted? 'Muted':'Sound'}</span>
</button>
)
}