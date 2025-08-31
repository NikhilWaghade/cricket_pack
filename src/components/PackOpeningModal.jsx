import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PlayerCard from "./PlayerCard";
import { useGameStore } from "../state/useGameStore";


export default function PackOpeningModal({ open, onClose, packType }) {
  const { openPack, muted } = useGameStore();
  const [stage, setStage] = useState("idle"); 
  const [result, setResult] = useState(null);
  const [revealed, setRevealed] = useState([
    false,
    false,
    false,
    false,
    false,
  ]);

  useEffect(() => {
    if (!open) return;
    setStage("shaking");

    const t1 = setTimeout(() => setStage("explode"), 1400);
    const t2 = setTimeout(() => {
      const r = openPack(packType);
      setResult(r);
      setStage("reveal");
      // stagger flip-in
      r.cards.forEach((_, i) =>
        setTimeout(
          () =>
            setRevealed((prev) =>
              prev.map((v, idx) => (idx === i ? true : v))
            ),
          400 + i * 350
        )
      );
    }, 1800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [open, packType, openPack]);

  if (!open) return null;

  const rareHit = result?.cards?.some(
    (c) => c.tier === "Legend" || c.tier === "Epic"
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
      <div className="absolute inset-0 pointer-events-none">
        {/* background sparks when rare */}
        {rareHit && (
          <div
            className="absolute inset-0 animate-pulse opacity-60"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, rgba(253,230,138,0.15), transparent 60%)",
            }}
          />
        )}
      </div>

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ opacity: 0 }}
        className="max-w-5xl w-full px-6"
      >
        {/* Cinematic pack */}
        <div className="flex flex-col items-center">
          <motion.div
            animate={
              stage === "shaking"
                ? { rotate: [-3, 3, -2, 2, 0], scale: [1, 1.03, 1, 1.02, 1] }
                : {}
            }
            transition={{ repeat: stage === "shaking" ? 3 : 0, duration: 0.4 }}
            className="w-60 h-40 card-glass card-shine flex items-center justify-center border-2 border-white/20"
          >
            <span className="tracking-widest">{packType.toUpperCase()} PACK</span>
          </motion.div>

          {stage === "explode" && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1.2, opacity: 1 }}
              className="mt-4 w-40 h-40 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,255,255,0.9), rgba(255,255,255,0.0) 60%)",
              }}
            />
          )}

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {(result?.cards || new Array(5).fill(null)).map((card, idx) => (
              <AnimatePresence key={idx}>
                <motion.div
                  initial={{ rotateY: 0 }}
                  animate={revealed[idx] ? { rotateY: 180 } : { rotateY: 0 }}
                  transition={{ duration: 0.6 }}
                  style={{ transformStyle: "preserve-3d" }}
                  className="[perspective:1000px] relative w-full h-full"
                >
                  {/* Back of card */}
                  <div
                    className="absolute inset-0 card-glass rounded-2xl flex items-center justify-center"
                    style={{ backfaceVisibility: "hidden" }}
                  >
                    <span className="opacity-70">Flip</span>
                  </div>

                  {/* Front of card */}
                  <div
                    className="absolute inset-0"
                    style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}
                  >
                    <PlayerCard card={card} big />
                  </div>
                </motion.div>
              </AnimatePresence>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
