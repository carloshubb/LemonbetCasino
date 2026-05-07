import React, { useState, useRef, useEffect } from "react";
import { X, Eye, EyeOff, ChevronLeft } from "lucide-react";
import { useUser } from "./../../features/user/useUser";

const LoginModal = ({ isOpen, onClose, onLoginSuccess }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const modalRef = useRef(null);
  const [username, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const { logIn, isLogInLoading } = useUser();

  const startClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, 350); // matches fadeOut animation
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // call logIn, and close dialog only on success
    logIn(username, password, () => {
      // Wait a bit for session to be set in localStorage
      setTimeout(() => {
        if (onLoginSuccess) {
          onLoginSuccess();
        }
        startClose();
      }, 100);
    });
  };

  // ESC close
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") startClose();
    };

    if (isOpen) {
      window.addEventListener("keydown", handleEsc);
    } else {
      window.removeEventListener("keydown", handleEsc);
    }

    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen]);

  // Focus trap
  useEffect(() => {
    if (isOpen && modalRef.current) {
      modalRef.current.focus();
    }
  }, [isOpen]);

  const handleBackdropClick = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      startClose();
    }
  };

  if (!isOpen && !isClosing) return null;


  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-end md:items-center justify-end md:justify-center p-0 md:p-4">
      <div className="absolute inset-0 bg-black/60" onClick={handleBackdropClick} />

      {/* MAIN CONTAINER */}
      <div 
        ref={modalRef}
        className="z-10 w-full max-w-4xl overflow-hidden flex flex-col md:flex-row md:items-center shadow-2xl animate-slide-up md:animate-none rounded-t-[40px] md:rounded-[40px] bg-[#1a1c24] md:bg-transparent"
        tabIndex={-1}
      >   
        <div className="md:hidden w-full flex items-center px-4 py-4 z-20 bg-transparent">
        <button
          onClick={onClose}
            className="bg-[#7bff00] p-2 rounded-full text-black hover:scale-110 transition-transform"
        >
            <ChevronLeft size={18} strokeWidth={3} />
        </button>
          <span className="text-white text-lg font-semibold pl-2 ">Entrar</span>
          <div className="w-full" /> {/* Spacer for centering */}

        </div>
        <hr className="w-full border-white/20 mb-2 md:hidden" />
        {/* LEFT PANEL - Character with Vertical Gradient (Shorter, Centered) */}
        <div className="relative w-full md:w-1/2 rounded-[20px] md:rounded-s-[40px] h-[250px] md:h-[400px] bg-gradient-to-t from-[#7bff00] via-[#9eff33] to-[#ffeb3b] flex items-center justify-center overflow-hidden md:self-center">
          <img
            src="/assets/cute-girl.png"
            alt="Welcome character"
            className="object-contain z-10 relative h-full w-auto"
          />
        </div>

        {/* RIGHT PANEL - Login Form (Taller) */}
        <div 
          className="relative w-full md:w-1/2 min-h-[450px] md:h-[450px] p-6 md:p-12 flex flex-col rounded-b-[40px] md:rounded-[40px] md:-ml-[100px] z-10 bg-[#1b1d26] md:bg-transparent"
          style={{
            backgroundImage: 'url(/assets/rectangle.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'left center',
            backgroundRepeat: 'no-repeat'
          }}
        >
          {/* HEADER - Logo, Entrar, Close Button (Desktop Only) */}
          <div className="hidden md:flex items-center justify-between mb-6 -mt-[30px] -mx-6">
            <div className="flex items-center gap-3">
              <img
                src="/assets/lemonbet-logo.png"
                alt="Lemonbet Logo"
                className="h-10 md:h-12"
              />
              <span className="h-12 w-px bg-gray-500/40"/>
              <span className="text-white text-md md:text-lg mt-2 font-medium">Entrar</span>
        </div>

            <button
              onClick={onClose}
              className="text-white hover:text-gray-300 transition-colors z-50"
            >
              <X size={24} />
            </button>
          </div>

          {/* WELCOME MESSAGE */}
          <h2 className="text-white text-xl md:text-2xl font-bold mt-0 sm:mt-6 mb-2 md:mb-4 text-center">
            ¡Me alegra verte!
          </h2>

          {/* FORM */}
          <form 
            className="flex flex-col gap-4 flex-1 mt-2 md:mt-6"
            onSubmit={handleSubmit}
          >
            {/* USERNAME FIELD */}
            <div className="relative md:-mr-10 md:px-8">
              <input
                type="text"
                placeholder="Nombre de usuario"
                value={username}
                onChange={(e) => setUserName(e.target.value)}
                className="w-full bg-[#13151b] border border-gray-600 rounded-xl px-4 py-3 md:py-2 hover:border-gray-400 text-white placeholder-gray-500 focus:outline-none focus:border-[#7bff00] transition-colors"
                disabled={isLogInLoading}
              />
            </div>

            {/* PASSWORD FIELD */}
            <div className="relative md:-mr-10 md:px-8 mt-2 md:mt-4">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#13151b] border border-gray-600 rounded-xl px-4 py-3 md:py-2 pr-12 hover:border-gray-400 text-white placeholder-gray-500 focus:outline-none focus:border-[#7bff00] transition-colors"
                disabled={isLogInLoading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors mr-0 sm:mr-8"
              >
                {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
              </button>
            </div>

            <div className="relative md:-mr-10 md:px-8">
              {/* LOGIN BUTTON */}
            <button
              type="submit"
                disabled={isLogInLoading}
                className="w-full py-3 md:py-2 mt-4 bg-gradient-to-r from-[#7bff00] to-[#ffeb3b] text-black font-black rounded-xl uppercase tracking-wider hover:brightness-110 active:scale-[0.98] transition-all shadow-[0_4px_15px_rgba(123,255,0,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {isLogInLoading ? 'CARGANDO...' : 'ENTRAR'}
            </button>
            </div>            
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
