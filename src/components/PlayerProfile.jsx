import React from "react";
import { useParams, Link } from "react-router-dom";

const players = [
  {
    id: 1,
    name: "Virat Kohli",
    image:
      "https://w7.pngwing.com/pngs/193/525/png-transparent-virat-kohli-cricket-player.png",
    role: "Batsman",
    description:
      "Virat Kohli is one of the greatest batsmen in cricket history, known for his consistency and aggression.",
    stats: { matches: 500, runs: 24000, average: 57.0 },
  },
  {
    id: 2,
    name: "Rohit Sharma",
    image:
      "https://i.pinimg.com/736x/a5/6e/f0/a56ef0d7971200d18a05097876146d35.jpg",
    role: "Batsman",
    description:
      "Rohit Sharma, known as the Hitman, holds the record for the highest individual score in ODIs.",
    stats: { matches: 430, runs: 17000, average: 48.2 },
  },
  {
    id: 3,
    name: "MS Dhoni",
    image: "https://pbs.twimg.com/media/FBgAdfKVkAU4_Dc.jpg:large",
    role: "Wicketkeeper",
    description:
      "MS Dhoni, Captain Cool, led India to 2007 T20 & 2011 ODI World Cup wins.",
    stats: { matches: 538, runs: 17000, average: 45.5 },
  },
  {
    id: 4,
    name: "Jasprit Bumrah",
    image: "https://pbs.twimg.com/media/FF3J0kkUcAUGSk0?format=jpg&name=large",
    role: "Bowler",
    description:
      "Jasprit Bumrah is India’s strike bowler, known for deadly yorkers and accuracy in death overs.",
    stats: { matches: 300, wickets: 450, economy: 4.7 },
  },
  {
    id: 5,
    name: "Hardik Pandya",
    image:
      "https://www.pngguru.in/storage/uploads/images/hardik-pandya-png-transparent-images-hd_1739277371_861311072.webp",
    role: "All-Rounder",
    description:
      "Hardik Pandya is an explosive all-rounder with match-winning ability in batting and bowling.",
    stats: { matches: 250, runs: 5000, wickets: 200 },
  },
  {
    id: 6,
    name: "Shubman Gill",
    image:
      "https://i.pinimg.com/736x/ac/0b/f1/ac0bf1b1f9450b562fb3b208f228aade.jpg",
    role: "Batsman",
    description:
      "Shubman Gill is India’s rising star with solid technique and aggressive stroke play.",
    stats: { matches: 100, runs: 4000, average: 50.2 },
  },
];

export default function PlayerProfile() {
  const { id } = useParams();
  const player = players.find((p) => p.id === parseInt(id));

  if (!player) {
    return (
      <div className="p-6 text-white">
        <h2 className="text-2xl font-bold">Player Not Found</h2>
        <Link to="/" className="text-indigo-400 underline">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-3xl mx-auto text-white">
      {/* Player Image */}
      <div className="w-full h-72 rounded-xl overflow-hidden shadow-lg">
        <img
          src={player.image}
          alt={player.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Player Info */}
      <div className="mt-6">
        <h2 className="text-3xl font-bold">{player.name}</h2>
        <p className="text-indigo-300">{player.role}</p>
        <p className="mt-4 text-gray-300">{player.description}</p>

        {/* Stats */}
        <div className="mt-6 grid grid-cols-3 gap-4 text-center">
          {player.stats.matches && (
            <div className="bg-white/10 p-4 rounded-lg">
              <h4 className="text-lg font-bold">{player.stats.matches}</h4>
              <p className="text-gray-400">Matches</p>
            </div>
          )}
          {player.stats.runs && (
            <div className="bg-white/10 p-4 rounded-lg">
              <h4 className="text-lg font-bold">{player.stats.runs}</h4>
              <p className="text-gray-400">Runs</p>
            </div>
          )}
          {player.stats.average && (
            <div className="bg-white/10 p-4 rounded-lg">
              <h4 className="text-lg font-bold">{player.stats.average}</h4>
              <p className="text-gray-400">Average</p>
            </div>
          )}
          {player.stats.wickets && (
            <div className="bg-white/10 p-4 rounded-lg">
              <h4 className="text-lg font-bold">{player.stats.wickets}</h4>
              <p className="text-gray-400">Wickets</p>
            </div>
          )}
          {player.stats.economy && (
            <div className="bg-white/10 p-4 rounded-lg">
              <h4 className="text-lg font-bold">{player.stats.economy}</h4>
              <p className="text-gray-400">Economy</p>
            </div>
          )}
        </div>

        <Link
          to="/"
          className="inline-block mt-6 px-4 py-2 bg-indigo-500 hover:bg-indigo-600 rounded-lg"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
