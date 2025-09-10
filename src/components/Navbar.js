import React, { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const { pathname } = useLocation();
  const [hidden, setHidden] = useState(false);
  const [lastScroll, setLastScroll] = useState(0);

  // Detect scroll to hide/show navbar
  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      if (current > lastScroll && current > 50) {
        setHidden(true); // hide when scrolling down
      } else {
        setHidden(false); // show when scrolling up
      }
      setLastScroll(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScroll]);

  return (
    <nav
      className={`backdrop-blur-md bg-gradient-to-r from-slate-900/80 via-slate-800/70 to-slate-900/80 border-b border-white/10 sticky top-0 z-40 shadow-md transition-transform duration-300 ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="max-w-6xl mx-auto px-3 sm:px-4 py-2 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="font-extrabold tracking-tight text-base sm:text-lg bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent hover:scale-105 transition-transform"
        >
          💼 Tracker
        </Link>

        {/* Links */}
        <div className="flex items-center gap-1 sm:gap-3">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `px-2 sm:px-3 py-1 sm:py-2 rounded-md text-xs sm:text-sm font-medium relative transition 
              ${
                isActive
                  ? "text-emerald-400 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-emerald-400"
                  : "text-white/80 hover:text-white hover:bg-white/10"
              }`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/jobs"
            className={({ isActive }) =>
              `px-2 sm:px-3 py-1 sm:py-2 rounded-md text-xs sm:text-sm font-medium relative transition 
              ${
                isActive
                  ? "text-emerald-400 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-emerald-400"
                  : "text-white/80 hover:text-white hover:bg-white/10"
              }`
            }
          >
            Jobs
          </NavLink>

          <NavLink
            to="/add"
            className={({ isActive }) =>
              `px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold shadow-sm transition 
              ${
                isActive
                  ? "bg-emerald-500 text-white"
                  : "bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-900 hover:from-emerald-500 hover:to-cyan-500"
              }`
            }
          >
            + Add
          </NavLink>
        </div>
      </div>

      {/* Subtle route hint */}
      <div className="text-[10px] sm:text-xs text-white/50 text-center pb-1 sm:pb-2 italic tracking-wide">
        {pathname}
      </div>
    </nav>
  );
}
