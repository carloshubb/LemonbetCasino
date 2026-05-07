import React from "react";

const GameCard = ({ game, onClick }) => {
  // Safety check: return null if game is not provided
  if (!game) {
    return null;
  }

  const imageUrl = game.image || game.image_url || '/assets/games-not-found.png';
  const gameTitle = game.title || game.name || '';

  const handleClick = () => {
    if (onClick && game) {
      onClick(game);
    }
  };

  return (
    <div 
      onClick={handleClick}
      className="relative overflow-hidden rounded-2xl aspect-[3/4] transition-all duration-300 border border-white/5 group-hover:shadow-[0_0_20px_rgba(123,255,0,0.2)] cursor-pointer"
    >
      {/* Background Art / Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={imageUrl}
          alt={gameTitle}
          className="w-full h-full object-cover transition-all duration-500 blur-none group-hover:blur-md group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent group-hover:from-black/60 group-hover:via-black/10 transition-all duration-500" />
      </div>

      {/* Large Centered Play Button - Visible on Hover */}
      <div className="absolute inset-0 flex items-center justify-center z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <img src="/assets/play.png" alt="Play" className="w-10 h-10" />
      </div>

      {/* Title at Bottom - Visible on Hover */}
      <div className="absolute inset-x-0 bottom-4 px-4 z-10 flex flex-col items-center text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <h3 className="text-white text-[8px] sm:text-sm font-black uppercase leading-tight tracking-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
          {gameTitle}
        </h3>
      </div>
    </div>
  );
};

export default GameCard;
