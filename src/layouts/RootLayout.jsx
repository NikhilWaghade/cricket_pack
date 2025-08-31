import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'


export default function RootLayout(){
return (
<div className="min-h-screen text-white bg-gradient-to-b from-[#0a0f1c] via-[#0b1222] to-[#0b0f1a]">
<Navbar />
<main className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6">
<Outlet />
</main>
<footer className="border-t border-white/10 mt-10">
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-xs text-white/60 flex items-center justify-between">
<span>© {new Date().getFullYear()} Cricket Packs</span>
<span className="opacity-70">Built with React • Tailwind • Framer Motion</span>
</div>
</footer>
</div>
)
}