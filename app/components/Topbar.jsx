"use client";

import { MagnifyingGlass } from "@phosphor-icons/react";
import ProfileDropdown from "./Profile_dropdown";
import NotificationDropdown from "./NotificationDropdown";
import ThemeToggle from "./ThemeToggle";
import { useEffect, useState } from "react";

import SearchModal from "./SearchModal";



export default function Topbar() {

  const [searchOpen, setSearchOpen] = useState(false);

 useEffect(() => {
  const handler = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "k") {
      e.preventDefault();
      setSearchOpen(true);
    }
  };
  document.addEventListener("keydown", handler);
  return () => document.removeEventListener("keydown", handler);
}, []);

return (
  <header
    className="
      sticky top-0 z-40
      border-b border-slate-300 dark:border-slate-700
      bg-white dark:bg-slate-800
      text-black dark:text-white
      transition-colors duration-300
    "
  >
    <div
      className="
        flex items-center justify-between
        px-4 py-3
        md:px-6 md:py-5
      "
    >
      {/* LEFT */}
      <div className="flex items-center gap-3">
        {/* Desktop title */}
        <div className="hidden md:flex flex-col">
          <h1 className="text-3xl font-medium tracking-wide">
            Dashboard
          </h1>
          <h2 className="text-base text-slate-600 dark:text-slate-300">
            Next.js Admin Dashboard Solution
          </h2>
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-3 md:gap-4">
        {/* Desktop Search */}
        <div
          onClick={() => setSearchOpen(true)}
          className="relative hidden md:block w-64 cursor-pointer"
        >
          <MagnifyingGlass
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
            size={20}
          />
          <div
            className="
              h-12 w-full rounded-full
              bg-slate-200 dark:bg-slate-700
              pl-12 pr-4
              text-base
              text-slate-500 dark:text-slate-300
              flex items-center
            "
          >
            Search…
            <span className="ml-auto text-xs text-slate-400">
              Ctrl K
            </span>
          </div>
        </div>

        {/* Mobile Search Icon */}
        <button
          onClick={() => setSearchOpen(true)}
          className="
            md:hidden
            rounded-full p-3
            bg-slate-200 dark:bg-slate-700
          "
        >
          <MagnifyingGlass size={20} />
        </button>

        {/* Actions */}
        <ThemeToggle />
        <NotificationDropdown />
        <ProfileDropdown />
      </div>
    </div>

    <SearchModal
      open={searchOpen}
      onClose={() => setSearchOpen(false)}
    />
  </header>
);
}