import React, { useState, useContext } from 'react';
import { Layout } from '../components/Layout';
import { Dice6, Trophy, Sparkles, Filter, Users } from 'lucide-react';
import { AppContext } from "./../AppContext";
import { GameSection } from '../components/GameSection';
import { callApi } from "./../utils/Utils";
import SearchGame from '../components/SearchGame';
import { ProviderSection } from '../components/ProviderSection';

const LiveCasinoPage = ({ categories, games }) => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedGameType, setSelectedGameType] = useState('all');
  const [selectedProvider, setSelectedProvider] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const { contextData } = useContext(AppContext);

  return (
    <Layout>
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
            pagename="livecasino"
          />

          {games?.map((group, index) => {
            if (!group.top_content?.length) return null;

            const games = group.top_content.map((game) => ({
              id: game.id,
              title: game.name,
              image:
                game.image_local !== null
                  ? contextData.cdnUrl + game.image_local
                  : game.image_url,
            }));

            // 🔗 Build link for “Mostrar todo”
            const showAllLink = `/games?providerName=${encodeURIComponent(
              group.name
            )}&pageName=${encodeURIComponent("livecasino")}`;

            return (
              <ProviderSection
                key={group.id}
                title={group.name}
                games={games}
                icon={contextData.cdnUrl + group.image_local}
                link={showAllLink}
              />
            );
          })}

        </div>
    </Layout>
  );
};

export default LiveCasinoPage;
