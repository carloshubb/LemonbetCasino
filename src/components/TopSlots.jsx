import React from "react";

const slotGames = [
  {
    name: "Pool Star",
    provider: "Pragmatic",
    image: "https://images.unsplash.com/photo-1566563255308-753861417000?w=300",
    rtp: "96.5%",
  },
  {
    name: "Gems Bonanza",
    provider: "Pragmatic",
    image: "https://images.unsplash.com/photo-1757581560364-fa82a3bd094e?w=300",
    rtp: "96.8%",
  },
  {
    name: "Bang Bang",
    provider: "TeDa",
    image: "https://images.unsplash.com/photo-1643297854500-9ab373b39422?w=300",
    rtp: "95.2%",
  },
  {
    name: "Hot Coin",
    provider: "Mancala",
    image: "https://images.unsplash.com/photo-1768201493980-95066d0949a1?w=300",
    rtp: "96.1%",
  },
  {
    name: "Cash Me",
    provider: "Hacksaw",
    image: "https://images.unsplash.com/photo-1566563255308-753861417000?w=300",
    rtp: "96.3%",
  },
  {
    name: "Western Gold",
    provider: "Pragmatic",
    image: "https://images.unsplash.com/photo-1757581560364-fa82a3bd094e?w=300",
    rtp: "96.7%",
  },
  {
    name: "Cocorico",
    provider: "Vimplay",
    image: "https://images.unsplash.com/photo-1643297854500-9ab373b39422?w=300",
    rtp: "95.9%",
  },
  {
    name: "Book of Zombies",
    provider: "Galaxsys",
    image: "https://images.unsplash.com/photo-1768201493980-95066d0949a1?w=300",
    rtp: "96.4%",
  },
  {
    name: "Coin Odyssey",
    provider: "Zugi",
    image: "https://images.unsplash.com/photo-1566563255308-753861417000?w=300",
    rtp: "96.0%",
  },
  {
    name: "Lucky Cash",
    provider: "Holi",
    image: "https://images.unsplash.com/photo-1757581560364-fa82a3bd094e?w=300",
    rtp: "95.8%",
  },
  {
    name: "Joker Madness",
    provider: "Pragmatic",
    image: "https://images.unsplash.com/photo-1643297854500-9ab373b39422?w=300",
    rtp: "96.5%",
  },
  {
    name: "Maya Treasures",
    provider: "TeDa",
    image: "https://images.unsplash.com/photo-1768201493980-95066d0949a1?w=300",
    rtp: "96.2%",
  },
];

const TopSlots = () => {
  return (
    <section
      data-testid="top-slots-section"
      className="px-12 py-4  bg-[#1B1C25] "
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white uppercase tracking-tight">
          Top Slots
        </h2>
        <button
          data-testid="top-slots-show-all"
          className="text-sm text-gray-400 border border-gray-400 px-4 py-2 rounded-md hover:bg-gray-800 font-semibold  bg-[#1a1c1e] "
        >
          SHOW ALL
        </button>
      </div>

      <div
        className="flex flex-row gap-3 overflow-x-auto no-scrollbar 
        [-ms-overflow-style:none] [scrollbar-width:none] 
        [&::-webkit-scrollbar]:hidden"
      >
        {slotGames.map((game, index) => (
          <div
            key={index}
            data-testid={`slot-game-${index}`}
            className="group cursor-pointer relative min-w-[140px] sm:min-w-[160px] md:min-w-[180px] lg:min-w-[180px] flex-shrink-0"
          >
            <div
              className={`relative overflow-hidden rounded-2xl aspect-[3/4] ${game.bgColor} transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(123,255,0,0.3)] border border-white/5 group-hover:border-[#7bff00]/50`}
            >
              <div className="absolute inset-0 z-0">
                <img
                  src={game.image}
                  alt={game.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              </div>


              {game.provider === "KTA" && (
                <div className="absolute top-2 right-2 z-20 w-5 h-5 bg-red-600 rounded flex items-center justify-center border border-white/20">
                  <span className="text-[10px] text-white font-black italic">
                    KTA
                  </span>
                </div>
              )}


              <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity z-20">
                <span className="bg-black/60 backdrop-blur-md text-[#7bff00] text-[10px] font-bold px-1.5 py-0.5 rounded">
                  {game.rtp}
                </span>
              </div>


              <div className="absolute inset-x-0 bottom-0 p-3 z-10 flex flex-col items-center text-center">
                <h3 className="text-white text-base sm:text-xl font-black uppercase leading-tight tracking-tighter drop-shadow-md group-hover:text-[#7bff00] transition-colors">
                  {game.name}
                </h3>
                <p className="text-[11px] sm:text-[13px] font-bold text-white/60 tracking-widest mt-0.5">
                  {game.provider}
                </p>
              </div>


              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300 z-20">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#7bff00] rounded-full flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-transform duration-300">
                  <div className="w-0 h-0 border-t-[6px] sm:border-t-[8px] border-t-transparent border-l-[10px] sm:border-l-[12px] border-l-black border-b-[6px] sm:border-b-[8px] border-b-transparent ml-1" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TopSlots;