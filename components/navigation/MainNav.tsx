"use client";

import { useState } from "react";

type NavItem = "home" | "explore" | "profile";

const navItems: { id: NavItem; label: string; icon: React.ReactNode }[] = [
  {
    id: "home",
    label: "Trang chủ",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-6">
        <path d="M12 3l9 8v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V11l9-8z" />
      </svg>
    ),
  },
  {
    id: "explore",
    label: "Khám phá",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-6">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "profile",
    label: "Hồ sơ",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-6">
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
      </svg>
    ),
  },
];

export default function MainNav() {
  const [active, setActive] = useState<NavItem>("home");

  return (
    <>
      {/* Desktop sidebar */}
      <nav className="hidden md:flex w-20 lg:w-64 shrink-0 flex-col items-center lg:items-start gap-2 border-r border-white/10 bg-black py-6 px-3 lg:px-6">
        <div className="mb-6 hidden lg:block text-xl font-bold text-white tracking-tight">
          VideoFeed
        </div>
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActive(item.id)}
            className={`flex w-full items-center gap-4 rounded-xl px-3 py-3 transition-colors ${
              active === item.id
                ? "bg-white/10 text-white"
                : "text-zinc-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            {item.icon}
            <span className="hidden lg:inline text-sm font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 flex items-center justify-around border-t border-white/10 bg-black/95 backdrop-blur-sm py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActive(item.id)}
            className={`flex flex-col items-center gap-0.5 px-4 py-1 transition-colors ${
              active === item.id ? "text-white" : "text-zinc-500"
            }`}
          >
            <span className={active === item.id ? "scale-110 transition-transform" : ""}>
              {item.icon}
            </span>
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
    </>
  );
}
