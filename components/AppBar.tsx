
import React from 'react';
import { NavTab } from '../App';

interface AppBarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const AppBar: React.FC<AppBarProps> = ({ activeTab, setActiveTab, isDarkMode, toggleDarkMode }) => {
  const navLinks = [
    { id: NavTab.Dashboard, label: 'Overview', icon: '📊' },
    { id: NavTab.PatientData, label: 'Registry', icon: '📁' },
    { id: NavTab.Reports, label: 'Intelligence', icon: '🧠' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 h-20 bg-[#020617]/80 backdrop-blur-xl border-b border-white/5 flex items-center justify-between px-12 z-50 transition-all duration-300">
      <div className="flex items-center gap-10">
        <div 
          className="flex items-center gap-3 cursor-pointer" 
          onClick={() => setActiveTab(NavTab.Home)}
        >
          <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/20">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight text-white hidden sm:block">Clinhelp</span>
        </div>

        <div className="flex items-center gap-1 bg-white/5 p-1 rounded-full border border-white/10">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => setActiveTab(link.id)}
              className={`px-6 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === link.id 
                ? 'bg-white text-slate-900 shadow-xl' 
                : 'text-slate-400 hover:text-white'
              }`}
            >
              <span className="text-sm">{link.icon}</span>
              <span className="hidden md:inline">{link.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button 
          className="hidden sm:block bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 px-5 py-2 rounded-full text-xs font-bold hover:bg-indigo-600/20 transition-all"
        >
          + Add Entry
        </button>
        
        <div className="h-6 w-[1px] bg-white/10"></div>

        <button
          onClick={toggleDarkMode}
          className="text-slate-400 hover:text-white transition-colors text-xl"
        >
          {isDarkMode ? '☀️' : '🌙'}
        </button>

        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 border border-white/20 group-hover:scale-110 transition-transform"></div>
        </div>
      </div>
    </header>
  );
};

export default AppBar;
