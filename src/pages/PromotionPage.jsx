import React from 'react';
import { Layout } from '../components/Layout';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PATHS } from '../features/navigation/paths';

const PromotionPage = () => {
  const navigate = useNavigate();

  const promotions = [
    {
      id: 1,
      image: '/assets/Promotion/promo-banner.webp',
      label: 'Bote',
    },
    {
      id: 2,
      image: '/assets/Promotion/promo-banner-1.webp',
      label: 'Premios diarios',
    },
    {
      id: 3,
      image: '/assets/Promotion/promo-banner-2.png',
      label: 'Cashback semanal',
    }
  ];

  return (
    <Layout>
      <div className="bg-[#1B1C25] sm:mt-4 rounded-2xl border border-white/5 animate-slide-up">
        {/* Header */}
        <div className="flex items-center gap-2 px-4 sm:px-8 py-4 mt-4 border-white/5">
          <button 
            onClick={() => navigate(PATHS.home)} 
            className="bg-[#7bff00] p-1.5 rounded-full text-black hover:scale-110 transition-transform">
            <ChevronLeft size={18} strokeWidth={3} />
          </button>
          <h1 className="text-xl font-bold text-white">
            Promociones
          </h1>
        </div>

        {/* Promotions Content */}
        <div className="flex justify-center px-4 sm:px-8 py-6">
          <div className="grid w-[1100px] grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-4">
            {promotions.map((promotion) => (
              <div
                key={promotion.id}
                onClick={() => navigate(PATHS.promotionDetail.replace(':id', promotion.id))}
                className="group cursor-pointer bg-[#1a1c24] border p-4 border-white/5 rounded-2xl overflow-hidden relative hover:border-[#7bff00]/50 transition-all"
              >
                {/* Card Graphic Area with Green Glow Effect */}
                <div className="relative h-36 sm:h-42 bg-gradient-to-br from-[#1a1c24] to-[#15171e] overflow-hidden">
                  {/* Green Glow Background Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#7bff00]/20 via-[#7bff00]/5 to-transparent" 
                       style={{
                         background: 'radial-gradient(ellipse at center, rgba(123, 255, 0, 0.15) 0%, transparent 70%)'
                       }}
                  />
                  
                  {/* Promotion Image */}
                  <img
                    src={promotion.image}
                    alt={promotion.label}
                    className="relative w-full h-full object-cover z-10 rounded-2xl"
                  />
                </div>

                {/* Bottom Label Section */}
                <div className="px-4 pt-6 bg-[#1a1c24] border-t border-white/5 flex items-center justify-between">
                  <span className="text-white font-bold text-sm sm:text-base">
                    {promotion.label}
                  </span>
                  <ChevronRight size={20} className="text-gray-700" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default PromotionPage;
