import React, { useRef, useEffect, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AppContext } from "../AppContext";
import { PATHS } from "../features/navigation/paths";

const ProvidersSection = ({ providers }) => {
  const { contextData } = useContext(AppContext);
  const navigate = useNavigate();
  const scrollContainerRef = useRef(null);

  const handleProviderClick = (provider) => {
    navigate(`${PATHS.games}?pageName=home&providerName=${encodeURIComponent(provider.name)}`);
  };

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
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
      data-testid="providers-section"
      className="px-3 sm:px-8 py-2 border-t border-[#3a3a3d]  bg-[#1B1C25] rounded-t-2xl"
    >
      <div className="flex items-center justify-between mb-4 mt-5">
        <p className="text-[22px] sm:text-[28px] font-bold text-white" >
          Proveedores
        </p>

        <Link
          to={PATHS.provider}
          data-testid="providers-show-all"
          className="text-sm text-white border border-gray-700 px-4 py-2 rounded-xl hover:bg-gray-800 font-semibold  bg-[#1a1c1e] "
          style={{ transition: "color 0.3s" }}
        >
          MOSTRAR TODO
        </Link>
      </div>

      <div className="relative">
        <div
          ref={scrollContainerRef}
          className="flex items-center gap-4 overflow-x-auto pb-2 scroll-smooth"
          style={{ 
            scrollbarColor: '#7bff00 rgba(27, 28, 37, 0.3)',
            scrollbarWidth: 'thin',
          }}
        >
          {providers.map((provider, index) => {
            const imageDataSrc = contextData.cdnUrl + provider.image_local;
            return (
              <div
                key={index}
                onClick={() => handleProviderClick(provider)}
                className="flex-shrink-0 px-6 py-3 mb-2 bg-[#1B1C25] border border-[#3a3a3d] rounded-lg cursor-pointer flex items-center gap-3 "
                style={{ transition: "border-color 0.3s" }}
              >
                <img src={imageDataSrc} alt={provider.name} className="w-15 h-10 object-contain" />
                <span className="text-white text-sm font-medium">{provider.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProvidersSection;