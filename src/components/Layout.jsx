import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { PATHS } from "../features/navigation/paths";
import Header from "./Header";
import Footer from "./Footer";
import Sidebar from "./Sidebar";

export const NAV_ITEMS1 = [
  {
    icon: {
      active: "/assets/sidebar/home_c.png",
      inactive: "/assets/sidebar/home_w.png"
    },
    label: "Home",
    path: PATHS.home,
  },
  {
    icon: {
      active: "/assets/sidebar/slots_c.png",
      inactive: "/assets/sidebar/slots_w.png"
    },
    label: "Casino",
    path: PATHS.casino,
  },
];

export const NAV_ITEMS = [
  {
    icon: {
      active: "/assets/sidebar/home_c.png",
      inactive: "/assets/sidebar/home_w.png"
    },
    label: "Home",
    path: PATHS.home,
  },
  {
    icon: {
      active: "/assets/sidebar/sport_c.png",
      inactive: "/assets/sidebar/sport_w.png"
    },
    label: "Sport",
    path: PATHS.sport,
  },
  {
    icon: {
      active: "/assets/sidebar/slots_c.png",
      inactive: "/assets/sidebar/slots_w.png"
    },
    label: "Casino",
    path: PATHS.casino,
  },
  {
    icon: {
      active: "/assets/sidebar/routlie_c.png",
      inactive: "/assets/sidebar/routlie_w.png"
    },
    label: "Slots",
    path: PATHS.liveCasino,
  },
  {
    icon: {
      active: "/assets/sidebar/fast_c.png",
      inactive: "/assets/sidebar/fast_w.png"
    },
    label: "Fast Games",
    path: PATHS.crash,
  },
];

export const Layout = ({ children, address, onlySlots }) => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#15171e] flex flex-col">
      <Header address={address} />

      <div className="flex flex-1 relative">
        {/* DESKTOP SIDEBAR */}
        <div className="hidden md:block">
          <Sidebar onlySlots={onlySlots} />
        </div>

        {/* CONTENT AREA */}
        <div className="flex-1 w-full md:ml-[4.5rem] mt-[70px] md:mt-[80px] px-1 sm:px-4 overflow-x-hidden">
          <main className="mx-auto py-4 pl-2 pr-2 md:pr-6 md:pl-12">
            {children}
          </main>
          <Footer onlySlots={onlySlots} />
        </div>
      </div>

      {/* MOBILE BOTTOM MENU (HORIZONTAL SIDEBAR) */}
      <div className="md:hidden sticky bottom-0 z-[60] bg-[#1B1C25] border-t border-white/5 px-4 py-3 pb-8">
        <nav className="flex justify-between items-center max-w-md mx-auto">
          {(onlySlots ? NAV_ITEMS1 : NAV_ITEMS).map((item, index) => {
            const isActive = location.pathname === item.path;

            return (
              <Link
                to={item.path}
                key={index}
                className={`p-3 ${onlySlots? "mx-5": "mx-0"} rounded-2xl border-2 flex items-center justify-center transition-all ${
                  isActive
                    ? "border-[#7bff00] text-[#7bff00] shadow-[0_0_15px_rgba(123,255,0,0.2)]"
                    : "border-[#2a2d37] text-gray-500 hover:border-gray-600"
                }`}
              >
                <img
                  src={isActive ? item.icon.active : item.icon.inactive}
                  alt={item.label}
                  className="w-8 h-8"
                />
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
};
