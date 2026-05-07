import React from 'react';
import { Layout } from '../components/Layout';
import { ChevronLeft } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { PATHS } from '../features/navigation/paths';

const PromotionDetailPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  // Promotion data - in a real app, this would come from an API
  const promotionData = {
    1: {
      title: 'Bote',
      image: '/assets/Promotion/promo-banner.webp',
      terms: [
        'La oferta del jackpot ofrece a los jugadores la oportunidad de ganar grandes premios al jugar juegos elegibles.',
        'Cada apuesta contribuye a la posibilidad de ganar el jackpot.',
        'Los premios del jackpot se otorgan según las reglas del juego y las condiciones de la promoción.',
        'Los ganadores serán notificados a través de los canales de comunicación oficiales.',
        'Las ganancias del jackpot pueden estar sujetas a requisitos de apuesta o condiciones de retiro.',
        'La promoción está sujeta a cambios o cancelaciones a discreción del operador.'
      ]
    },
    2: {
      title: 'Premios diarios',
      image: '/assets/Promotion/promo-banner-1.webp',
      terms: [
        'La función de premios diarios recompensa a los jugadores con bonos diarios según su actividad de juego.',
        'Los jugadores elegibles reciben recompensas como créditos de bonificación, giros gratis o reembolsos.',
        'Los premios diarios se otorgan según los términos y condiciones de la promoción.',
        'Las recompensas pueden estar sujetas a requisitos de apuesta o restricciones de uso.',
        'La disponibilidad y la naturaleza de los premios diarios pueden variar y están sujetos a cambios.',
        'La promoción se rige por las reglas y políticas generales del operador.'
      ]
    },
    3: {
      title: 'Cashback semanal',
      image: '/assets/Promotion/promo-banner-2.png',
      terms: [
        'Período de promoción: del 1 de junio al 31 de agosto de 2025.',
        'Cashback aumentado del 15% en todas las pérdidas en tragamonedas.',
        'Monto mínimo de cashback: 10 USD.',
        'El cashback se acredita todos los viernes.',
        'Sin requisitos de apuesta.',
        'Disponible solo para jugadores activos que hayan realizado al menos 3 depósitos durante el mes.'
      ]
    }
  };

  const promotion = promotionData[id];

  if (!promotion) {
    return (
      <Layout>
        <div className="bg-[#1B1C25] sm:mt-4 rounded-2xl border border-white/5 animate-slide-up p-8">
          <p className="text-white">Promoción no encontrada</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="bg-[#1B1C25] sm:mt-4 rounded-2xl border border-white/5 animate-slide-up">
        {/* Header */}
        <div className="flex items-center gap-2 px-4 sm:px-8 py-4 mt-4">
          <button 
            onClick={() => navigate(PATHS.promotions)} 
            className="bg-[#7bff00] p-1.5 rounded-full text-black hover:scale-110 transition-transform">
            <ChevronLeft size={18} strokeWidth={3} />
          </button>
          <h1 className="text-xl font-bold text-white">
            {promotion.title}
          </h1>
        </div>

        {/* Main Content */}
        <div className="px-4 sm:px-8 py-6">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Left Section - Promotional Graphic */}
            <div className="flex relative">
              <div className="relative h-[250px] sm:h-[350px] w-[600px] sm:w-[700px] bg-gradient-to-br from-[#1a1c24] to-[#15171e] rounded-2xl overflow-hidden">
                {/* Green Glow Background Effect */}
                <div 
                  className="absolute inset-0"
                  style={{
                    background: 'radial-gradient(ellipse at bottom left, rgba(123, 255, 0, 0.3) 0%, transparent 60%)'
                  }}
                />
                
                {/* Promotion Image */}
                <img
                  src={promotion.image}
                  alt={promotion.title}
                  className="relative w-full h-full object-cover z-10"
                />
              </div>
            </div>

            {/* Right Section - Terms and Conditions */}
            <div className="flex-1 lg:w-1/3">
              <div className="bg-[#1a1c24] border border-white/5 p-6 rounded-2xl p-6 h-full">
                <h2 className="text-white font-bold text-lg mb-4">Términos:</h2>
                <ol className="space-y-3 list-decimal list-inside">
                  {promotion.terms.map((term, index) => (
                    <li key={index} className="text-white text-sm leading-relaxed">
                      {term}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default PromotionDetailPage;
