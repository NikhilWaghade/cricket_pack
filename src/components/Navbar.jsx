import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { Menu, X, Search, PackageOpen, Layers, Database } from 'lucide-react'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const linkCls = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium tracking-wide transition ${
      isActive
        ? 'bg-white/10 text-white'
        : 'text-white/80 hover:text-white hover:bg-white/5'
    }`

  function onSearch(e) {
    e.preventDefault()
    if (!query.trim()) return
    // navigate to collection with prefilled search via hash
    navigate(`/collection#q=${encodeURIComponent(query.trim())}`)
    setOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-[#070b13]/70 border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center gap-4">
        {/* Left: Logo + Mobile toggle */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-white/5"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
        <NavLink to="/" className="text-lg font-bold tracking-wider">
          <span className="text-sky-400">cricket</span>
          <span className="text-white">packs</span>
        </NavLink>

        {/* Center: Nav links */}
        <nav className="hidden md:flex items-center gap-1 ml-4">
          <NavLink to="/" className={linkCls}>
            Home
          </NavLink>
          <NavLink to="/packs" className={linkCls}>
            <span className="inline-flex items-center gap-1">
              <PackageOpen size={16} /> Pack Simulator
            </span>
          </NavLink>
          <NavLink to="/collection" className={linkCls}>
            <span className="inline-flex items-center gap-1">
              <Database size={16} /> My Collection
            </span>
          </NavLink>
          <NavLink to="/odds" className={linkCls}>
            <span className="inline-flex items-center gap-1">
              <Layers size={16} /> Odds
            </span>
          </NavLink>
        </nav>

        {/* Right: search */}
        <form
          onSubmit={onSearch}
          className="ml-auto hidden md:flex items-center gap-2"
        >
          <div className="relative">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search players..."
              className="w-64 bg-white/5 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-sm placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/20 text-white"
            />
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50"
            />
          </div>
        </form>
      </div>

      {/* Mobile sheet */}
      {open && (
        <div className="md:hidden absolute left-0 right-0 top-16 bg-[#0b0f1a] border-b border-white/10 shadow-xl">
          <div className="px-4 py-4 flex flex-col gap-2">
            <NavLink to="/" className={linkCls} onClick={() => setOpen(false)}>
              Home
            </NavLink>
            <NavLink
              to="/packs"
              className={linkCls}
              onClick={() => setOpen(false)}
            >
              Pack Simulator
            </NavLink>
            <NavLink
              to="/collection"
              className={linkCls}
              onClick={() => setOpen(false)}
            >
              My Collection
            </NavLink>
            <NavLink
              to="/odds"
              className={linkCls}
              onClick={() => setOpen(false)}
            >
              Odds
            </NavLink>
            <form onSubmit={onSearch} className="pt-2">
              <div className="relative">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search players..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-sm placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/20 text-white"
                />
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50"
                />
              </div>
            </form>
          </div>
        </div>
      )}
    </header>
  )
}
