import React from "react";

export type TabId = "routes" | "compare" | "banking" | "pooling";

const TABS: { id: TabId; label: string; description: string }[] = [
  { id: "routes",   label: "Routes",   description: "All vessel routes" },
  { id: "compare",  label: "Compare",  description: "Baseline vs alternatives" },
  { id: "banking",  label: "Banking",  description: "Article 20 — CB banking" },
  { id: "pooling",  label: "Pooling",  description: "Article 21 — CB pooling" },
];

interface TabsProps {
  active: TabId;
  onChange: (id: TabId) => void;
}

export default function Tabs({ active, onChange }: TabsProps) {
  return (
    <nav className="bg-[#111520] border-b border-white/8 px-6 flex gap-0 overflow-x-auto">
      {TABS.map((tab) => {
        const isActive = tab.id === active;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`
              relative px-5 py-3.5 text-[0.78rem] font-head font-semibold tracking-widest uppercase
              transition-all duration-150 whitespace-nowrap cursor-pointer border-none bg-transparent
              ${isActive
                ? "text-blue-300"
                : "text-white/30 hover:text-white/60"
              }
            `}
          >
            {tab.label}
            {isActive && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-blue-500 rounded-t-full" />
            )}
          </button>
        );
      })}
    </nav>
  );
}
