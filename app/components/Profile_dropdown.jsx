"use client";

import { useState, useRef, useEffect } from "react";
import {
  User,
  Gear,
  SignOut,
  CaretDown,
} from "@phosphor-icons/react";
import { useProfile } from "@/hooks/useProfile";

export default function ProfileDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const { data: profile, isLoading, isError } = useProfile();

  // Close dropdown on outside click + ESC
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") setOpen(false);
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    document.addEventListener("keydown", handler);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("keydown", handler);
    };
  }, []);

  return (
    <div className="relative" ref={ref}>
      {/* Trigger */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="
          flex items-center gap-2
          rounded-full px-2 py-1
          hover:bg-slate-100 dark:hover:bg-slate-700
          transition-colors
        "
      >
        <img
          src={profile?.avatar || "https://i.pravatar.cc/40"}
          alt="avatar"
          className="h-10 w-10 md:h-12 md:w-12 rounded-full"
        />

        {/* Hide name on small screens */}
        <span className="hidden md:block text-sm font-medium tracking-widest">
          {isLoading ? "Loading..." : profile?.name || "User"}
        </span>

        <CaretDown
          size={16}
          className={`text-slate-600 dark:text-slate-300 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Dropdown */}
      {open && (
        <div
          className="
            absolute right-0 mt-3
            w-[90vw] max-w-sm
            rounded-xl
            bg-white dark:bg-slate-800
            p-3
            shadow-xl
            border border-slate-300 dark:border-slate-700
            animate-in fade-in zoom-in-95
          "
        >
          {/* User Info */}
          <div className="flex items-center gap-3 border-b border-slate-300 dark:border-slate-700 pb-3">
            <img
              src={profile?.avatar || "https://i.pravatar.cc/60"}
              className="h-10 w-10 rounded-full"
              alt="profile"
            />

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">
                {isLoading ? "Loading..." : profile?.name || "User"}
              </p>

              <p className="truncate text-xs text-slate-600 dark:text-slate-400">
                {isError
                  ? "Failed to load profile"
                  : profile?.email || ""}
              </p>
            </div>
          </div>

          {/* Menu */}
          <div className="mt-2 space-y-1">
            <DropdownItem icon={<User size={18} />} text="View profile" />
            <DropdownItem icon={<Gear size={18} />} text="Account Settings" />
          </div>

          <div className="my-2 h-px bg-slate-300 dark:bg-slate-700" />

          <DropdownItem
            icon={<SignOut size={18} />}
            text="Log out"
            danger
          />
        </div>
      )}
    </div>
  );
}

/* Reusable item */
function DropdownItem({ icon, text, danger }) {
  return (
    <button
      className={`
        flex w-full items-center gap-3
        rounded-lg px-3 py-2 text-sm
        transition-colors
        ${
          danger
            ? "text-red-500 hover:bg-red-500/10"
            : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
        }
      `}
    >
      {icon}
      {text}
    </button>
  );
}
