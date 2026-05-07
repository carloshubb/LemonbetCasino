import React, { useState, useContext, useEffect } from 'react';
import { Layout } from '../components/Layout';
import { AppContext } from "./../AppContext";
import { callApi } from "./../utils/Utils";
import { useUser } from "./../features/user/useUser";
import { useGames } from "./../features/games/useGames";
import { useNavigate } from "react-router-dom";
import { PATHS } from '../features/navigation/paths';
import { GameDataContext } from '../components/GameDataContext';
import { enqueueSnackbar } from 'notistack';
import GameCard from '../components/GameCard';
import SearchGame from '../components/SearchGame';
import { ChevronLeft } from 'lucide-react';
import LoginModal from '../components/modal/LoginModal';

const SubPages = ({ categories, pagename, address, onlySlots }) => {
    const { setLoading, loading } = useContext(GameDataContext);
    const { contextData } = useContext(AppContext);
    const { user } = useUser();
    const navigate = useNavigate();
    const { startGameSession } = useGames();
    const [games, setGames] = useState([]);
    const [selectedGame, setSelectedGame] = useState(null);
    const [isGameModalOpen, setIsGameModalOpen] = useState(false);

    const [activeCategory, setActiveCategory] = useState('all');
    const [selectedGameType, setSelectedGameType] = useState('all');
    const [selectedProvider, setSelectedProvider] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    const changeName = {"joker": "Jokers", "hot": "Nuevos", "megaways": "Megaways", "roulette": "Ruletas", "bigbass": "Big Bass Bonanza"};

    const getPage = () =>
        new Promise((resolve) => {
            callApi(contextData, "GET", `/get-page?page=${pagename}`, (result) => {
                if (result.status === 500 || result.status === 422) resolve({});
                else resolve(result.data);
            });
        });

    useEffect(() => {
        if (!pagename) return;
        
        // Reset games and loading state when pagename changes
        setGames([]);
        setLoading(true);
        
        const fetchData = async () => {
            try {
                const pageData = await getPage();
                
                // Handle different possible data structures
                let gamesData = [];
                if (Array.isArray(pageData)) {
                    gamesData = pageData;
                } else if (pageData?.games && Array.isArray(pageData.games)) {
                    gamesData = pageData.games;
                } else if (pageData?.categories && Array.isArray(pageData.categories)) {
                    // If it's categories, we might need to fetch games differently
                    // For now, try to use categories as games if they have game properties
                    gamesData = pageData.categories.filter(cat => cat.id && cat.name);
                }

                setGames((prev) => {
                    const newGames = gamesData.map(game => {
                      let imageDataSrc = game.image_url;
                      if (game.image_local !== null) {
                        imageDataSrc = contextData.cdnUrl + game.image_local;
                      }
                      return {
                        id: game.id,
                        title: game.name,
                        name: game.name,
                        players: game.plays,
                        image: imageDataSrc,
                      };
                    });
                    const map = new Map();
                    [...prev, ...newGames].forEach((g) => map.set(g.id, g));
                    return Array.from(map.values());
                  });
          
            } catch (err) {
                enqueueSnackbar("Error al cargar datos", {
                    variant: "error",
                    autoHideDuration: 5000,
                    onExited: () => {
                    },
                });
            } finally {
                setLoading(false);
            }
        };
        fetchData();
        
    }, [pagename, contextData, setLoading]);

    // Handle game click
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

        // If not logged in, show login modal
        setSelectedGame(game);
        setIsGameModalOpen(true);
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

    const Spinner = () => (
        <div className="flex items-center justify-center">
            <div className="w-7 h-7 border-4 border-gray-200 border-t-gray-700 rounded-full animate-spin" />
        </div>
        );

    return (
        <Layout address={address} onlySlots={onlySlots}>
        <main>
        <section className="mx-auto px-2 sm:px-4 mt-6">
            
            {/* <div className="flex items-center gap-3 mb-4">
                <button 
                onClick={() => navigate(-1)} 
                className="bg-[#7bff00] p-1.5 rounded-full text-black group-hover:scale-110 transition-transform">
                <ChevronLeft size={18} strokeWidth={3} />
                </button>
                <h2 className="text-[24px] sm:text-[30px] font-bold -ml-2 sm:-ml-0">{changeName[pagename]}</h2>
                {loading && <Spinner />}
            </div> */}

            <SearchGame
                title={changeName[pagename]}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                selectedGameType={selectedGameType}
                setSelectedGameType={setSelectedGameType}
                selectedProvider={selectedProvider}
                setSelectedProvider={setSelectedProvider}
                setActiveCategory={setActiveCategory}
                categories={categories}
            />

            {loading && (
                <div className="flex flex-col justify-center items-center h-full py-10">
                <img src="/assets/games-not-found.png" alt="Games not found" className="w-48 sm:w-64 h-48 sm:h-64" />
                <p className="text-white text-center text-sm sm:text-lg font-bold mt-4">Buscamos por todas partes, pero no encontramos nada</p>
                </div>
            )}

            <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-11 gap-2 sm:gap-4">
                {games.map((game, index) => (
                    <div
                        key={`game-${game.id}-${index}`}
                        data-testid={`subpage-game-${index}`}
                        className="group cursor-pointer relative flex-shrink-0"
                    >  
                        <GameCard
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
        </section>
      </main>
        </Layout>
    );
};

export default SubPages;
