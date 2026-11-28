import React from 'react';
import { Eye } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab }) {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'scan', label: 'Scan Retina' },
    { id: 'about', label: 'About Us' },
  ];

  return (
    <header className="sticky top-5 z-40 flex justify-center px-4">
      <nav className="flex items-center gap-2 sm:gap-6 rounded-full bg-white/75 backdrop-blur-md px-4 sm:px-6 py-2.5 shadow-[0_8px_30px_rgba(15,41,36,0.06)] border border-white/80">
        {/* Brand Logo */}
        <button
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-2 pr-2 sm:pr-4 border-r border-teal-900/10 cursor-pointer"
        >
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-teal-700 text-white">
            <Eye className="h-4 w-4" />
          </div>
          <span className="font-serif-editorial text-xl tracking-tight text-[#0f2924]">
            RoboFlow
          </span>
        </button>

        {/* Navigation Links */}
        <div className="flex items-center gap-1 sm:gap-2">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#0f2924] text-white shadow-sm'
                    : 'text-teal-950/70 hover:text-teal-950 hover:bg-teal-900/5'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </nav>
    </header>
  );
}