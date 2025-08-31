import React, { useState } from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import { useGameStore } from "./state/useGameStore";
import Collection from "./pages/Collection";
import { SoundToggle } from "./components/SoundToggle";
import Home from "./pages/Home";
import PlayerProfile from "./components/PlayerProfile";
import PackDetail from "./components/PackDetail"

export default function App() {
  const { coins } = useGameStore();
  const [modal, setModal] = useState({ open: false, type: "bronze" });

  return (
    <div className="min-h-screen text-white">
      {/* Navbar */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-black/30 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <NavLink to="/" className="text-xl font-bold tracking-wide">
            Cricket Packs
          </NavLink>
          <nav className="flex items-center gap-4">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `px-3 py-1 rounded-lg ${
                  isActive ? "bg-white/10" : "hover:bg-white/5"
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/collection"
              className={({ isActive }) =>
                `px-3 py-1 rounded-lg ${
                  isActive ? "bg-white/10" : "hover:bg-white/5"
                }`
              }
            >
              My Collection
            </NavLink>
            <SoundToggle />
          </nav>
        </div>
      </header>

      {/* Routes */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          {/* <Route path="/" element={<Collection />} /> */}
        <Route path="/collection" element={<Collection />} />
        <Route path="/player/:id" element={<PlayerProfile />} />
        <Route path="/pack/:type" element={<PackDetail />} />
        </Routes>
      </main>
    </div>
  );
}
