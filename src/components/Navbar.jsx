import { useState } from "react";
import { motion } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";

const NAV_ITEMS = ["home", "about", "skills", "projects", "certificates", "achievements", "contact"];
const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-slate-950";

export function Navbar({ active, dark, setDark }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 backdrop-blur-xl bg-white/80 dark:bg-slate-950/60 border-b border-slate-200 dark:border-white/5 transition-colors duration-300">
      <div className="flex justify-between items-center px-5 sm:px-8 py-4">
        <a
          href="#home"
          className={`text-2xl font-display font-bold tracking-tight text-slate-900 dark:text-white drop-shadow-[0_0_15px_rgba(56,189,248,0.4)] rounded-lg ${FOCUS_RING}`}
        >
          Abhishek<span className="text-cyan-400">.</span>
        </a>

        <div className="hidden md:flex items-center gap-5 lg:gap-8 text-sm font-medium">
          {NAV_ITEMS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className={`relative py-2 px-1 rounded-md transition-colors duration-300 ${FOCUS_RING} ${
                active === id
                  ? "text-cyan-600 dark:text-cyan-400"
                  : "text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              {id.charAt(0).toUpperCase() + id.slice(1)}
              {active === id && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-400 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.8)]"
                />
              )}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setDark(!dark)}
            className={`p-2 rounded-full hover:bg-slate-200/70 dark:hover:bg-white/10 transition-colors ${FOCUS_RING}`}
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
          >
            {dark ? "☀️" : "🌙"}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`md:hidden p-2 rounded-lg text-slate-700 dark:text-gray-300 hover:bg-slate-200/70 dark:hover:bg-white/10 transition-colors ${FOCUS_RING}`}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden px-5 pb-4 pt-1 border-t border-slate-200 dark:border-white/5 flex flex-wrap gap-2">
          {NAV_ITEMS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setMenuOpen(false)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${FOCUS_RING} ${
                active === id
                  ? "bg-cyan-400/15 text-cyan-600 dark:text-cyan-400 border border-cyan-400/30"
                  : "text-slate-700 dark:text-gray-300 hover:bg-slate-200/60 dark:hover:bg-white/5"
              }`}
            >
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
