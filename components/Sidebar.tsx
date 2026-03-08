
import React from 'react';
import { AppView } from '../types';
import { LayoutDashboard, MessageSquare, Mic2, Globe, Settings, LogOut, HeartPulse } from 'lucide-react';

interface SidebarProps {
  currentView: AppView;
  onViewChange: (view: AppView) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange }) => {
  const navItems = [
    { id: AppView.DASHBOARD, label: 'Overview', icon: LayoutDashboard },
    { id: AppView.WELLNESS_CHAT, label: 'Vital Chat', icon: MessageSquare },
    { id: AppView.LIVE_ASSISTANT, label: 'Spirit Voice', icon: Mic2 },
    { id: AppView.HEALTH_SEARCH, label: 'Verified Intel', icon: Globe },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-slate-200 shrink-0 h-full">
      <div className="p-6">
        <div className="flex items-center gap-3 text-blue-600">
          <HeartPulse className="w-8 h-8" />
          <span className="text-xl font-bold tracking-tight">VITAL</span>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1 mt-4">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-medium ${
              currentView === item.id 
              ? 'bg-blue-50 text-blue-700' 
              : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <item.icon className={`w-5 h-5 ${currentView === item.id ? 'text-blue-600' : ''}`} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-50 rounded-xl transition-colors text-sm font-medium">
          <Settings className="w-5 h-5" />
          Settings
        </button>
        <button className="w-full flex items-center gap-3 px-4 py-3 text-rose-500 hover:bg-rose-50 rounded-xl transition-colors text-sm font-medium mt-1">
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>
      </div>
    </aside>
  );
};
