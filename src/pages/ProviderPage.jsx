import React, { useContext } from 'react';
import { Layout } from '../components/Layout';
import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../AppContext';
import { PATHS } from '../features/navigation/paths';

const ProviderPage = ({ categories }) => {
  const { contextData } = useContext(AppContext);
  const navigate = useNavigate();

  const handleProviderClick = (provider) => {
    navigate(`${PATHS.games}?pageName=home&providerName=${encodeURIComponent(provider.name)}`);
  };

  return (
    <Layout>
      <div className="bg-[#1B1C25] sm:mt-4 rounded-2xl border border-white/5 min-h-screen">
        {/* Header */}
        <div className="flex items-center gap-2 px-4 sm:px-8 py-6 border-b border-white/5">
            <button 
              onClick={() => navigate(PATHS.home)} 
              className="bg-[#7bff00] p-1.5 rounded-full text-black group-hover:scale-110 transition-transform">
              <ChevronLeft size={18} strokeWidth={3} />
            </button>
            <h1 className="text-xl font-bold text-white">
              Proveedores
            </h1>
        </div>

        {/* Providers Grid */}
        <div className="px-2 sm:px-8 py-6">
          {categories && categories.length > 0 ? (
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-6 xl:grid-cols-8 gap-4">
              {categories.map((provider, index) => {
                const imageSrc = provider.image_local
                  ? contextData.cdnUrl + provider.image_local
                  : '/assets/games-not-found.png';
                
                return (
                  <div
                    key={provider.id || index}
                    onClick={() => handleProviderClick(provider)}
                    className="group cursor-pointer bg-[#1B1C25] border border-white/5 rounded-2xl p-4"
                  >
                    <div className="flex flex-col items-center justify-center h-10 sm:h-12">
                      <img
                        src={imageSrc}
                        alt={provider.name}
                        className="w-full h-full object-contain max-h-10 sm:max-h-12"
                      />
                      <p className="text-white text-sm font-medium text-center group-hover:text-[#7bff00] transition-colors">
                        {provider.name}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col justify-center items-center h-64 py-10">
              <img
                src="/assets/games-not-found.png"
                alt="No providers found"
                className="w-48 sm:w-64 h-48 sm:h-64"
              />
              <p className="text-white text-center text-sm sm:text-lg font-bold mt-4">
                No hay proveedores disponibles
              </p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default ProviderPage;
