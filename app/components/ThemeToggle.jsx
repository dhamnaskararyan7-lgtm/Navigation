"use client";

import { Moon, Sun } from "@phosphor-icons/react";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(null); // null avoids hydration mismatch

  // Load theme on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme) {
      const dark = savedTheme === "dark";
      setIsDark(dark);
      document.documentElement.classList.toggle("dark", dark);
    } else {
      // fallback to system preference
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;
      setIsDark(prefersDark);
      document.documentElement.classList.toggle("dark", prefersDark);
    }
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  if (isDark === null) return null; // avoid flash

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="
        relative flex items-center
        h-9 w-16 md:h-12 md:w-24
        rounded-full
        bg-slate-300 dark:bg-slate-900
        transition-colors
       
      "
    >
      <span
        className={`
          absolute left-1
          flex items-center justify-center
          h-7 w-7 md:h-9 md:w-9
          rounded-full bg-slate-800
          shadow
          transition-transform duration-300
          ${isDark ? "translate-x-7 md:translate-x-12" : "translate-x-0"}
        `}
      >
        {isDark ? (
          <Moon size={16} className="text-black-800" />
        ) : (
          <Sun size={16} className="text-black-800" />
        )}
      </span>
    </button>
  );
}
