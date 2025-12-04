import { useState } from 'react';
import { RoutesTab } from './adapters/ui/RoutesTab';
import { CompareTab } from './adapters/ui/CompareTab';
import { BankingTab } from './adapters/ui/BankingTab';
import { PoolingTab } from './adapters/ui/PoolingTab';

function App() {
  const [activeTab, setActiveTab] = useState('routes');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-3 tracking-tight">
            ⚓ FuelEU Maritime Compliance
          </h1>
          <p className="text-lg text-blue-100 max-w-3xl mx-auto">
            Comprehensive Platform for Maritime Emissions Tracking & Compliance Management
          </p>
        </div>
      </header>

      {/* Main Content Container - Centered */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Navigation - Centered with proper spacing */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden mb-8">
          <nav className="flex justify-center items-center gap-2 p-4 bg-gradient-to-r from-gray-50 to-gray-100 border-b-2 border-gray-200">
            {[
              { id: 'routes', label: 'Routes', icon: '🗺️', color: 'blue' },
              { id: 'compare', label: 'Compare', icon: '📊', color: 'green' },
              { id: 'banking', label: 'Banking', icon: '🏦', color: 'emerald' },
              { id: 'pooling', label: 'Pooling', icon: '🔗', color: 'purple' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  group relative px-8 py-4 rounded-xl font-semibold text-base
                  transition-all duration-300 ease-out transform
                  ${activeTab === tab.id
                    ? `bg-gradient-to-r from-${tab.color}-500 to-${tab.color}-600 text-white shadow-lg scale-105`
                    : 'bg-white text-gray-600 hover:bg-gray-50 hover:text-gray-900 hover:shadow-md hover:scale-102'
                  }
                `}
              >
                <span className="flex items-center justify-center gap-2">
                  <span className={`text-2xl transition-transform duration-300 ${activeTab === tab.id ? 'scale-110' : 'group-hover:scale-110'}`}>
                    {tab.icon}
                  </span>
                  <span className="hidden sm:inline">{tab.label}</span>
                </span>
                {activeTab === tab.id && (
                  <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-white rounded-full"></div>
                )}
              </button>
            ))}
          </nav>

          {/* Tab Content - Centered and properly spaced */}
          <div className="p-8 md:p-12">
            <div className="max-w-6xl mx-auto">
              {activeTab === 'routes' && <RoutesTab />}
              {activeTab === 'compare' && <CompareTab />}
              {activeTab === 'banking' && <BankingTab />}
              {activeTab === 'pooling' && <PoolingTab />}
            </div>
          </div>
        </div>

        {/* Footer - Centered */}
        <footer className="text-center py-6">
          <p className="text-sm text-gray-600">
            FuelEU Maritime Regulation (EU) 2023/1805 Compliance Platform
          </p>
          <p className="text-xs text-gray-500 mt-2">
            Powered by Hexagonal Architecture | React + TypeScript + TailwindCSS
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;
