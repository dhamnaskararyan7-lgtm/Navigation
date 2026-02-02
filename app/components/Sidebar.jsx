"use client";

import { useState } from "react";
import {
  House,
  CalendarBlank,
  User,
  CheckSquare,
  FileText,
  CaretDown,
  List,
  X,
} from "@phosphor-icons/react";

const dashboardItems = [
  { label: "eCommerce" },
  { label: "Analytics", pro: true },
  { label: "Marketing", pro: true },
  { label: "CRM", pro: true },
  { label: "Stocks", pro: true },
];

function Sidebar() {
  const [open, setOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile Hamburger */}
      <button
        onClick={() => setMobileOpen(true)}
        className="
          fixed left-4 top-4 z-50
          rounded-lg bg-white p-2 shadow
          dark:bg-slate-800
          md:hidden
        "
      >
        <List size={22} />
      </button>

      {/* Overlay */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed md:static z-50
          h-screen w-64
          overflow-y-auto
          border-r border-slate-800
          bg-gradient-to-b from-slate-900 to-slate-950
          px-4 py-6
          text-white
          transition-transform duration-300

          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        {/* Header */}
     <div className="mb-8 flex items-center justify-between text-xl font-semibold">
     <div className="flex items-center gap-2">
      <img
        src="/dark.eff143b8.png"
        alt="Logo"
        className="h-8"
      />
       
     </div>

  <button onClick={() => setMobileOpen(false)} className="md:hidden">
    <X size={22} />
  </button>
</div>


        {/* Dashboard Dropdown */}
        <nav className="space-y-1">

           <h1 className="flex item-left text-slate-300">Main Menu</h1>

          <button
            onClick={() => setOpen(!open)}
            className="
              flex w-full items-center justify-between
              rounded-xl bg-slate-800/70
              px-4 py-3 text-sm
              hover:bg-slate-800
              transition
            "
          >
           
            <div className="flex items-center gap-3">
              <House size={18} />
              Dashboard
            </div>
            <CaretDown
              size={16}
              className={`transition-transform ${open ? "rotate-180" : ""}`}
            />
          </button>

          {open && (
            <div className="mt-2 space-y-1 pl-6">
              {dashboardItems.map((item) => (
                <div
                  key={item.label}
                  className="
                    flex items-center justify-between
                    rounded-lg px-3 py-2 text-sm
                    text-slate-300
                    hover:bg-slate-800 hover:text-white
                    transition cursor-pointer
                  "
                >
                  <span>{item.label}</span>

                  {item.pro && (
                    <span className="rounded-full bg-indigo-600 px-2 py-0.5 text-xs">
                      Pro
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </nav>

        {/* Other menu */}
        <div className="mt-8 space-y-1 text-sm text-slate-300">
          <SidebarItem icon={CalendarBlank} label="Calendar" />
          <SidebarItem icon={User} label="Profile" />
          <SidebarItem icon={CheckSquare} label="Tasks" />
          <SidebarItem icon={FileText} label="Forms" />
        </div>
      </aside>
    </>
  );
}

function SidebarItem({ icon: Icon, label }) {
  return (
    <div
      className="
        flex items-center gap-3
        rounded-lg px-4 py-3
        hover:bg-slate-800 hover:text-white
        transition cursor-pointer
      "
    >
      <Icon size={18} />
      {label}
    </div>
  );
}

export default Sidebar;
