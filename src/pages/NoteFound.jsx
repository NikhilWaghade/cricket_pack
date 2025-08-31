import React from 'react'
import { NavLink } from 'react-router-dom'
export default function NotFound(){
return (
<div className="min-h-[50vh] flex flex-col items-center justify-center text-center">
<h2 className="text-3xl font-bold mb-2">404 – Page Not Found</h2>
<p className="text-white/70 mb-4">The page you are looking for does not exist.</p>
<NavLink to="/" className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20">Go Home</NavLink>
</div>
)
}