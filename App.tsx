
import React, { useState, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { WellnessChat } from './components/WellnessChat';
import { LiveAssistant } from './components/LiveAssistant';
import { HealthSearch } from './components/HealthSearch';
import { AppView } from './types';
import { Heart, Activity, MessageCircle, Mic, Search, AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [showDisclaimer, setShowDisclaimer] = useState(true);

  const renderView = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return <Dashboard />;
      case AppView.WELLNESS_CHAT:
        return <WellnessChat />;
      case AppView.LIVE_ASSISTANT:
        return <LiveAssistant />;
      case AppView.HEALTH_SEARCH:
        return <HealthSearch />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar Navigation */}
      <Sidebar 
        currentView={currentView} 
        onViewChange={setCurrentView} 
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Header */}
        <header className="h-16 flex items-center justify-between px-8 bg-white border-b border-slate-200 shrink-0">
          <div className="flex items-center gap-2">
            <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
            <h1 className="text-xl font-bold text-slate-800">VitalPulse AI</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-sm font-medium border border-emerald-100">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              AI Core Online
            </div>
            <img 
              src="https://picsum.photos/seed/health-user/32/32" 
              alt="Profile" 
              className="w-8 h-8 rounded-full border-2 border-slate-200"
            />
          </div>
        </header>

        {/* View Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          {showDisclaimer && (
            <div className="mb-6 bg-amber-50 border border-amber-200 p-4 rounded-xl flex gap-3 items-start animate-in fade-in slide-in-from-top-4 duration-500">
              <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-amber-800 font-medium">Medical Disclaimer</p>
                <p className="text-xs text-amber-700 mt-1">
                  VitalPulse AI provides general health information and is not a substitute for professional medical advice, diagnosis, or treatment. 
                  Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
                </p>
              </div>
              <button 
                onClick={() => setShowDisclaimer(false)}
                className="text-amber-800 hover:bg-amber-100 p-1 rounded transition-colors"
              >
                &times;
              </button>
            </div>
          )}
          
          {renderView()}
        </div>

        {/* Global Action Button (Quick Voice Access) */}
        {currentView !== AppView.LIVE_ASSISTANT && (
          <button 
            onClick={() => setCurrentView(AppView.LIVE_ASSISTANT)}
            className="fixed bottom-8 right-8 w-16 h-16 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg shadow-blue-200 flex items-center justify-center transition-all hover:scale-105 active:scale-95 group z-50"
          >
            <Mic className="w-7 h-7 group-hover:animate-bounce" />
          </button>
        )}
      </main>
    </div>
  );
};

export default App;
