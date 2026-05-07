import React, { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { PATHS } from "../features/navigation/paths";

const categories = [
  {
    title: "Sport",
    subtitle: "Betting",
    image: "/assets/images/sport.png",
    path: PATHS.sport,
  },
  {
    title: "Casino",
    subtitle: "Games",
    image: "/assets/images/slot.png",
    path: PATHS.casino,
  },
  {
    title: "Live",
    subtitle: "Casino",
    image: "/assets/images/live.png",
    path: PATHS.liveCasino,
  },
  
  {
    title: "Crash",
    subtitle: "Games",
    image: "/assets/images/fast.png",
    path: PATHS.crash,
  },
];

const categories1 = [
  {
    title: "Casino",
    subtitle: "Games",
    image: "/assets/images/live.png",
    path: PATHS.casino,
  }
];

const GameCategories = ({ slotOnly }) => {
  const scrollRef = useRef(null);
  const isDown = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const handleMouseDown = (e) => {
    isDown.current = true;
    startX.current = e.pageX - scrollRef.current.offsetLeft;
    scrollLeft.current = scrollRef.current.scrollLeft;
  };

  const handleMouseLeave = () => {
    isDown.current = false;
  };

  const handleMouseUp = () => {
    isDown.current = false;
  };

  const handleMouseMove = (e) => {
    if (!isDown.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX.current) * 2;
    scrollRef.current.scrollLeft = scrollLeft.current - walk;
  };

  // Mouse wheel scroll for horizontal scrolling
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let ticking = false;

    const handleWheel = (e) => {
      // Check if the container can scroll horizontally
      const canScroll = scrollContainer.scrollWidth > scrollContainer.clientWidth;
      
      if (!canScroll) return;
      
      // Prevent default vertical scrolling
      e.preventDefault();
      
      if (!ticking) {
        window.requestAnimationFrame(() => {
          // Use a smaller multiplier for smoother scrolling
          scrollContainer.scrollLeft += e.deltaY * 10;
          ticking = false;
        });
        ticking = true;
      }
    };

    scrollContainer.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      scrollContainer.removeEventListener('wheel', handleWheel);
    };
  }, []);

  return (
    <section
      data-testid="game-categories"
      className="pt-4 "
    >
      <div 
        ref={scrollRef}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        className="grid grid-rows-1 grid-flow-col auto-cols-[230px] gap-2 overflow-x-auto scrollbar-hide lg:grid-cols-4 lg:grid-flow-row lg:auto-cols-auto lg:overflow-x-visible h-42 sm:48 pb-4">
        {(slotOnly ? categories1 : categories).map((category, index) => (
          <div
            key={index}
            data-testid={`category-${category.title.toLowerCase()}`}
            className="relative group cursor-pointer rounded-xl overflow-hidden h-42 bg-[#1B1C25] border border-white/5 transition-all flex-shrink-0"
          >
            <Link to={category.path}>
              <img src={category.image} alt={category.title} className="w-full h-full object-cover" />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default GameCategories;
