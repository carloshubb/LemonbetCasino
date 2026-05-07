import React, { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const bannerSlides = [
  {
    id: 1,
    title: "",
    subtitle: "",
    buttonText: "",
    image:
      "/assets/banner/desktop-slider-1.png",
    leagues: ["⚽", "🏆", "⚡", "🎯"],
  },
  {
    id: 2,
    title: "",
    subtitle: "",
    buttonText: "",
    image:
      "/assets/banner/desktop-slider-2.png",
    leagues: ["⚽", "🏆", "⚡", "🎯"],
  },
  {
    id: 3,
    title: "",
    subtitle: "",
    buttonText: "",
    image:
      "/assets/banner/desktop-slider-3.png",
    leagues: ["⚽", "🏆", "⚡", "🎯"],
  },
  {
    id: 4,
    title: "SEASON STARTED!",
    subtitle: "Catch the best European matches",
    buttonText: "BET AND WIN BIG!",
    image:
      "https://images.unsplash.com/photo-1767729790212-661953ecaa90?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwxfHxzb2NjZXIlMjBmb290YmFsbCUyMHN0YWRpdW0lMjBFdXJvcGVhbiUyMHNwb3J0c3xlbnwwfHx8fDE3Njg2NzQ4MTN8MA&ixlib=rb-4.1.0&q=85",
    leagues: ["⚽", "🏆", "⚡", "🎯"],
  },
  {
    id: 5,
    title: "LIVE BETTING!",
    subtitle: "Bet on live matches now",
    buttonText: "JOIN THE ACTION!",
    image:
      "https://images.unsplash.com/photo-1747213286331-0f00410a62e2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwyfHxzb2NjZXIlMjBmb290YmFsbCUyMHN0YWRpdW0lMjBFdXJvcGVhbiUyMHNwb3J0c3xlbnwwfHx8fDE3Njg2NzQ4MTN8MA&ixlib=rb-4.1.0&q=85",
    leagues: ["🏅", "⭐", "💫", "🔥"],
  },
  {
    id: 6,
    title: "CHAMPIONS LEAGUE!",
    subtitle: "Watch the biggest games",
    buttonText: "BET NOW!",
    image:
      "https://images.unsplash.com/photo-1747213286332-b9b1d79cf889?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwzfHxzb2NjZXIlMjBmb290YmFsbCUyMHN0YWRpdW0lMjBFdXJvcGVhbiUyMHNwb3J0c3xlbnwwfHx8fDE3Njg2NzQ4MTN8MA&ixlib=rb-4.1.0&q=85",
    leagues: ["🎪", "🎨", "🌟", "✨"],
  },
  {
    id: 7,
    title: "PREMIER LEAGUE!",
    subtitle: "Top English football action",
    buttonText: "PLACE YOUR BET!",
    image:
      "https://images.unsplash.com/photo-1767729790212-661953ecaa90?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwxfHxzb2NjZXIlMjBmb290YmFsbCUyMHN0YWRpdW0lMjBFdXJvcGVhbiUyMHNwb3J0c3xlbnwwfHx8fDE3Njg2NzQ4MTN8MA&ixlib=rb-4.1.0&q=85",
    leagues: ["👑", "🏴󠁧󠁢󠁥󠁮󠁧󠁿", "⚡", "🎭"],
  },
  {
    id: 8,
    title: "LA LIGA FEVER!",
    subtitle: "Spanish football excellence",
    buttonText: "START BETTING!",
    image:
      "https://images.unsplash.com/photo-1747213286331-0f00410a62e2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwyfHxzb2NjZXIlMjBmb290YmFsbCUyMHN0YWRpdW0lMjBFdXJvcGVhbiUyMHNwb3J0c3xlbnwwfHx8fDE3Njg2NzQ4MTN8MA&ixlib=rb-4.1.0&q=85",
    leagues: ["🇪🇸", "⭐", "🎯", "🏆"],
  },
  {
    id: 9,
    title: "BUNDESLIGA ACTION!",
    subtitle: "German football at its best",
    buttonText: "BET TODAY!",
    image:
      "https://images.unsplash.com/photo-1747213286332-b9b1d79cf889?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwzfHxzb2NjZXIlMjBmb290YmFsbCUyMHN0YWRpdW0lMjBFdXJvcGVhbiUyMHNwb3J0c3xlbnwwfHx8fDE3Njg2NzQ4MTN8MA&ixlib=rb-4.1.0&q=85",
    leagues: ["🇩🇪", "⚽", "💪", "🔥"],
  },
];

const HeroBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [nextSlide, setNextSlide] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [currentSlide, isPaused]);

  const handleNext = () => {
    if (!isAnimating) {
      setCurrentSlide((prev) => (prev + 1) % bannerSlides.length);
    }
  };

  const handlePrev = () => {
    if (!isAnimating) {
      setCurrentSlide(
        (prev) => (prev - 1 + bannerSlides.length) % bannerSlides.length,
      );
    }
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = () => {
    if (touchStartX.current - touchEndX.current > 50) handleNext();
    if (touchEndX.current - touchStartX.current > 50) handlePrev();
  };

  const slide = bannerSlides[currentSlide];

  return (
    <div
      className="relative mt-2 md:mt-4 h-[200px] border-t w-full border-b border-[#3a3a3d] sm:h-[250px] md:h-[400px] overflow-hidden  rounded-2xl font-sans group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >

      <div
        className="flex h-full transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {bannerSlides.map((slide) => (
          <div
            key={slide.id}
            className="relative min-w-full h-full flex-shrink-0"
          >

            <div className="absolute inset-0 z-0">
              <img
                src={slide.image}
                alt="Background"
                className="w-full h-full object-cover object-center md:object-right opacity-80"
              />

            </div>

            {/* Content Overlay */}
            <div className="relative z-30 h-full flex flex-col justify-center px-6 sm:px-12 md:px-20">
              <div className="max-w-xs sm:max-w-md md:max-w-2xl space-y-4 md:space-y-6">
                <div className="space-y-1 md:space-y-2">
                  <p className="text-white text-sm sm:text-lg md:text-xl font-bold tracking-tight">
                    {slide.subtitle}
                  </p>
                  <h1 className="text-3xl sm:text-5xl md:text-7xl font-black text-[#7bff00] leading-tight drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
                    {slide.title}
                  </h1>
                </div>
                {
                  slide.buttonText && (
                    <button
                      className="px-6 sm:px-8 md:px-12 py-3 md:py-4 rounded-full text-black font-black text-xs sm:text-base md:text-lg uppercase tracking-wider transition-all hover:scale-105 active:scale-95"
                      style={{
                        background: "linear-gradient(to bottom, #b4ec51, #7dbb00)",
                        boxShadow: "0 4px 0px #5a8500, 0 10px 20px rgba(0,0,0,0.3)",
                      }}
                    >
                      {slide.buttonText}
                    </button>
                  )
                }
                
              </div>
            </div>
          </div>
        ))}
      </div>


      <button
        onClick={handlePrev}
        className="absolute left-1 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-opacity "
      >
        <ChevronLeft className="w-8 h-8 md:w-10 hover:bg-white/30 rounded-full p-2" strokeWidth={2} />
      </button>
      <button
        onClick={handleNext}
        className="absolute right-1 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-opacity  "
      >
        <ChevronRight className="w-8 h-8 md:w-10 hover:bg-white/30 rounded-full p-2" strokeWidth={2} />
      </button>


      <div className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 flex gap-2 md:gap-3">
        {bannerSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-1.5 md:h-2 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "bg-[#edeeec] w-6 md:w-8 shadow-[0_0_10px_#7bff00]"
                : "bg-white/30 w-1.5 md:w-2"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroBanner;
