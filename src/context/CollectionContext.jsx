import React, { createContext, useContext, useEffect, useState, useMemo } from "react";

// --- Helpers ---
const STORAGE_KEY = "collection";

function loadCollection() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed && typeof parsed === "object"
      ? { items: parsed.items || [], summary: parsed.summary || {} }
      : { items: [], summary: {} };
  } catch {
    return { items: [], summary: {} };
  }
}

function saveCollection(collection) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(collection));
  } catch (err) {
    console.error("Failed to save collection:", err);
  }
}

// --- Context ---
const CollectionContext = createContext(null);

export function useCollection() {
  const ctx = useContext(CollectionContext);
  if (!ctx) {
    throw new Error("useCollection must be used within a CollectionProvider");
  }
  return ctx;
}

export default function CollectionProvider({ children }) {
  const [collection, setCollection] = useState(loadCollection);

  useEffect(() => {
    saveCollection(collection);
  }, [collection]);

  // Add players (with duplicate handling)
  function addPlayers(players) {
    setCollection((prev) => {
      const items = [...prev.items];
      const summary = { ...prev.summary };

      players.forEach((p) => {
        const idx = items.findIndex((i) => i.id === p.id);
        if (idx > -1) {
          // duplicate → convert to coins (or XP)
          summary.coins = (summary.coins || 0) + Math.round(p.rating / 10);
        } else {
          items.push({ ...p, obtainedAt: Date.now() });
        }
      });

      return { items, summary };
    });
  }

  const value = useMemo(
    () => ({ collection, addPlayers, setCollection }),
    [collection]
  );

  return (
    <CollectionContext.Provider value={value}>
      {/* text-white ensures all children text is white by default */}
      <div className="text-white">
        {children}
      </div>
    </CollectionContext.Provider>
  );
}
