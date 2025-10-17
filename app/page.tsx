'use client';

import { useState } from 'react';
import { Header } from '@/components/Header';
import { ContractFeed } from '@/components/ContractFeed';
import { TrendsAnalytics } from '@/components/TrendsAnalytics';
import { SecurityAlerts } from '@/components/SecurityAlerts';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<'feed' | 'trends' | 'alerts'>('feed');

  return (
    <div className="min-h-screen bg-black">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            Abstract Contract Compass
          </h1>
          <p className="text-gray-400 text-lg">
            Discover, analyze, and monitor smart contracts on Abstract Testnet
          </p>
        </div>

        <div className="mb-6 border-b border-gray-800">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab('feed')}
              className={`pb-4 px-2 text-sm font-semibold border-b-2 transition-colors ${
                activeTab === 'feed'
                  ? 'border-green-500 text-green-500'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              Contract Feed
            </button>
            <button
              onClick={() => setActiveTab('trends')}
              className={`pb-4 px-2 text-sm font-semibold border-b-2 transition-colors ${
                activeTab === 'trends'
                  ? 'border-green-500 text-green-500'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              Trends & Analytics
            </button>
            <button
              onClick={() => setActiveTab('alerts')}
              className={`pb-4 px-2 text-sm font-semibold border-b-2 transition-colors ${
                activeTab === 'alerts'
                  ? 'border-green-500 text-green-500'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              Security Alerts
            </button>
          </nav>
        </div>

        {activeTab === 'feed' && <ContractFeed />}
        {activeTab === 'trends' && <TrendsAnalytics />}
        {activeTab === 'alerts' && <SecurityAlerts />}
      </main>
    </div>
  );
}
