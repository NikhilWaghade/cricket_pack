import React from "react";
import { Info } from "lucide-react";
import { PACKS } from "../utils/odds";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function PackCard({ type, onOpen }) {
  const cfg = PACKS[type];
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="card-glass card-shine p-5 relative overflow-hidden select-none"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        {/* subtle glow ring */}
        <div
          className="absolute -inset-16 blur-3xl opacity-40"
          style={{
            background:
              type === "gold"
                ? "radial-gradient(circle,#FFD70022,transparent 60%)"
                : type === "silver"
                ? "radial-gradient(circle,#c0c0c022,transparent 60%)"
                : "radial-gradient(circle,#cd7f3222,transparent 60%)",
          }}
        />
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-semibold capitalize">{type} Pack</h3>
          <p className="text-white/70">
            5 Players • Price: {cfg.price} coins
          </p>
        </div>
        <button
          onClick={() => onOpen(type)}
          className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10"
        >
          Open
        </button>
      </div>

      {/* Odds tooltip */}
      <div className="mt-4 text-sm text-white/80 flex items-center gap-2">
        <Info size={16} className="opacity-70" />
        <span>
          Odds → Common {cfg.odds[0]}%, Rare {cfg.odds[1]}%, Epic {cfg.odds[2]}%, Legend {cfg.odds[3]}%
        </span>
      </div>

      {/* New View Details Link */}
      <div className="mt-4">
        <Link
          to={`/pack/${type}`}
          className="text-indigo-400 hover:text-indigo-300 underline text-sm"
        >
          View Details
        </Link>
      </div>
    </motion.div>
  );
}
