import React from "react";
import { useParams, Link } from "react-router-dom";
import { PACKS } from "../utils/odds";

export default function PackDetail() {
  const { type } = useParams();
  const pack = PACKS[type];

  if (!pack) {
    return (
      <div className="p-6 text-white">
        <h2 className="text-2xl font-bold">Pack Not Found</h2>
        <Link to="/" className="text-indigo-400 underline">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-3xl mx-auto text-white">
      <h2 className="text-3xl font-bold capitalize mb-4">{type} Pack</h2>
      <p className="text-gray-300 mb-4">
        Price: {pack.price} coins • Contains {pack.count || 5} players
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white/10 p-4 rounded-lg text-center">
          <h4 className="text-lg font-bold">{pack.odds[0]}%</h4>
          <p className="text-gray-400">Common</p>
        </div>
        <div className="bg-white/10 p-4 rounded-lg text-center">
          <h4 className="text-lg font-bold">{pack.odds[1]}%</h4>
          <p className="text-gray-400">Rare</p>
        </div>
        <div className="bg-white/10 p-4 rounded-lg text-center">
          <h4 className="text-lg font-bold">{pack.odds[2]}%</h4>
          <p className="text-gray-400">Epic</p>
        </div>
        <div className="bg-white/10 p-4 rounded-lg text-center">
          <h4 className="text-lg font-bold">{pack.odds[3]}%</h4>
          <p className="text-gray-400">Legend</p>
        </div>
      </div>

      <Link
        to="/"
        className="inline-block mt-6 px-4 py-2 bg-indigo-500 hover:bg-indigo-600 rounded-lg"
      >
        Back to Home
      </Link>
    </div>
  );
}
