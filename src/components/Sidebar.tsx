import React from 'react';
import {
  Layers,
  ShoppingCart,
  Sliders,
  FileDown,
  HelpCircle,
  PhoneCall,
  Flame,
  Bell,
  Shield,
  Cloud,
  Zap,
  Droplets,
  RefreshCw,
  Waves,
  SprayCan,
  CloudRain,
  Radar,
  TriangleAlert,
  Package,
} from 'lucide-react';
import { TechnicalCategory, PageId } from '../types';

interface SidebarProps {
  activeCategory: TechnicalCategory;
  onSelectCategory: (category: TechnicalCategory) => void;
  onNavigatePage: (page: PageId) => void;
  onOpenSpecSheets?: () => void;
  onEmergencyCall?: () => void;
  onSupportClick?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeCategory,
  onSelectCategory,
  onNavigatePage,
  onOpenSpecSheets,
  onEmergencyCall,
  onSupportClick,
}) => {
  const categories: {
    id: TechnicalCategory;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    targetPage?: PageId;
  }[] = [
    {
      id: 'all',
      label: 'Shop All',
      icon: ShoppingCart,
      targetPage: 'shop',
    },
    {
      id: 'fire-extinguishers',
      label: 'Fire Extinguishers',
      icon: Flame,
      targetPage: 'shop',
    },
    {
      id: 'fire-alarm-systems',
      label: 'Fire Alarm Systems',
      icon: Bell,
      targetPage: 'shop',
    },
    {
      id: 'fire-suppression-systems',
      label: 'Fire Suppression Systems',
      icon: Shield,
      targetPage: 'shop',
    },
    {
      id: 'co2-systems',
      label: 'CO₂ Systems',
      icon: Cloud,
      targetPage: 'shop',
    },
    {
      id: 'fm200-systems',
      label: 'FM-200 Systems',
      icon: Zap,
      targetPage: 'shop',
    },
    {
      id: 'fire-hydrant-systems',
      label: 'Fire Hydrant Systems',
      icon: Droplets,
      targetPage: 'shop',
    },
    {
      id: 'fire-hoses',
      label: 'Fire Hoses',
      icon: Waves,
      targetPage: 'shop',
    },
    {
      id: 'hose-reels',
      label: 'Hose Reels',
      icon: RefreshCw,
      targetPage: 'shop',
    },
    {
      id: 'fire-fighting-foam',
      label: 'Fire Fighting Foam',
      icon: SprayCan,
      targetPage: 'shop',
    },
    {
      id: 'sprinklers',
      label: 'Sprinklers',
      icon: CloudRain,
      targetPage: 'shop',
    },
    {
      id: 'smoke-detectors',
      label: 'Smoke Detectors',
      icon: Radar,
      targetPage: 'shop',
    },
    {
      id: 'safety-signs',
      label: 'Safety Signs',
      icon: TriangleAlert,
      targetPage: 'shop',
    },
    {
      id: 'fire-safety-equipment',
      label: 'Fire & Safety Equipment',
      icon: Package,
      targetPage: 'shop',
    },
    {
      id: 'fixed-systems',
      label: 'Fixed Systems',
      icon: Sliders,
      targetPage: 'suppression',
    },
  ];

  return (
    <aside className="w-full lg:w-64 bg-[#000000] lg:border-r border-[#1e293b] p-5 flex flex-col justify-between shrink-0">
      <div>
        {/* Directory Heading */}
        <div className="mb-4 lg:mb-6">
          <h3 className="font-tech text-base font-bold text-white tracking-wider uppercase">
            Industrial Directory
          </h3>
          <p className="text-[11px] text-slate-400 font-mono-code tracking-wide">
            Technical Category Filters
          </p>
        </div>

        {/* Section header */}
        <div className="hidden sm:flex items-center space-x-2 text-slate-400 text-xs font-semibold uppercase tracking-wider mb-3 px-2">
          <Layers className="w-3.5 h-3.5 text-slate-500" />
          <span>Category Filters</span>
        </div>

        {/* Navigation list - horizontal on mobile, vertical on desktop */}
        <div className="flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0 -mx-1 px-1 lg:mx-0 lg:px-0">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                id={`sidebar-category-${cat.id}`}
                onClick={() => {
                  onSelectCategory(cat.id);
                  if (cat.targetPage) {
                    onNavigatePage(cat.targetPage);
                  }
                }}
                className={`flex items-center space-x-2 px-3 py-2.5 lg:py-2.5 rounded-lg text-xs font-tech tracking-wide transition-all whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-gradient-to-r from-red-600 to-rose-700 text-white font-bold shadow-lg shadow-red-950/50'
                    : 'text-slate-300 hover:text-white hover:bg-[#121212]'
                }`}
              >
                <Icon className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-slate-400'}`} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Mobile bottom actions strip */}
        <div className="flex lg:hidden gap-2 mt-3 pt-3 border-t border-slate-800/80">
          <button
            id="btn-download-specs-mobile"
            onClick={onOpenSpecSheets}
            className="flex-1 py-2 px-3 border border-red-800/80 hover:border-red-600 hover:bg-red-950/30 text-red-400 hover:text-red-300 rounded text-xs font-mono-code flex items-center justify-center gap-1.5 transition-colors uppercase tracking-wider font-semibold"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>Spec Sheets</span>
          </button>
          <button
            id="btn-sidebar-emergency-mobile"
            onClick={onEmergencyCall}
            className="flex-1 py-2 px-3 border border-red-900 hover:border-red-600 hover:bg-red-950/30 text-red-400 hover:text-red-300 rounded text-xs font-tech font-bold flex items-center justify-center gap-1.5 transition-colors"
          >
            <PhoneCall className="w-3.5 h-3.5 text-red-500 animate-pulse" />
            <span>Emergency</span>
          </button>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="hidden lg:block mt-10 pt-6 border-t border-slate-800/80 space-y-3">
        {/* Download Spec Sheets */}
        <button
          id="btn-download-specs"
          onClick={onOpenSpecSheets}
          className="w-full py-2 px-3 border border-red-800/80 hover:border-red-600 hover:bg-red-950/30 text-red-400 hover:text-red-300 rounded text-xs font-mono-code flex items-center justify-center space-x-2 transition-colors uppercase tracking-wider font-semibold"
        >
          <FileDown className="w-3.5 h-3.5" />
          <span>Download Spec Sheets</span>
        </button>

        {/* Support Link */}
        <button
          id="btn-sidebar-support"
          onClick={onSupportClick}
          className="w-full flex items-center space-x-2.5 px-2 py-1.5 text-xs text-slate-400 hover:text-slate-200 transition-colors font-tech"
        >
          <HelpCircle className="w-3.5 h-3.5 text-slate-500" />
          <span>Support</span>
        </button>

        {/* Emergency Call */}
        <button
          id="btn-sidebar-emergency"
          onClick={onEmergencyCall}
          className="w-full flex items-center space-x-2.5 px-2 py-1.5 text-xs text-red-400 hover:text-red-300 transition-colors font-tech font-bold"
        >
          <PhoneCall className="w-3.5 h-3.5 text-red-500 animate-pulse" />
          <span>Emergency Call</span>
        </button>
      </div>
    </aside>
  );
};
