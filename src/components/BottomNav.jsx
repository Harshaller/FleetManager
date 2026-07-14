import React from 'react';
import { LayoutDashboard, Package, Truck } from 'lucide-react';

export default function BottomNav({ currentScreen, navigateTo }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'logisticflow', label: 'Inventory', icon: Package },
    { id: 'skus', label: 'SKUs', icon: Package },
    { id: 'tracking', label: 'Tracking', icon: Truck },
  ];

  return (
    <nav class="absolute bottom-0 w-full bg-white border-t border-gray-100 px-6 py-3 flex justify-between items-center pb-safe z-20 shadow-[0_-4px_20px_rgba(0,0,0,0.02)]">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = currentScreen === item.id;
        return (
          <button
            key={item.id}
            onClick={() => navigateTo(item.id)}
            class={`flex flex-col items-center gap-1 px-4 py-1.5 rounded-xl transition-all ${
              isActive ? 'text-[#3525C6] bg-[#3525C6]/10 font-bold' : 'text-gray-400 hover:text-[#3525C6]'
            }`}
          >
            <Icon size={24} fill={isActive ? "currentColor" : "none"} />
            <span class="text-[10px]">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}