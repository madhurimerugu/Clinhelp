
import React from 'react';
import { NavTab } from '../App';

interface LandingPageProps {
  onGetStarted: () => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  setActiveTab: (tab: NavTab) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted, isDarkMode, toggleDarkMode, setActiveTab }) => {
  return (
    <div className="w-full min-h-screen bg-[#020617] text-white selection:bg-indigo-500/30">
      {/* Abstract Background Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-900/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[10%] right-[-5%] w-[40%] h-[40%] bg-purple-900/20 rounded-full blur-[120px]"></div>
      </div>

      {/* Primary Top Nav for Home Page */}
      <nav className="fixed top-0 w-full flex justify-between items-center px-12 py-6 z-50 bg-[#020617]/50 backdrop-blur-md border-b border-white/5">
        {/* Left Side: Logo and Name */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab(NavTab.Home)}>
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(79,70,229,0.5)]">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <span className="text-2xl font-extrabold tracking-tight">Clinhelp</span>
        </div>
        
        {/* Right Side: Navigation and User Actions */}
        <div className="flex items-center gap-6">
          <div className="hidden lg:flex items-center gap-2 bg-white/5 p-1 rounded-full border border-white/10">
            <button 
              onClick={() => setActiveTab(NavTab.Dashboard)}
              className="px-5 py-2 rounded-full text-xs font-bold text-slate-400 hover:text-white transition-all"
            >
              Dashboard
            </button>
            <button 
              onClick={() => setActiveTab(NavTab.PatientData)}
              className="px-5 py-2 rounded-full text-xs font-bold text-slate-400 hover:text-white transition-all"
            >
              Patient Detail
            </button>
            <button 
              onClick={() => setActiveTab(NavTab.Reports)}
              className="px-5 py-2 rounded-full text-xs font-bold text-slate-400 hover:text-white transition-all"
            >
              Analytics
            </button>
          </div>

          <div className="h-6 w-[1px] bg-white/10 hidden sm:block"></div>

          <div className="flex items-center gap-4">
            <button 
              onClick={toggleDarkMode} 
              className="text-slate-400 hover:text-white transition-colors text-xl"
              title="Toggle Theme"
            >
              {isDarkMode ? '☀️' : '🌙'}
            </button>
            
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 border border-white/20 p-0.5 cursor-pointer hover:scale-105 transition-transform">
              <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-[10px] font-bold">
                JS
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-64 pb-32 px-8 flex flex-col items-center text-center z-10">
        <h1 className="text-6xl md:text-8xl font-extrabold mb-8 tracking-tighter leading-none">
          Analyze the <span className="text-gradient">Clinical</span>
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl mb-12 leading-relaxed">
          Clinhelp uses advanced AI to monitor patients, identify risks, and <br className="hidden md:block"/> provide evidence-based decisions instantly.
        </p>

        <div className="flex gap-4">
          <button 
            onClick={onGetStarted}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-10 py-4 rounded-full font-bold transition-all shadow-2xl glow-shadow flex items-center gap-3 active:scale-95"
          >
            Launch Intelligence <span className="text-xl">→</span>
          </button>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="py-24 px-8 relative z-10 overflow-hidden">
        <div className="max-w-5xl mx-auto glass-card rounded-[3rem] p-12 md:p-20 border-indigo-500/20 relative">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl"></div>
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1">
              <span className="text-indigo-400 font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Core Purpose</span>
              <h2 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">Our Mission</h2>
              <p className="text-lg text-slate-300 leading-relaxed mb-6">
                At Clinhelp, we aim to bridge the gap between complex medical data and life-saving actions. Our goal is to empower healthcare professionals with real-time, AI-driven insights that reduce diagnostic errors and improve patient outcomes.
              </p>
              <p className="text-slate-400 leading-relaxed">
                We believe that every second counts in a clinical setting. By centralizing vital information and providing predictive intelligence, we strive to create a world where preventable medical complications are a thing of the past.
              </p>
            </div>
            <div className="w-full md:w-1/3 grid grid-cols-2 gap-4">
              <div className="aspect-square glass-card rounded-2xl flex flex-col items-center justify-center p-4 text-center">
                <span className="text-3xl mb-2">🎯</span>
                <span className="text-[10px] font-bold uppercase text-slate-500">Precision</span>
              </div>
              <div className="aspect-square glass-card rounded-2xl flex flex-col items-center justify-center p-4 text-center mt-4">
                <span className="text-3xl mb-2">⚡</span>
                <span className="text-[10px] font-bold uppercase text-slate-500">Speed</span>
              </div>
              <div className="aspect-square glass-card rounded-2xl flex flex-col items-center justify-center p-4 text-center -mt-4">
                <span className="text-3xl mb-2">🤝</span>
                <span className="text-[10px] font-bold uppercase text-slate-500">Trust</span>
              </div>
              <div className="aspect-square glass-card rounded-2xl flex flex-col items-center justify-center p-4 text-center">
                <span className="text-3xl mb-2">📈</span>
                <span className="text-[10px] font-bold uppercase text-slate-500">Growth</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Section */}
      <section className="py-32 px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-extrabold text-center mb-4 tracking-tight">Why Choose Clinhelp?</h2>
          <p className="text-slate-500 text-center mb-20 max-w-2xl mx-auto">In a critical medical environment, we provide the tools you need to distinguish data from noise instantly.</p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Decision Integrity', desc: 'Validated protocols ensuring every recommendation is backed by peer-reviewed clinical data.', icon: '🛡️' },
              { title: 'AI Diagnostics', desc: 'Real-time analysis of vital patterns to detect early signs of sepsis and cardiac events.', icon: '🧠' },
              { title: 'Universal Access', desc: 'Connect with any EMR/EHR system using our secure, low-latency FHIR-ready bridge.', icon: '🌐' },
            ].map((item, idx) => (
              <div key={idx} className="glass-card p-10 rounded-[2.5rem] hover:border-indigo-500/50 transition-all group">
                <div className="w-14 h-14 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-3xl mb-8 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 text-center text-slate-500">
        <div className="flex justify-center gap-8 mb-8">
          <a href="#" className="hover:text-indigo-400 transition-colors">Privacy</a>
          <a href="#" className="hover:text-indigo-400 transition-colors">Security</a>
          <a href="#" className="hover:text-indigo-400 transition-colors">API Docs</a>
        </div>
        <p className="text-sm font-medium">© 2024 Clinhelp. Built for the future of Medicine.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
