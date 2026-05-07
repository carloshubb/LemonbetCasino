import React, { useState, useEffect, useContext, useRef, useMemo } from "react";
//import { GameModal } from "../components/Modals/GameModal";
import { useUser } from "./../features/user/useUser";
import { PATHS } from "./../features/navigation/paths";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useGames } from "./../features/games/useGames";
import { AppContext } from "./../AppContext";
import { Layout } from "./../components/Layout";
import { callApiService, callApi } from "./../utils/Utils";
import GameCard from "../components/GameCard";
import LoginModal from "../components/modal/LoginModal";
import SearchGame from "../components/SearchGame";

export const ProviderGamePage = ({ address, onlySlots }) => {
  const { user } = useUser();
  const navigate = useNavigate();
  const { startGameSession } = useGames();
  const { contextData } = useContext(AppContext);

  const [searchParams] = useSearchParams();
  const pageName = searchParams.get("pageName");
  const providerName = searchParams.get("providerName");
  const [providerImage, setProviderImage] = useState(null);
  const [categories, setCategories] = useState([]);
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(false);

  const [selectedGame, setSelectedGame] = useState(null);
  const [isGameModalOpen, setIsGameModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedGameType, setSelectedGameType] = useState('all');
  const [selectedProvider, setSelectedProvider] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const pageCurrent = useRef(0);
  const loadMoreInterval = useRef(null);
  const pageSize = 20;

  /* -------------------------
     API: Categories
  ------------------------- */
  useEffect(() => {
    if (!pageName) return;

    setLoading(true);

    const pageMap = {
      livecasino: "/get-page?page=livecasino",
      arcade: "/get-page?page=arcade",
      home: "/get-page?page=home",
    };

    callApi(contextData, "GET", pageMap[pageName] || pageMap.home, (res) => {
      setCategories(res?.data?.categories || []);
      setLoading(false);
    });
  }, [pageName, contextData]);

  /* -------------------------
     Selected Category
  ------------------------- */
  const selectedCategory = useMemo(() => {
    return categories.find((c) => c.name === providerName);
  }, [categories, providerName]);

  /* -------------------------
     Fetch Games
  ------------------------- */
  const fetchGames = (category, page) => {
    const apiUrl =
      `/games/?page_group_type=categories&page_group_code=default_pages_home` +
      `&table_name=${category.table_name}` +
      `&apigames_category_id=${category.id}` +
      `&page=${page}&length=${pageSize}`;

    setLoading(true);

    callApiService(contextData, "GET", apiUrl, (res) => {
      if (res?.code === "0" && Array.isArray(res.data)) {
        setGames((prev) => {
          const games = res.data.map(game => {
            let imageDataSrc = game.image_url;
            if (game.image_local !== null) {
              imageDataSrc = contextData.cdnUrl + game.image_local;
            }
            return {
              id: game.id,
              title: game.name,
              players: game.plays,
              image: imageDataSrc,
            };
          });
          const map = new Map();
          [...prev, ...games].forEach((g) => map.set(g.id, g));
          return Array.from(map.values());
        });

        if (res.data.length < pageSize && loadMoreInterval.current) {
          clearInterval(loadMoreInterval.current);
          loadMoreInterval.current = null;
        }
      }
      setLoading(false);
    });
  };

  /* -------------------------
     Load more games
  ------------------------- */
  useEffect(() => {
    if (!selectedCategory) return;

    setProviderImage(selectedCategory.image_local ? contextData.cdnUrl + selectedCategory.image_local : null);

    pageCurrent.current = 0;
    setGames([]);
    fetchGames(selectedCategory, 0);

    if (loadMoreInterval.current) clearInterval(loadMoreInterval.current);

    loadMoreInterval.current = setInterval(() => {
      pageCurrent.current += 1;
      fetchGames(selectedCategory, pageCurrent.current);
    }, 3000);

    return () => clearInterval(loadMoreInterval.current);
  }, [selectedCategory, contextData]);

  /* -------------------------
     Game click events
  ------------------------- */
  const handleGameClick = (game) => {
    const session = localStorage.getItem("session");
    if (user && session) {
      startGameSession(game.id);
      const gameTitle = encodeURIComponent(game.title || game.name || 'Game');
      navigate(`${PATHS.launchGame}?internalId=${game.id}&gameName=${gameTitle}`);
      return;
    }

    if (user && !session) {
      window.location.reload();
      return;
    }

    setSelectedGame(game);
    setIsGameModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsGameModalOpen(false);
    setTimeout(() => setSelectedGame(null), 300);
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

  const Spinner = () => (
    <div className="flex items-center justify-center">
      <div className="w-7 h-7 border-4 border-gray-200 border-t-gray-700 rounded-full animate-spin" />
    </div>
  );

  return (
    <Layout address={address} onlySlots={onlySlots}>
      <main>
      <div className="bg-[#1B1C25] sm:mt-4 rounded-2xl border border-white/5">
          <SearchGame
            title="Tragamonedas"
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedGameType={selectedGameType}
            setSelectedGameType={setSelectedGameType}
            selectedProvider={selectedProvider}
            setSelectedProvider={setSelectedProvider}
            setActiveCategory={setActiveCategory}
            categories={categories}
            pagename={pageName}
          />
          <div className="flex items-center gap-3 mb-4">
            {providerImage && <img src={providerImage} className="h-12 w-12 ml-2 sm:ml-4" alt={providerName} />}
            <h2 className="text-[24px] sm:text-[30px] font-bold pl-2 ">{providerName}</h2>
            {loading && <Spinner />}
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-11 gap-2 sm:gap-4 px-2 sm:px-4">
            {games.map((game, index) => (
                <div
                    key={`${selectedCategory?.id}-${game.id}`}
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

          <LoginModal 
            isOpen={isGameModalOpen} 
            onClose={handleCloseModal}
            onLoginSuccess={handleLoginSuccess}
          />
        </div>
      </main>
    </Layout>
  );
};
