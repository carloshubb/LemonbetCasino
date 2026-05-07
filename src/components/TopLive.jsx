import React from "react";
import GameCard from "./GameCard";


const liveGames = [
  {
    name: "Sakura Roulette",
    provider: "Ezugi",
    image: "https://images.unsplash.com/photo-1592602944193-0848995f4b5a?w=300",
    live: true,
  },
  {
    name: "Arabic Roulette",
    provider: "Evolution",
    image: "https://images.unsplash.com/photo-1625888791210-40ea41c1d0f3?w=300",
    live: true,
  },
  {
    name: "Royal Roulette",
    provider: "Pragmatic",
    image: "https://images.unsplash.com/photo-1766711081731-3f1d0de7fd98?w=300",
    live: true,
  },
  {
    name: "Techno Auto",
    provider: "Vivo",
    image: "https://images.unsplash.com/photo-1759701547315-cc8b7f2100f3?w=300",
    live: true,
  },
  {
    name: "Replay Roulette",
    provider: "Evolution",
    image: "https://images.unsplash.com/photo-1592602944193-0848995f4b5a?w=300",
    live: true,
  },
  {
    name: "Blackjack Pro",
    provider: "Ezugi",
    image: "https://images.unsplash.com/photo-1625888791210-40ea41c1d0f3?w=300",
    live: true,
  },
  {
    name: "Monaco Roulette",
    provider: "Pragmatic",
    image: "https://images.unsplash.com/photo-1766711081731-3f1d0de7fd98?w=300",
    live: true,
  },
  {
    name: "Live Casino",
    provider: "Evolution",
    image: "https://images.unsplash.com/photo-1759701547315-cc8b7f2100f3?w=300",
    live: true,
  },
  {
    name: "Russian Baccarat",
    provider: "Ezugi",
    image: "https://images.unsplash.com/photo-1592602944193-0848995f4b5a?w=300",
    live: true,
  },
  {
    name: "Cricket Live",
    provider: "Vivo",
    image: "https://images.unsplash.com/photo-1625888791210-40ea41c1d0f3?w=300",
    live: true,
  },
  
];
const TopLive = () => {
  return (
    <section
      data-testid="top-live-section"
      className="px-12 pt-4 pb-12 bg-[#1B1C25] rounded-b-2xl"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white uppercase tracking-tight">
          Top Live
        </h2>
        <button
          data-testid="top-live-show-all"
          className="text-sm text-gray-400 border border-gray-400 px-4 py-2 rounded-md hover:bg-gray-800 font-semibold  bg-[#1a1c1e] "
        >
          SHOW ALL
        </button>
      </div>

      <div
        className="flex flex-row gap-4 overflow-x-auto pb-6 hide-scrollbar pt-2 " >
        {liveGames.map((game, index) => (
          <div
            key={index}
            data-testid={`live-game-${index}`}
            className="group cursor-pointer relative min-w-[180px] flex-shrink-0"
          >
            <GameCard game={game} showLiveBadge={true} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default TopLive;
