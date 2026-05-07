import React, {useState, useEffect, useRef, useContext} from 'react';
import GameCard from './GameCard';
import { useUser } from './../features/user/useUser';
import { PATHS } from './../features/navigation/paths';
import { Link, useNavigate } from 'react-router-dom';
import { useGames } from './../features/games/useGames';
import { AppContext } from './../AppContext';
import { enqueueSnackbar } from 'notistack';
import LoginModal from './modal/LoginModal';

export const GameSection = ({ title, games, icon, link }) => {
  const [selectedGame, setSelectedGame] = useState(null);
  const [isGameModalOpen, setIsGameModalOpen] = useState(false);
  const { user, token} = useUser();
  const navigate = useNavigate();
  const { startGameSession, isGameSessionLoading } = useGames();
  const { contextData } = useContext(AppContext);
  const scrollRef = useRef(null);
  const isDown = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);
  const isMobile = window.innerWidth < 640;
  const session = localStorage.getItem("session");
  const [gamePath, setGamePath] = useState(null);

  useEffect(() => {
    if(title === "Juegos Principales"){
      setGamePath(PATHS.casino);
    }else if(title === "Casino en Vivo"){
      setGamePath(PATHS.liveCasino);
    }else if(title === "Juegos de Crash"){
      setGamePath(PATHS.crash);
    }else if(title === "Juegos Más Calientes"){
      setGamePath(PATHS.casino);
    }
  }, [title]);

  const handleGameClick = (game) => {
    if(user && session){
        if (isGameSessionLoading) {
          enqueueSnackbar("¡Inicio de sesión exitoso!", {
            variant: "warning",
            autoHideDuration: 5000,
            onExited: () => {
            },
          });
          return;
        }
        startGameSession(game.id);
        const gameTitle = encodeURIComponent(game.title || game.name || 'Game');
        navigate(`${PATHS.launchGame}?internalId=${game.id}&gameName=${gameTitle}`);
    }else if(user && !session){
        window.location.reload();
    }else{
        setSelectedGame(game);
        setIsGameModalOpen(true);
    }    
  };

  const handleCloseModal = () => {
    setIsGameModalOpen(false);
    setTimeout(() => setSelectedGame(null), 200);
  };

  const handleLoginSuccess = () => {
    // After successful login, launch the selected game
    if (selectedGame) {
      const session = localStorage.getItem("session");
      if (session) {
        startGameSession(selectedGame.id);
        const gameTitle = encodeURIComponent(selectedGame.title || selectedGame.name || 'Game');
        navigate(`${PATHS.launchGame}?internalId=${selectedGame.id}&gameName=${gameTitle}`);
      }
    }
  }; 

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
    <section className="px-3 sm:px-8 pb-6 bg-[#1B1C25]">
      <div className=" mx-auto mt-6">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-2">
            <p className="text-[22px] sm:text-[28px] font-bold text-white" >
              {title}
            </p>

          <Link
            to={gamePath ? gamePath : PATHS.provider}
            data-testid="providers-show-all"
            className="text-sm text-white border border-gray-700 px-4 py-2 rounded-xl hover:bg-gray-800 font-semibold  bg-[#1a1c1e] "
            style={{ transition: "color 0.3s" }}
          >
            MOSTRAR TODO
          </Link>
        </div>

        {/* Games Grid */}
        <div 
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          className={`${
            isMobile
              ? "grid grid-rows-2 grid-flow-col auto-cols-[105px] gap-2 overflow-x-auto whitespace-nowrap scrollbar-hide"
              : "grid grid-cols-3 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-10 xl:grid-cols-10 gap-2"
          }`}
        >
          {games.map((game, index) => (
            <div
              key={index}
              data-testid={`live-game-${index}`}
              className="group cursor-pointer relative flex-shrink-0"
            >
            <GameCard
             key={game.id} 
             game={game} 
             onClick={handleGameClick} />
            </div>
          ))}
        </div>
      </div>
      
      <LoginModal 
        isOpen={isGameModalOpen} 
        onClose={handleCloseModal}
        onLoginSuccess={handleLoginSuccess}
      />
    </section>    
  );
};