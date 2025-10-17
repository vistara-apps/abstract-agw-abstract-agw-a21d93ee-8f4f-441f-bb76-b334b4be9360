'use client';

import { ChartBarIcon, TrendingUpIcon, UserGroupIcon } from '@heroicons/react/24/outline';
import { useTrends } from '@/hooks/useTrends';
import { DeploymentChart } from './DeploymentChart';

export function TrendsAnalytics() {
  const { trends, isLoading } = useTrends();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
          <div className="flex items-center justify-between mb-4">
            <ChartBarIcon className="h-8 w-8 text-blue-500" />
            <span className="text-green-500 text-sm font-semibold">+12%</span>
          </div>
          <div className="text-3xl font-bold text-white mb-1">
            {trends.totalContracts}
          </div>
          <div className="text-gray-400 text-sm">Total Contracts</div>
        </div>

        <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
          <div className="flex items-center justify-between mb-4">
            <TrendingUpIcon className="h-8 w-8 text-green-500" />
            <span className="text-green-500 text-sm font-semibold">+8%</span>
          </div>
          <div className="text-3xl font-bold text-white mb-1">
            {trends.deploymentsToday}
          </div>
          <div className="text-gray-400 text-sm">Deployments Today</div>
        </div>

        <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
          <div className="flex items-center justify-between mb-4">
            <UserGroupIcon className="h-8 w-8 text-green-500" />
            <span className="text-green-500 text-sm font-semibold">+15%</span>
          </div>
          <div className="text-3xl font-bold text-white mb-1">
            {trends.activeDeployers}
          </div>
          <div className="text-gray-400 text-sm">Active Deployers</div>
        </div>
      </div>

      <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
        <h3 className="text-xl font-bold text-white mb-6">Deployment Trends (Last 7 Days)</h3>
        <DeploymentChart data={trends.chartData} />
      </div>

      <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
        <h3 className="text-xl font-bold text-white mb-6">Top Contract Types</h3>
        <div className="space-y-4">
          {trends.topTypes.map((type, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="text-white font-semibold">{type.name}</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-48 bg-gray-800 rounded-full h-2">
                  <div
                    className="bg-green-500 h-2 rounded-full"
                    style={{ width: `${type.percentage}%` }}
                  ></div>
                </div>
                <span className="text-gray-400 text-sm w-16 text-right">
                  {type.count} ({type.percentage}%)
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
