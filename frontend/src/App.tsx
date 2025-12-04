import { useState } from 'react';
import { RoutesTab } from './adapters/ui/RoutesTab';
import { CompareTab } from './adapters/ui/CompareTab';
import { BankingTab } from './adapters/ui/BankingTab';
import { PoolingTab } from './adapters/ui/PoolingTab';

function App() {
  const [activeTab, setActiveTab] = useState('routes');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
      {/* Header */}
      <header className="bg-blue-950 bg-opacity-50 backdrop-blur-sm shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            FuelEU Maritime Compliance
          </h1>
          <p className="text-sm text-blue-200">
            Maritime Emissions Tracking & Compliance Management
          </p>
        </div>
      </header>

      {/* Main Content Container - Centered */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Tab Navigation - Horizontal Bar Style */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-6">
          <nav className="flex border-b border-gray-200">
            {[
              { id: 'routes', label: 'Routes' },
              { id: 'compare', label: 'Compare' },
              { id: 'banking', label: 'Banking' },
              { id: 'pooling', label: 'Pooling' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  flex-1 px-6 py-4 text-sm font-medium transition-all
                  ${activeTab === tab.id
                    ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }
                `}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Tab Content - Centered and properly spaced */}
          <div className="p-6 bg-gray-50">
            <div className="max-w-6xl mx-auto">
              {activeTab === 'routes' && <RoutesTab />}
              {activeTab === 'compare' && <CompareTab />}
              {activeTab === 'banking' && <BankingTab />}
              {activeTab === 'pooling' && <PoolingTab />}
            </div>
          </div>
        </div>

        {/* Footer - Centered */}
        <footer className="text-center py-4">
          <p className="text-sm text-blue-200">
            FuelEU Maritime Regulation (EU) 2023/1805 Compliance Platform
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;
