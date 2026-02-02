"use client";

import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { MagnifyingGlass, X } from "@phosphor-icons/react";

export default function SearchModal({ open, onClose }) {
  const ref = useRef(null);
  const [query, setQuery] = useState("");

  // ✅ CLIENT API CALL IS HERE
  const {
    data: results = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["search", query],
    queryFn: async () => {
      const res = await fetch(
        `/api/search?q=${encodeURIComponent(query)}`
      );

      if (!res.ok) {
        throw new Error("Search failed");
      }

      return res.json();
    },
    enabled: open && query.trim().length > 0, // only search when needed
    staleTime: 60_000,
  });

  // Close on ESC & outside click
  useEffect(() => {
    if (!open) return;

    const handler = (e) => {
      if (e.key === "Escape") onClose();
      if (ref.current && !ref.current.contains(e.target)) {
        onClose();
      }
    };

    document.addEventListener("keydown", handler);
    document.addEventListener("mousedown", handler);
    return () => {
      document.removeEventListener("keydown", handler);
      document.removeEventListener("mousedown", handler);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-center bg-black/40 backdrop-blur-sm px-4">
      <div
        ref={ref}
        className="relative mt-24 w-full max-w-2xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl"
      >
        {/* ❌ Close */}
        <button
          onClick={onClose}
          className="absolute -top-4 -right-4 h-10 w-10 rounded-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 flex items-center justify-center"
        >
          <X size={18} />
        </button>

        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-700 px-5 py-4">
          <MagnifyingGlass size={20} className="text-slate-400" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Site Search…"
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto px-5 py-4 space-y-2 text-sm">
          {isLoading && (
            <p className="text-slate-400">Searching…</p>
          )}

          {isError && (
            <p className="text-red-500">Something went wrong</p>
          )}

          {!isLoading && results.length === 0 && query && (
            <p className="text-slate-400">No results found</p>
          )}

          {results.map((item) => (
            <div
              key={item.id || item}
              className="rounded-lg px-3 py-2 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {item.title || item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
