import React from 'react'

export default function Modal({ open, onClose, children }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60" onClick={onClose}></div>
      <div className="relative p-6 rounded-2xl glass max-w-4xl w-full mx-4">
        {children}
      </div>
    </div>
  )
}
