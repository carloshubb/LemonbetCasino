import React, { useState, useRef, useEffect } from "react";
import { Bell, Mail } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import LoginModal from "./modal/LoginModal";
import { PATHS } from "../features/navigation/paths";
import { SupportModal } from "./modal/SupportModal";
import { useUser } from "../features/user/useUser";

const Header = ({ address }) => {
  const { user } = useUser();
  const [showLogin, setShowLogin] = useState(false);
  const [showSupport, setShowSupport] = useState(false);
  const [ripple, setRipple] = useState({ x: 0, y: 0, show: false, key: 0 });
  const [balanceRipple, setBalanceRipple] = useState({ x: 0, y: 0, show: false, key: 0 });
  const promotionsButtonRef = useRef(null);
  const balanceLinkRef = useRef(null);
  const navigate = useNavigate();
  const session = localStorage.getItem("session");
  const isLoggedIn = user && session;

  const formatBalance = (value) => {
    if (value == null) return "0,00";
  
    const num = Number(value);
    if (isNaN(num)) return "0,00";
    
    return new Intl.NumberFormat("de-DE", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(Number(num));
  };
  
  return (
    <header className="fixed top-0 w-screen right-0 z-40 bg-[#1B1C25] h-20 flex items-center justify-between px-6  ">
      <div className="flex items-center gap-3">
        <Link to='/' className="flex items-center gap-2">
          <img src="/assets/lemonbet-logo.png" alt="logo" className="w-full h-7" />
        </Link>
      </div>

      <div className="flex items-center gap-4">
        <button
          ref={promotionsButtonRef}
          data-testid="promotions-button"
          onClick={(e) => {
            if (promotionsButtonRef.current) {
              const rect = promotionsButtonRef.current.getBoundingClientRect();
              const x = e.clientX - rect.left;
              const y = e.clientY - rect.top;
              setRipple(prev => ({ x, y, show: true, key: prev.key + 1 }));
              setTimeout(() => {
                setRipple(prev => ({ ...prev, show: false }));
              }, 600);
              // Delay navigation to allow ripple to show
              setTimeout(() => {
                navigate(PATHS.promotions);
              }, 100);
            }
          }}
          className="px-6 py-2 rounded-full border hidden md:block border-[#7bff00] text-[#c4f199] hover:bg-gray-700 font-semibold relative overflow-hidden"
          style={{ transition: "background-color 0.3s, color 0.3s" }}
        >
          <span className="relative z-10">PROMOTIONS</span>
          {ripple.show && (
            <span
              key={ripple.key}
              className="absolute rounded-full animate-ripple pointer-events-none"
              style={{
                left: `${ripple.x}px`,
                top: `${ripple.y}px`,
                transform: 'translate(-50%, -50%) translateZ(0)',
                zIndex: 1,
                backgroundColor: '#bff38e',
                willChange: 'transform, opacity, width, height',
              }}
            />
          )}
        </button>
        {isLoggedIn && (
          <div
            ref={balanceLinkRef}
            onClick={(e) => {
              if (balanceLinkRef.current) {
                const rect = balanceLinkRef.current.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                // Update ripple state with new key to force re-render
                setBalanceRipple(prev => ({ x, y, show: true, key: prev.key + 1 }));
                setTimeout(() => {
                  setBalanceRipple(prev => ({ ...prev, show: false }));
                }, 600);
                // Delay navigation to allow ripple to render and show
                setTimeout(() => {
                  navigate('/logout');
                }, 150);
              }
            }}
            className="px-4 py-2 border border-[#7bff00] rounded-full relative overflow-hidden hover:bg-[#c3f397]/10 cursor-pointer">
            <span className="relative z-10 text-[#7bff00]">{formatBalance(user.balance)}</span>
            <span className="relative z-10 text-white ml-2">ARS</span>
            {balanceRipple.show && (
              <span
                key={balanceRipple.key}
                className="absolute rounded-full animate-ripple pointer-events-none"
                style={{
                  left: `${balanceRipple.x}px`,
                  top: `${balanceRipple.y}px`,
                  transform: 'translate(-50%, -50%) translateZ(0)',
                  zIndex: 1,
                  backgroundColor: '#bff38e',
                  willChange: 'transform, opacity, width, height',
                }}
              />
            )}
          </div>
        )}
        {!isLoggedIn && (
          <>
            <button
              className="border border-black rounded-2xl py-2 px-4 font-semibold text-black bg-gradient-to-br from-[#7ce47f] to-[#e7e681]"
              onClick={() => setShowLogin(true)}
            >
              ENTRAR
            </button>
            <button
              className="text-white  transition-colors p-3 rounded-full hover:bg-white/5"
              aria-label="Messages"
              onClick={() => setShowSupport(true)}
            >
              <Mail size={32} />
            </button>
          </>
          
        )}
        
        <LoginModal isOpen={showLogin} onClose={() => setShowLogin(false)} />
        {showSupport && (
          <SupportModal 
            address={address} 
            close={() => setShowSupport(false)} 
          />
        )}
      </div>
    </header>
  );
};

export default Header;
