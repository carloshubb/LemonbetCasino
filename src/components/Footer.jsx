import React from "react";
import { useNavigate } from "react-router-dom";
import { PATHS } from "../features/navigation/paths";

const Footer = ({ onlySlots }) => {
  const navigate = useNavigate();
  const navLinks1 = [
    "Inicio",
    "Casino",
    "Simple Page",
  ];

  const navLinks = [
    "Inicio",
    "Deportes",
    "Casino",
    "Casino en Vivo",
    "Juegos de Crash",
    "Simple Page",
  ];

  const handleLinkClick = (link) => {
    if (link === "Inicio") {
      navigate(PATHS.home);
    } else if (link === "Deportes") {
      navigate(PATHS.sport);
    } else if (link === "Casino") {
      navigate(PATHS.casino);
    } else if (link === "Casino en Vivo") {
      navigate(PATHS.liveCasino);
    } else if (link === "Juegos de Crash") {
      navigate(PATHS.crash);
    } else if (link === "Simple Page") {
      navigate(PATHS.simplePage);
    }
  };

  return (
    <footer
      data-testid="footer"
      className="mt-2 sm:mt-6  md:ml-12 md:mr-6 rounded-t-2xl py-8 border-t border-[#3a3a3d] bg-[#1B1C25]"
    >
      {/* Navigation Links - flex-wrap allows links to flow to next line on mobile */}
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-4 mb-8 px-4">
        {(onlySlots ? navLinks1 : navLinks).map((link, index) => (
          <React.Fragment key={index}>
          <button
            onClick={() => handleLinkClick(link)}
            data-testid={`footer-link-${link.toLowerCase().replace(/\s+/g, "-")}`}
            className="text-sm text-gray-200 font-medium transition-colors duration-300 cursor-pointer"
          >
            {link}
          </button>
          {index < navLinks.length - 1 && (
            <span className="h-6 w-px bg-gray-500/40"/>
          )}
          </React.Fragment>
          
        ))}
      </div>

      {/* Legal Text - Responsive padding and centered text */}
      <div className="text-center text-[10px] sm:text-xs text-gray-500 space-y-2 max-w-4xl mx-auto px-6">
        <p className="leading-relaxed">
        La administración del sitio "Lemonbet" se compromete a proporcionar el servicio de recepción de apuestas sobre resultados deportivos. El usuario del sitio "Lemonbet" se compromete a pagar acreditando fondos en la cuenta de juego.
        </p>
        <p>
        El servicio es una oportunidad para realizar una apuesta sobre el resultado de un evento deportivo.
        </p>
        <p className="mt-4 opacity-70">
        Todos los derechos reservados y protegidos por la ley © 2026
        </p>
      </div>

      {/* Responsibility Badge */}
      <div className="flex items-center justify-center mt-2 pb-4">
        <div className="flex items-center gap-2 px-4 py-2  rounded-lg ">
          <span className="flex flex-row text-xs sm:text-sm items-end text-gray-400">
          Apuesta <br/>
          Responsabilidad
          </span>
          <span className="text-base sm:text-lg font-bold rounded-full text-gray-300 border border-[#3a3a3d] p-2">
            18+
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
