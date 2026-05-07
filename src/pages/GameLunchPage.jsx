import React, { useState, useEffect, useContext, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ChevronLeft, Maximize2, Minimize2 } from 'lucide-react';
import { PATHS } from '../features/navigation/paths';
import { useGames } from '../features/games/useGames';
import { useAppSelector, useAppDispatch } from '../utils/store';
import { AppContext } from '../AppContext';
import { GameDataContext } from '../components/GameDataContext';
import { setGameSession } from '../features/games/gamesSlice';
import { Layout } from '../components/Layout';

const GameLunchPage = () => {
  const [searchParams] = useSearchParams();
  const internalId = searchParams.get("internalId");
  const gameNameParam = searchParams.get("gameName");

  const { setLoading } = useContext(GameDataContext);
  const { startGameSession } = useGames();
  const gameSession = useAppSelector((state) => state.games.gameSession);
  const isGameSessionLoading = useAppSelector((state) => state.games.isGameSessionLoading);
  const dispatch = useAppDispatch();
  const { contextData } = useContext(AppContext);
  const navigate = useNavigate();
  
  const [gameName, setGameName] = useState(gameNameParam || 'Arcane Burst');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [justMounted, setJustMounted] = useState(true);
  const internalIdPrev = useRef();

  // Update game name from URL param if available
  useEffect(() => {
    if (gameNameParam) {
      setGameName(decodeURIComponent(gameNameParam));
    }
  }, [gameNameParam]);

  // 🧭 Go back or home
  const handleBack = () => {
    if (window.history.state && window.history.state.idx > 0) {
      navigate(-1);
    } else {
      navigate(PATHS.home);
    }
  };

  useEffect(() => {
    setLoading(false);
  }, [setLoading]);

  // 🧹 Reset game session on first mount
  useEffect(() => {
    if (justMounted) {
      setJustMounted(false);
      if (gameSession.SessionUrl !== null) {
        dispatch(
          setGameSession({
            SessionId: null,
            SessionUrl: null,
            SessionHTML: null,
          })
        );
      }
    }
  }, [dispatch, gameSession.SessionUrl, justMounted]);

  // 🎮 Start new session when internalId changes
  useEffect(() => {
    if (internalId !== internalIdPrev.current) {
      internalIdPrev.current = internalId;
      dispatch(
        setGameSession({ SessionId: null, SessionUrl: null, SessionHTML: null })
      );
      if (internalId !== null) {
        startGameSession(parseInt(internalId));
      }
    }
  }, [dispatch, internalId, startGameSession]);

  // ⏳ Stop loading when session data is ready
  useEffect(() => {
    if (gameSession.SessionUrl || gameSession.SessionHTML) {
      setLoading(false);
    }
  }, [gameSession, setLoading]);

  // 🔁 Toggle fullscreen mode
  const toggleFullscreen = () => {
    if (!isFullscreen) {
      const element = document.documentElement;
      if (element.requestFullscreen) {
        element.requestFullscreen();
      } else if (element.webkitRequestFullscreen) {
        element.webkitRequestFullscreen();
      } else if (element.msRequestFullscreen) {
        element.msRequestFullscreen();
      }
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      } else if (document.msExitFullscreen) {
        document.msExitFullscreen();
      }
      setIsFullscreen(false);
    }
  };

  // Listen for fullscreen changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('msfullscreenchange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
      document.removeEventListener('msfullscreenchange', handleFullscreenChange);
    };
  }, []);

  return (
    <Layout>
      <div className="h-[calc(100vh-140px)] sm:h-[calc(100vh-160px)] bg-[#1B1C25] rounded-2xl border border-white/5 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-white/10 flex-shrink-0">
        {/* Left: Back Button + Game Title */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleBack}
            className="bg-[#7bff00] p-1.5 sm:p-2 rounded-full text-black hover:scale-110 transition-transform flex-shrink-0"
          >
            <ChevronLeft size={18} strokeWidth={3} />
          </button>
          <h1 className="text-white text-lg sm:text-xl font-bold truncate">
            {gameName}
          </h1>
        </div>

        {/* Right: Fullscreen Toggle */}
        <button
          onClick={toggleFullscreen}
          className="text-[#7bff00] hover:text-[#9fff33] transition-colors p-2 rounded-lg hover:bg-white/5 flex-shrink-0"
          aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
        >
          {isFullscreen ? (
            <Minimize2 size={20} />
          ) : (
            <Maximize2 size={20} />
          )}
        </button>
      </div>

      {/* Main Game Area */}
      <div className="flex-1 relative bg-[#0f0f12] overflow-hidden min-h-0">
        {isGameSessionLoading ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-12 h-12 border-4 border-gray-200 border-t-[#7bff00] rounded-full animate-spin" />
          </div>
        ) : gameSession.SessionUrl ? (
          <iframe
            src={gameSession.SessionUrl}
            className="w-full h-full border-0"
            title={gameName}
            allow="fullscreen; autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <p className="text-white/60 text-sm sm:text-base mb-2">
                No se pudo cargar el juego
              </p>
              <button
                onClick={handleBack}
                className="text-[#7bff00] hover:text-[#9fff33] text-sm underline"
              >
                Volver
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Bar */}
      <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-t border-white/10 flex-shrink-0">
        {/* Left: Game Title */}
        <h2 className="text-white text-sm sm:text-2xl font-semibold">
          {gameName}
        </h2>

        {/* Right: Gambit Logo */}
        <div className="text-white/40 text-xs sm:text-sm font-medium">
          {/* Gambit */}
        </div>
      </div>
      </div>
    </Layout>
  );
};

export default GameLunchPage;
