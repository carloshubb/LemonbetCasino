import React, { useState, useContext, useEffect, useRef} from 'react';
import { Layout } from '../components/Layout';
import { AppContext } from "./../AppContext";
import { callApi } from "./../utils/Utils";
import { useUser } from "./../features/user/useUser";
import { useGames } from "./../features/games/useGames";
import { useNavigate, useSearchParams } from "react-router-dom";
import { PATHS } from '../features/navigation/paths';
import { GameDataContext } from '../components/GameDataContext';
import { enqueueSnackbar } from 'notistack';
import GameCard from '../components/GameCard';
import { ChevronLeft } from 'lucide-react';
import LoginModal from '../components/modal/LoginModal';

const SearchPage = ({ address, onlySlots }) => {
    const { setLoading, loading } = useContext(GameDataContext);
    const { contextData } = useContext(AppContext);
    const { user } = useUser();
    const navigate = useNavigate();
    const { startGameSession } = useGames();
    const [searchParams] = useSearchParams();
    const query = searchParams.get("query") || "";
    const [games, setGames] = useState([]);
    const [selectedGame, setSelectedGame] = useState(null);
    const [isGameModalOpen, setIsGameModalOpen] = useState(false);
    const calledRef = useRef(false);
    const pageSize = 500; // Maximum results to fetch

    // Fetch games using search API
    useEffect(() => {
        if (calledRef.current) return;
        calledRef.current = true;
        if (!query || query.trim() === "") {
            setGames([]);
            setLoading(false);
            return;
        }

        setLoading(true);
        setGames([]);

        // Search across all page types
        const pages = ["home", "livecasino", "arcade"];

        const fetchPageGames = (page) => {
            return new Promise((resolve) => {
                const apiUrl = `/search-content?keyword=${encodeURIComponent(query)}&page_group_code=default_pages_${page}&length=${pageSize}`;
                
                // Set a timeout to ensure promise resolves
                const timeout = setTimeout(() => {
                    resolve([]);
                }, 10000); // 10 second timeout
                
                callApi(
                    contextData,
                    "GET",  
                    apiUrl,
                    (result) => {
                        clearTimeout(timeout);
                        
                        if (!result) {
                            resolve([]);
                            return;
                        }
                        
                        if (result?.status === 500 || result?.status === 422) {
                            resolve([]);
                            return;
                        }
                        
                        // Handle different response formats
                        let gamesData = [];
                        
                        if (result?.status === "0" && Array.isArray(result.content)) {
                            gamesData = result.content;
                        } 
                        resolve(gamesData);
                    },
                    null
                );
            });
        };

        const fetchAllGames = async () => {
            try {
                const promises = pages.map(page => fetchPageGames(page));
                const results = await Promise.all(promises);
                
                // Flatten all games
                const allGamesData = results.flat();
                
                // Remove duplicates and format games
                const uniqueGames = new Map();
                allGamesData.forEach(game => {
                    if (game?.id && !uniqueGames.has(game.id)) {
                        let imageDataSrc = game.image_url;
                        if (game.image_local !== null && game.image_local !== undefined) {
                            imageDataSrc = contextData.cdnUrl + game.image_local;
                        }
                        uniqueGames.set(game.id, {
                            id: game.id,
                            title: game.name,
                            name: game.name,
                            players: game.plays || 0,
                            image: imageDataSrc,
                        });
                    }
                });

                setGames(Array.from(uniqueGames.values()));
            } catch (err) {
                console.error("Search error:", err);
                enqueueSnackbar("Error al buscar juegos", {
                    variant: "error",
                    autoHideDuration: 5000,
                });
            } finally {
                setLoading(false);
            }
        };
        console.log("fetching games");
        fetchAllGames();
    }, [query]);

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

    console.log("games", games);

    const Spinner = () => (
        <div className="flex items-center justify-center">
            <div className="w-7 h-7 border-4 border-gray-200 border-t-gray-700 rounded-full animate-spin" />
        </div>
    );

    return (
        <Layout address={address} onlySlots={onlySlots}>
            <main>
                <section className="mx-auto px-2 sm:px-4 mt-6">
                    <div className="flex items-center gap-3 mb-4">
                        <button 
                            onClick={() => navigate(-1)} 
                            className="bg-[#7bff00] p-1.5 rounded-full text-black group-hover:scale-110 transition-transform">
                            <ChevronLeft size={18} strokeWidth={3} />
                        </button>
                        <h2 className="text-[24px] sm:text-[30px] font-bold -ml-2 sm:-ml-0">
                            Resultados de búsqueda{query ? `: "${query}"` : ""}
                        </h2>
                        {loading && <Spinner />}
                    </div>

                    {!loading && games.length === 0 && query && (
                        <div className="flex flex-col justify-center items-center h-full py-10">
                            <img src="/assets/games-not-found.png" alt="Games not found" className="w-48 sm:w-64 h-48 sm:h-64" />
                            <p className="text-white text-center text-sm sm:text-lg font-bold mt-4">
                                No se encontraron juegos para "{query}"
                            </p>
                        </div>
                    )}

                    {loading && (
                        <div className="flex flex-col justify-center items-center h-full py-10">
                            <img src="/assets/games-not-found.png" alt="Games not found" className="w-48 sm:w-64 h-48 sm:h-64" />
                            <p className="text-white text-center text-sm sm:text-lg font-bold mt-4">Buscando juegos...</p>
                        </div>
                    )}

                    {!loading && games.length > 0 && (
                        <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-11 gap-2 sm:gap-4">
                            {games.map((game, index) => (
                                <div
                                    key={`search-game-${game.id}-${index}`}
                                    data-testid={`search-game-${index}`}
                                    className="group cursor-pointer relative flex-shrink-0"
                                >  
                                    <GameCard
                                        game={game} 
                                        onClick={handleGameClick} 
                                    />
                                </div>
                            ))}
                        </div>
                    )}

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

export default SearchPage;
