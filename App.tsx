
import React, { useState, useEffect } from 'react';
import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';
import PatientDataPage from './pages/PatientDataPage';
import ReportsPage from './pages/ReportsPage';
import AppBar from './components/AppBar';

export enum NavTab {
  Home = 'home',
  Dashboard = 'dashboard',
  PatientData = 'patient-data',
  Reports = 'reports'
}

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavTab>(NavTab.Home);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  const renderContent = () => {
    switch (activeTab) {
      case NavTab.Home:
        return (
          <LandingPage 
            onGetStarted={() => setActiveTab(NavTab.Dashboard)} 
            isDarkMode={isDarkMode} 
            toggleDarkMode={toggleDarkMode}
            setActiveTab={setActiveTab}
          />
        );
      case NavTab.Dashboard:
        return <DashboardPage />;
      case NavTab.PatientData:
        return <PatientDataPage />;
      case NavTab.Reports:
        return <ReportsPage />;
      default:
        return (
          <LandingPage 
            onGetStarted={() => setActiveTab(NavTab.Dashboard)} 
            isDarkMode={isDarkMode} 
            toggleDarkMode={toggleDarkMode}
            setActiveTab={setActiveTab}
          />
        );
    }
  };

  const isHome = activeTab === NavTab.Home;

  return (
    <div className={`flex flex-col min-h-screen ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'} transition-colors duration-300`}>
      {!isHome && (
        <AppBar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          isDarkMode={isDarkMode} 
          toggleDarkMode={toggleDarkMode} 
        />
      )}
      <main className={`flex-1 transition-all duration-300 ${isHome ? '' : 'pt-24 px-8 pb-12 max-w-7xl mx-auto w-full'}`}>
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
