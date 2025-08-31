import React from "react";
import { Link } from "react-router-dom";
import { players } from "../data/playersData";

export default function Collection() {
  return (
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
                className="inline-block mt-3 px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg"
              >
                View Profile
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
