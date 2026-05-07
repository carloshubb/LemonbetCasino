import React, { useState, useRef, useEffect, useContext } from 'react';
import { ChevronLeft, ChevronDown, Search, Filter } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../AppContext';
import { PATHS } from '../features/navigation/paths';

const SearchGame = ({
  title = 'Tragamonedas',
  searchQuery,
  setSearchQuery,
  selectedGameType,
  setSelectedGameType,
  selectedProvider,
  setSelectedProvider,
  setActiveCategory,
  categories,
  pagename,
}) => {
  const [showGameTypes, setShowGameTypes] = useState(false);
  const [showProviders, setShowProviders] = useState(false);
  const [showMobileFilter, setShowMobileFilter] = useState(false);
  const [showMobileGameTypes, setShowMobileGameTypes] = useState(false);
  const [showMobileProviders, setShowMobileProviders] = useState(false);
  const [ripple, setRipple] = useState({ x: 0, y: 0, show: false });
  const navigate = useNavigate();
  const gameTypesRef = useRef(null);
  const providersRef = useRef(null);
  const mobileFilterRef = useRef(null);
  const mobileGameTypesRef = useRef(null);
  const mobileProvidersRef = useRef(null);
  const searchButtonRef = useRef(null);
  const { contextData } = useContext(AppContext);

  const gameTypes = [
    { id: 'all', name: 'Todos los tipos', icon: '/assets/drop-icon2.png', icon1: '/assets/drop-icon1.png' },
    { id: 'Jokers', name: 'Jokers', icon: null, path: PATHS.jokers },
    { id: 'Nuevos', name: 'Nuevos', icon: null, path: PATHS.hot },
    { id: 'Megaways', name: 'Megaways', icon: null, path: PATHS.megaways },
    { id: 'Ruletas', name: 'Ruletas', icon: null, path: PATHS.ruletas },
    { id: 'BigBass', name: 'Big Bass Bonanza', icon: null, path: PATHS.bigbass },
  ];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (gameTypesRef.current && !gameTypesRef.current.contains(event.target)) {
        setShowGameTypes(false);
      }
      if (providersRef.current && !providersRef.current.contains(event.target)) {
        setShowProviders(false);
      }
      if (mobileFilterRef.current && !mobileFilterRef.current.contains(event.target)) {
        setShowMobileFilter(false);
      }
      if (mobileGameTypesRef.current && !mobileGameTypesRef.current.contains(event.target)) {
        setShowMobileGameTypes(false);
      }
      if (mobileProvidersRef.current && !mobileProvidersRef.current.contains(event.target)) {
        setShowMobileProviders(false);
      }
    };

    if (showGameTypes || showProviders || showMobileFilter || showMobileGameTypes || showMobileProviders) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showGameTypes, showProviders, showMobileFilter, showMobileGameTypes, showMobileProviders]);

  const handleSearchClick = (e) => {
    if (searchButtonRef.current) {
      const rect = searchButtonRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      setRipple({ x, y, show: true });
      
      setTimeout(() => {
        setRipple({ x: 0, y: 0, show: false });
      }, 600);
    }

    // Navigate to search page if there's a query
    if (searchQuery && searchQuery.trim() !== "") {
      navigate(`${PATHS.search}?query=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleSearchKeyPress = (e) => {
    if (e.key === 'Enter' && searchQuery && searchQuery.trim() !== "") {
      navigate(`${PATHS.search}?query=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <div className="bg-[#1B1C25] rounded-2xl sm:p-4">
      {/* Mobile Layout */}
      <div className="flex flex-col gap-4 mt-4 lg:hidden">
        {/* Top Row - Back Button + Title + Filter Icon */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 ml-3 sm:ml-5">
            <button 
              onClick={() => navigate(-1)} 
              className="bg-[#7bff00] p-1.5 rounded-full text-black group-hover:scale-110 transition-transform">
              <ChevronLeft size={18} strokeWidth={3} />
            </button>
            <h2 className="text-xl font-bold text-white">
              Proveedores
            </h2>
          </div>
          {/* Filter Icon Button */}
          <button
            onClick={() => setShowMobileFilter(!showMobileFilter)}
            className="mr-5 text-white"
          >
            <img src="/assets/drop-menu.png" alt="Filter" className="w-7 h-5" />
          </button>
        </div>

        {/* Bottom Row - Search Input + BUSCAR Button */}
        <div className="flex items-center gap-3 px-2 sm:px-5">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleSearchKeyPress}
              placeholder="Busquemos un juego"
              className="pl-10 pr-4 py-2 rounded-2xl h-12 bg-[#15171e] border border-white/3 text-white placeholder-gray-600 focus:outline-none hover:border-white focus:border-[#7bff00] transition-all w-full"
            />
          </div>
          <button
            ref={searchButtonRef}
            onClick={handleSearchClick}
            className="px-4 py-2 rounded-2xl h-10 font-bold text-black transition-all relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #b4ec51, #7bff00)',
            }}
          >
            <span className="relative z-10">BUSCAR</span>
            {ripple.show && (
              <span
                className="absolute rounded-full bg-white animate-ripple pointer-events-none"
                style={{
                  left: `${ripple.x}px`,
                  top: `${ripple.y}px`,
                  transform: 'translate(-50%, -50%)',
                  zIndex: 1,
                }}
              />
            )}
          </button>
        </div>

        {/* Mobile Filter Menu */}
        {showMobileFilter && (
          <div ref={mobileFilterRef} className="px-5 pb-4 animate-slide-up">
            <div className="bg-[#15171e] rounded-2xl p-4 border border-white/5">
              {/* Game Types Dropdown */}
              <div className="mb-4" ref={mobileGameTypesRef}>
                <button
                  onClick={() => setShowMobileGameTypes(!showMobileGameTypes)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-lg bg-[#1B1C25] border border-white/5 hover:border-[#7bff00]/50 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <img src="/assets/drop-category.png" alt="Game Types" className="w-5 h-5" />
                    <h3 className="text-white font-semibold">Tipos de juegos</h3>
                  </div>
                  <ChevronDown 
                    className={`text-white transition-transform duration-300 ${showMobileGameTypes ? 'rotate-180' : ''}`}
                    size={20}
                  />
                </button>
                {showMobileGameTypes && (
                  <div className="mt-2 space-y-2">
                    {gameTypes.map((type) => (
                      <button
                        key={type.id}
                        onClick={() => {
                          if (type.path) {
                            navigate(type.path);
                            setShowMobileGameTypes(false);
                          } else {
                            setSelectedGameType(type.id);
                            setActiveCategory(type.id === 'all' ? 'all' : type.id);
                            setShowMobileGameTypes(false);
                          }
                        }}
                        className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg text-left transition-all ${
                          selectedGameType === type.id
                            ? 'bg-[#8ddb44] text-black'
                            : 'text-white hover:bg-[#252833]'
                        }`}
                      >
                        {type.id === 'all' && (
                          <img src={selectedGameType === type.id ? type.icon1 : type.icon} alt={type.name} className="w-5 h-5" />
                        )}
                        <span className="text-md font-medium">{type.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              {/* Providers Dropdown */}
              <div ref={mobileProvidersRef}>
                <button
                  onClick={() => setShowMobileProviders(!showMobileProviders)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-lg bg-[#1B1C25] border border-white/5 hover:border-[#7bff00]/50 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <img src="/assets/drop-provider.png" alt="Providers" className="w-5 h-5" />
                    <h3 className="text-white font-semibold">Proveedores</h3>
                  </div>
                  <ChevronDown 
                    className={`text-white transition-transform duration-300 ${showMobileProviders ? 'rotate-180' : ''}`}
                    size={20}
                  />
                </button>
                {showMobileProviders && (
                  <div className="mt-2 space-y-2">
                    <button
                      className={`w-full flex items-center gap-3 px-6 py-2 rounded-lg text-left transition-all ${
                        selectedProvider === 'all'
                          ? 'bg-[#8ddb44] text-black'
                          : 'text-white hover:bg-[#252833]'
                      }`}
                      onClick={() => {
                        setSelectedProvider('all');
                        setShowMobileProviders(false);
                      }}
                    >
                      <img src="/assets/drop-provider1.png" alt="Providers" className="w-8 h-8" />
                      <span className="text-md font-medium">Todos los proveedores</span>
                    </button>
                    {categories.map((provider) =>{
                      const imageDataSrc = contextData.cdnUrl + provider.image_local;
                      return (
                        <button
                          key={provider.id}
                          onClick={() => {
                            navigate(`${PATHS.games}?pageName=${pagename || 'home'}&providerName=${provider.name}`);
                            setShowMobileProviders(false);
                          }}
                          className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg text-left transition-all ${
                            selectedProvider === provider.id
                              ? 'bg-[#8ddb44] text-black'
                              : 'text-white hover:bg-[#252833]'
                          }`}
                        >
                          <img src={imageDataSrc} alt={provider.name} className="w-8 h-8" />
                          <span className="text-md font-medium">{provider.name}</span>
                        </button>
                      )})}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Desktop/Tablet Layout */}
      <div className="hidden md:flex md:items-center md:justify-between gap-4 mt-4">
        {/* Left Side - Back Button + Title */}
        <div className="flex items-center gap-2 ml-5">
          <button 
            onClick={() => navigate(-1)} 
            className="bg-[#7bff00] p-1.5 rounded-full text-black group-hover:scale-110 transition-transform">
            <ChevronLeft size={18} strokeWidth={3} />
          </button>
          <h1 className="text-lg md:text-xl lg:text-2xl font-bold text-white">
            {title}
          </h1>
        </div>              

        {/* Right Side - Filter Buttons + Search */}
        <div className="flex items-center gap-3 flex-wrap md:flex-nowrap">
          {/* Game Types Button with Dropdown */}
          <div className="relative" ref={gameTypesRef}>
            <button
              onClick={() => setShowGameTypes(!showGameTypes)}
              className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#1B1C25] border border-white/5 hover:border-[#7bff00]/50 transition-all group"
            >
              <img src="/assets/drop-category.png" alt="List" className="w-5 h-5" />                  
              <span className="text-white my-1 mx-2 text-sm md:text-md font-medium">Tipos de juegos</span>
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center transition-all"
                style={{
                  background: 'linear-gradient(135deg, #b4ec51, #7bff00)',
                }}
              >
                <div className="bg-[#7bff00] p-1.5 rounded-full text-black transition-transform">
                  <ChevronLeft size={16} strokeWidth={3} />
                </div>
              </div>
            </button>

            {/* Dropdown Menu */}
            <div
              className={`absolute right-0 top-full mt-2 w-56 md:w-60 bg-[#1B1C25] rounded-2xl border border-white/5 shadow-2xl overflow-hidden z-50 transition-all duration-300 ease-out ${
                showGameTypes
                  ? 'opacity-100 translate-y-0 pointer-events-auto'
                  : 'opacity-0 -translate-y-2 pointer-events-none'
              }`}
            >
              {/* Menu Items */}
              <div className="max-h-60 overflow-y-auto bg-[#1B1C25] rounded-b-2xl" style={{ scrollbarColor: '#7bff00 rgba(27, 28, 37, 0.3)', scrollbarWidth: 'medium' }}>
                {gameTypes.map((type, index) => (
                  <button
                    key={type.id}
                    onClick={() => {
                      if (type.path) {
                        navigate(type.path);
                        setShowGameTypes(false);
                      } else {
                        setSelectedGameType(type.id);
                        setActiveCategory(type.id === 'all' ? 'all' : type.id);
                        setShowGameTypes(false);
                      }
                    }}
                    className={`w-48 md:w-52 flex items-center gap-3 px-4 my-2 ml-3 rounded-lg h-10 text-left transition-all ${
                      selectedGameType === type.id
                        ? 'bg-[#8ddb44] text-black'
                        : 'text-white hover:bg-[#252833]'
                    }`}
                    style={showGameTypes ? {
                      animation: `fadeInUp 0.3s ease-out ${index * 0.05}s both`,
                    } : {}}
                  >
                    {type.id === 'all' && (
                      <span className={selectedGameType === type.id ? 'text-black' : 'text-white'}>
                        <img src={selectedGameType === type.id ? type.icon1 : type.icon} alt={type.name} className="w-5 h-5" />
                      </span>
                    )}
                    <span className="text-md font-medium">{type.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Providers Button with Dropdown */}
          <div className="relative" ref={providersRef}>
            <button
              onClick={() => setShowProviders(!showProviders)}
              className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#1B1C25] border border-white/5 hover:border-[#7bff00]/50 transition-all group"
            >
              <img src="/assets/drop-provider.png" alt="Providers" className="w-5 h-5" />
              <span className="text-white my-1 mx-2 text-sm md:text-md font-medium">Proveedores</span>
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center transition-all"
                style={{
                  background: 'linear-gradient(135deg, #b4ec51, #7bff00)',
                }}
              >
                <div className="bg-[#7bff00] p-1.5 rounded-full text-black transition-transform">
                  <ChevronLeft size={16} strokeWidth={3} />
                </div>
              </div>
            </button>

            {/* Dropdown Menu */}
            <div
              className={`absolute right-0 top-full mt-2 w-64 md:w-72 bg-[#1B1C25] rounded-2xl border border-white/5 shadow-2xl overflow-hidden z-50 transition-all duration-300 ease-out ${
                showProviders
                  ? 'opacity-100 translate-y-0 pointer-events-auto'
                  : 'opacity-0 -translate-y-2 pointer-events-none'
              }`}
            >
              {/* Menu Items */}
              <div className="max-h-60 overflow-y-auto bg-[#1B1C25] rounded-b-2xl" style={{ scrollbarColor: '#7bff00 rgba(27, 28, 37, 0.3)', scrollbarWidth: 'medium' }}>
                <button
                     className={`w-full flex items-center gap-3 px-6 py-2 rounded-lg text-left transition-all ${
                        selectedProvider === 'all'
                          ? 'bg-[#8ddb44] text-black'
                          : 'text-white hover:bg-[#252833]'
                      }`}
                  onClick={() => {
                    setSelectedProvider('all');
                    setShowProviders(false);
                  }}
                >
                  <img src="/assets/drop-provider1.png" alt="Providers" className="w-5 h-5" />
                  <span className="text-md font-medium">Todos los proveedores</span>
                </button>
                {categories.map((provider, index) =>{
                  const imageDataSrc = contextData.cdnUrl + provider.image_local;
                  return (
                  <button
                    key={provider.id}
                    onClick={() => {
                      navigate(`${PATHS.games}?pageName=${pagename || 'home'}&providerName=${provider.name}`);
                      setShowProviders(false);
                    }}
                    className={`w-56 md:w-64 flex items-center gap-3 px-2 my-2 ml-3 rounded-lg h-10 text-left transition-all ${
                      selectedProvider === provider.id
                        ? 'bg-[#8ddb44] text-black'
                        : 'text-white hover:bg-[#252833]'
                    }`}
                    style={showProviders ? {
                      animation: `fadeInUp 0.3s ease-out ${index * 0.05}s both`,
                    } : {}}
                  >
                    <img src={imageDataSrc} alt={provider.name} className="w-8 h-8" />
                    <span className="text-md font-medium">{provider.name}</span>
                  </button>
                  )})}
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleSearchKeyPress}
              placeholder="Busquemos un juego"
              className="pl-10 pr-4 py-2 rounded-2xl h-12 bg-[#15171e] border border-white/5 text-white placeholder-gray-600 focus:outline-none hover:border-white focus:border-[#7bff00] transition-all w-full md:w-64 lg:w-72"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchGame;
