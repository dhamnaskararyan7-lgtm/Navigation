"use client";

import { useEffect, useRef, useState } from "react";
import { Bell } from "@phosphor-icons/react";
import useNotifications from "@/hooks/useNotifications";

export default function NotificationDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const {
    data: notifications = [],
    isLoading,
    isError,
  } = useNotifications();

  // close on outside click + ESC
  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
      if (e.key === "Escape") {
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
      {/* Bell Trigger */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="
          relative rounded-full p-3 md:p-4
          bg-slate-200 dark:bg-slate-700
          hover:bg-slate-300 dark:hover:bg-slate-600
          transition
        "
      >
        <Bell size={20} />

        {/* Unread badge */}
        {notifications.length > 0 && (
          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
        )}
      </button>

      {/* Dropdown */}
      {open && (
        <div
          className="
            absolute right-0 mt-3 w-[90vw] max-w-sm
            rounded-xl bg-white dark:bg-slate-800
            p-4 shadow-xl
            animate-in fade-in zoom-in-95
          "
        >
          <h3 className="mb-3 text-lg font-semibold">
            Notifications
          </h3>

          {isLoading && (
            <p className="text-sm text-slate-500">Loading...</p>
          )}

          {isError && (
            <p className="text-sm text-red-500">
              Failed to load notifications
            </p>
          )}

          {!isLoading && notifications.length === 0 && (
            <p className="text-sm text-slate-500">
              No notifications
            </p>
          )}

          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
            {notifications.map((n) => (
              <NotificationItem
                key={n.id}
                img={n.avatar}
                title={n.title}
                subtitle={n.subtitle}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function NotificationItem({ img, title, subtitle }) {
  return (
    <div
      className="
        flex items-center gap-3 rounded-lg p-2
        hover:bg-slate-100 dark:hover:bg-slate-700
        transition cursor-pointer
      "
    >
      <img
        src={img}
        alt={title}
        className="h-10 w-10 rounded-full object-cover"
      />
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold">
          {title}
        </p>
        <p className="truncate text-xs text-slate-500">
          {subtitle}
        </p>
      </div>
    </div>
  );
}
