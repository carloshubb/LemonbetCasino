import React, {useState, useRef, useEffect, useContext} from "react";
import { Routes, Route } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { SportPage } from "./pages/SportPage";
import CasinoPage from "./pages/CasinoPage";
import LiveCasinoPage from "./pages/LiveCasinoPage";
import CrashPage from "./pages/CrashPage";
import ProviderPage from "./pages/ProviderPage";
import {ProviderGamePage} from "./pages/ProviderGamePage";
import PromotionPage from "./pages/PromotionPage";
import PromotionDetailPage from "./pages/PromotionDetailPage";
import SubPages from "./pages/SubPages";
import GameLunchPage from "./pages/GameLunchPage";
import SearchPage from "./pages/SearchPage";
import SimplePage from "./pages/SimplePage";
import { AppContext } from "./AppContext";
import { callApi } from "./utils/Utils";
import { PATHS } from "./features/navigation/paths";
import "./App.css";
import LogoutModal from "./components/modal/LogoutModal";
import { Layout } from "./components/Layout";

function App() {
  const { contextData } = useContext(AppContext);
  const [categories, setCategories] = useState([]);
  const [resultTopGames, setResultTopGames] = useState(null);
  const [groupedCasinoGames, setGroupedCasinoGames] = useState([]);
  const [liveCasinoCategories, setLiveCasinoCategories] = useState([]);
  const [groupedLiveCasinoGames, setGroupedLiveCasinoGames] = useState([]);
  const [crashGamesCategories, setCrashGamesCategories] = useState([]);
  const [groupedCrashGames, setGroupedCrashGames] = useState([]);
  const [onlySlots, setOnlySlots] = useState(true);

  const calledRef = useRef(false);
  const [address, setAddress] = useState({
    support_whatsapp: "",
    support_telegram: "",
    support_email: "",
  });

  const getPage = (page) => {
    callApi( contextData, "GET", "/get-page?page=" + page, callbackGetPage, null );
  };

  const getCategories = () => {
    callApi(contextData, "GET", "/get-status", callbackGetCategories, null);
  };

  const callbackGetCategories = (result) => {
    if (result.status === 500 || result.status === 422) {
      setMessageCustomAlert(["error", result.message]);
    } else {
      setOnlySlots(result.slots_only);
      setResultTopGames(result);
      const fetch_address = {
        support_whatsapp: result.support_whatsapp,
        support_telegram: result.support_telegram,
        support_email: result.support_email,
      };
      setAddress(fetch_address);
    }
  };

  useEffect(() => {
    if (!onlySlots) {
      const getFetchData = async () => {
        const casinoData = await getGamePageApi("home");
        setGroupedCasinoGames(casinoData);

        const liveCasino = await getGamePage("livecasino");
        const liveCasinoData = await getGamePageApi("livecasino");
        setLiveCasinoCategories(liveCasino.categories || []);
        setGroupedLiveCasinoGames(liveCasinoData || []);

        const crashGames = await getGamePage("arcade");
        const crashGamesData = await getGamePageApi("arcade");
        setCrashGamesCategories(crashGames.categories || []);
        setGroupedCrashGames(crashGamesData || []);
      };
      getFetchData();
    }
  }, [onlySlots]);

  const callbackGetPage = (result) => {
    if (result.status === 500 || result.status === 422) {
      setMessageCustomAlert(["error", result.message]);
    } else {
      setCategories(result.data.categories);
    }
  };

  useEffect(() => {
    if (calledRef.current) return;
    calledRef.current = true;
    getCategories();
    getPage("home");
  }, []);

  const getGamePage = (page) =>
    new Promise((resolve) => {
      callApi(contextData, "GET", `/get-page?page=${page}`, (result) => {
        if (result.status === 500 || result.status === 422) resolve({});
        else resolve(result.data);
      });
    });

  const getGamePageApi = (page) =>
    new Promise((resolve) => {
      callApi(
        contextData,
        "GET",
        `/get-top-category-content?group=default_pages_${page}`,
        (result) => {
          if (result.status === 500 || result.status === 422) resolve({});
          else resolve(result.data);
        },
        null
      );
    });

  return (
    <div className="App">
      <Routes>
        <Route path={PATHS.home} element={<HomePage categories={categories} address={address} resultTopGames={resultTopGames} onlySlots={onlySlots} />} />
        <Route path={PATHS.sport} element={<SportPage address={address} /> }/>
        <Route path={PATHS.casino} element={<CasinoPage categories={categories} games={groupedCasinoGames} address={address} onlySlots={onlySlots} />}/>
        <Route path={PATHS.liveCasino} element={<LiveCasinoPage categories={liveCasinoCategories} games={groupedLiveCasinoGames} address={address} onlySlots={onlySlots} />}/>
        <Route path={PATHS.crash} element={<CrashPage categories={crashGamesCategories} games={groupedCrashGames} address={address} onlySlots={onlySlots} />}/>
        <Route path={PATHS.provider} element={<ProviderPage categories={categories} address={address} onlySlots={onlySlots} />}/>
        <Route path={PATHS.games} element={<ProviderGamePage address={address} onlySlots={onlySlots} />}/>
        <Route path={PATHS.promotions} element={<PromotionPage address={address} onlySlots={onlySlots} />}/>
        <Route path={PATHS.promotionDetail} element={<PromotionDetailPage address={address} onlySlots={onlySlots} />}/>
        <Route path={PATHS.launchGame} element={<GameLunchPage address={address} onlySlots={onlySlots} />}/>
        <Route path={PATHS.search} element={<SearchPage address={address} onlySlots={onlySlots} />}/>
        <Route path={PATHS.simplePage} element={<SimplePage address={address} onlySlots={onlySlots} />}/>
        <Route path={PATHS.jokers} element={<SubPages categories={categories} games={groupedCasinoGames} pagename="joker" address={address} onlySlots={onlySlots} />}/>
        <Route path={PATHS.megaways} element={<SubPages categories={categories} games={groupedCasinoGames} pagename="megaways" address={address} onlySlots={onlySlots} />}/>
        <Route path={PATHS.ruletas} element={<SubPages categories={categories} games={groupedCasinoGames} pagename="roulette" address={address} onlySlots={onlySlots} />}/>
        <Route path={PATHS.hot} element={<SubPages categories={categories} games={groupedCasinoGames} pagename="hot" address={address} onlySlots={onlySlots} />}/>
        <Route path={PATHS.bigbass} element={<SubPages categories={categories} games={groupedCasinoGames} pagename="bigbass" address={address} onlySlots={onlySlots} />}/>
        <Route
          path="/logout"
          element={
            <Layout>
              <LogoutModal />
            </Layout>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
