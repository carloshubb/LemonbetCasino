import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom"; // Added useLocation
import { PATHS } from "../features/navigation/paths";


const Sidebar = ({ onlySlots }) => {
  const [time, setTime] = useState(new Date());
  const location = useLocation();
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const navItems = onlySlots
  ? [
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
      }
    ]
  : [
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


  return (
    <aside className="fixed  left-0 mt-16 top-0 h-[93vh] w-24 bg-[#1B1C25] flex flex-col items-center py-8 z-50">
      <div className="flex mt-5 flex-col gap-5">
        {navItems.map((item, index) => {
          const isActive = location.pathname === item.path;

          return (
            <Link
              to={item.path}
              key={index}
              className={`p-3 rounded-2xl border-2 flex items-center justify-center transition-all  ${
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
      </div>

      <div className={` ml-1 flex flex-col ${onlySlots ? "mt-96" : "mt-40"} px-2`}>
        <div className="text-white text-[13px] font-bold leading-tight">
          {time.toLocaleDateString("en-GB", { weekday: "long" })}
        </div>
        <div className="text-white text-[13px] font-bold leading-tight mb-1">
          {time.toLocaleDateString("en-GB").replace(/\//g, ".")}
        </div>
        <div className="text-[#7bff00] text-3xl font-medium tracking-tighter">
          {time.toLocaleTimeString("en-GB", {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
