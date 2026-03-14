import React from "react";

export default function Header() {
  return (
    <header className="bg-[#111520] border-b border-white/8 px-6 flex items-center gap-3 h-[58px] flex-shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-2.5">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="28" height="28" rx="6" fill="#3b82f6" fillOpacity="0.18" />
          <path d="M4 20L8 12L13 17L18 8L24 20H4Z" fill="#3b82f6" stroke="#60a5fa" strokeWidth="1" />
          <rect x="11" y="6" width="6" height="2" rx="1" fill="#60a5fa" />
        </svg>
        <span className="text-white font-head font-bold text-[1.05rem] tracking-tight">
          FuelEU
        </span>
      </div>

      {/* Divider */}
      <div className="w-px h-5 bg-white/10 mx-1" />

      {/* Subtitle */}
      <span className="text-[0.68rem] font-mono text-white/30 tracking-widest hidden sm:block">
        MARITIME COMPLIANCE PLATFORM
      </span>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Regulation badge */}
      <div className="flex items-center gap-2">
        <span className="hidden sm:inline-block text-[0.65rem] font-mono text-white/20 tracking-widest">
          EU 2023/1805
        </span>
        <div className="flex items-center gap-1.5 bg-green-500/10 border border-green-500/20 rounded-full px-2.5 py-1">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          <span className="text-[0.65rem] font-mono text-green-400 tracking-wider">LIVE</span>
        </div>
      </div>
    </header>
  );
}
