import { useState } from 'react';
import { useAccount } from 'wagmi';
import Header from './components/Header';
import Hero from './components/Hero';
import Dashboard from './components/Dashboard';
import TradingBots from './components/TradingBots';
import DeSciProjects from './components/DeSciProjects';
import Portfolio from './components/Portfolio';
import ParticleBackground from './components/ParticleBackground';

function App() {
  const { isConnected } = useAccount();
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen bg-bg relative overflow-hidden">
      <ParticleBackground />
      
      <div className="relative z-10">
        <Header />
        
        {!isConnected ? (
          <Hero />
        ) : (
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Navigation Tabs */}
            <div className="flex flex-wrap gap-2 sm:gap-4 mb-8 border-b border-white/10 pb-4">
              {['dashboard', 'trading', 'desci', 'portfolio'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold transition-all duration-250 text-sm sm:text-base ${
                    activeTab === tab
                      ? 'bg-primary text-white shadow-button'
                      : 'text-text-secondary hover:text-text hover:bg-surface'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            {/* Content */}
            {activeTab === 'dashboard' && <Dashboard />}
            {activeTab === 'trading' && <TradingBots />}
            {activeTab === 'desci' && <DeSciProjects />}
            {activeTab === 'portfolio' && <Portfolio />}
          </main>
        )}
      </div>
    </div>
  );
}

export default App;