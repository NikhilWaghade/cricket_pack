import React, { useState } from "react";
import { motion } from "framer-motion";
import PackCard from "../components/PackCard";
import PackOpeningModal from "../components/PackOpeningModal";
import { Link } from "react-router-dom"; 

export default function Home() {
  const [coins, setCoins] = useState(1000);
  const [modal, setModal] = useState({ open: false, type: null });

  const handleOpen = (type) => {
    setModal({ open: true, type });
  };

   const players = [
  {
    id: 1,
    name: "Virat Kohli",
    image:
      "https://w7.pngwing.com/pngs/193/525/png-transparent-virat-kohli-cricket-player.png",
    role: "Batsman",
  },
  {
    id: 2,
    name: "Rohit Sharma",
    image:
      "https://i.pinimg.com/736x/a5/6e/f0/a56ef0d7971200d18a05097876146d35.jpg",
    role: "Batsman",
  },
  {
    id: 3,
    name: "MS Dhoni",
    image:
      "https://pbs.twimg.com/media/FBgAdfKVkAU4_Dc.jpg:large",
    role: "Wicketkeeper",
  },
  {
    id: 4,
    name: "Jasprit Bumrah",
    image:
      "https://pbs.twimg.com/media/FF3J0kkUcAUGSk0?format=jpg&name=large",
    role: "Bowler",
  },
  {
    id: 5,
    name: "Hardik Pandya",
    image:
      "https://www.pngguru.in/storage/uploads/images/hardik-pandya-png-transparent-images-hd_1739277371_861311072.webp",
    role: "All-Rounder",
  },
  {
    id: 6,
    name: "Shubman Gill",
    image:
      "https://i.pinimg.com/736x/ac/0b/f1/ac0bf1b1f9450b562fb3b208f228aade.jpg",
    role: "Batsman",
  },
]; 



  return (
    <div className="max-w-7xl mx-auto px-4 py-10 text-white">
      {/* Hero Section */}
      <section className="text-center mb-12">
        <motion.h1
          className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-yellow-400 to-red-500 bg-clip-text text-transparent"
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          Cricket Card Pack–Opening Game
        </motion.h1>
        <p className="mt-4 text-white/80 text-lg max-w-2xl mx-auto">
          Collect legendary players, unlock rare cards, and build your dream XI.
          Experience the thrill of pack openings with cinematic reveals.
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-6 px-6 py-3 rounded-2xl bg-gradient-to-r from-yellow-400 to-red-500 font-semibold shadow-lg"
        >
          Start Playing
        </motion.button>
      </section>

      {/* Coins Bar */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold">Pack Store</h2>
        <div className="px-5 py-2 rounded-xl bg-white/10 border border-white/20 shadow-lg">
          Coins: {coins}
        </div>
      </div>

      {/* Pack Store Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <PackCard type="bronze" onOpen={handleOpen} />
        <PackCard type="silver" onOpen={handleOpen} />
        <PackCard type="gold" onOpen={handleOpen} />
      </div>

      {/* Modal */}
      <PackOpeningModal
        open={modal.open}
        packType={modal.type}
        onClose={() => setModal({ open: false, type: modal.type })}
      />

      {/* Featured Players */}
      <div className="p-6">
      <h2 className="text-2xl font-bold text-white mb-6">My Cricket Collection</h2>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {players.map((player) => (
          <div
            key={player.id}
            className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-lg overflow-hidden hover:scale-105 transform transition duration-300"
          >
            {/* Image */}
            <div className="w-full h-56 overflow-hidden">
              <img
                src={player.image}
                alt={player.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content */}
            <div className="p-4 text-white">
              <h3 className="text-lg font-semibold">{player.name}</h3>
              <p className="text-gray-300">{player.role}</p>
              <Link
                to={`/player/${player.id}`}
                className="mt-3 inline-block px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg"
              >
                View Profile
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>

      {/* How It Works */}
      <section className="mt-16 card-glass p-6 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10">
        <h2 className="text-2xl font-semibold mb-4">How it works</h2>
        <ul className="space-y-3 text-white/80 text-sm">
          <li>⚡ Open packs with cinematic shake & glowing effects.</li>
          <li>✨ Cards flip one by one with dramatic reveal animations.</li>
          <li>🌟 Rare cards shine brighter with extra glow effects.</li>
          <li>🔁 Duplicates upgrade stars → max 5⭐, then convert to coins.</li>
          <li>🏆 Build your dream XI and climb the leaderboard.</li>
        </ul>
      </section>

      {/* Coming Soon Section */}
      <section className="mt-16 text-center">
        <h2 className="text-2xl font-semibold">Coming Soon 🚀</h2>
        <p className="text-white/70 max-w-xl mx-auto mt-2">
          Multiplayer tournaments, trading system, and global leaderboards are
          on the way. Stay tuned for more hype!
        </p>
      </section>
    </div>
  );
}
