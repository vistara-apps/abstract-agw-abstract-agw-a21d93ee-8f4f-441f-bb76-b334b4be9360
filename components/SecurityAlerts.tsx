'use client';

import { ShieldExclamationIcon, ExclamationTriangleIcon, InformationCircleIcon } from '@heroicons/react/24/outline';
import { useSecurityAlerts } from '@/hooks/useSecurityAlerts';

export function SecurityAlerts() {
  const { alerts, isLoading } = useSecurityAlerts();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
      </div>
    );
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-500 bg-opacity-20 text-red-500 border-red-500';
      case 'high':
        return 'bg-red-500 bg-opacity-10 text-red-500 border-red-500';
      case 'medium':
        return 'bg-yellow-500 bg-opacity-20 text-yellow-500 border-yellow-500';
      case 'low':
        return 'bg-blue-500 bg-opacity-20 text-blue-500 border-blue-500';
      default:
        return 'bg-gray-700 text-gray-400 border-gray-700';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
      case 'high':
        return <ShieldExclamationIcon className="h-6 w-6" />;
      case 'medium':
        return <ExclamationTriangleIcon className="h-6 w-6" />;
      default:
        return <InformationCircleIcon className="h-6 w-6" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-white">Active Security Alerts</h3>
          <span className="bg-red-500 bg-opacity-20 text-red-500 px-3 py-1 rounded-full text-sm font-semibold">
            {alerts.filter(a => !a.isResolved).length} Active
          </span>
        </div>
        <p className="text-gray-400 text-sm">
          Real-time monitoring of suspicious contract patterns and vulnerabilities
        </p>
      </div>

      {alerts.length === 0 ? (
        <div className="bg-gray-900 rounded-lg p-12 border border-gray-800 text-center">
          <ShieldExclamationIcon className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <p className="text-gray-400 text-lg">No security alerts at this time</p>
          <p className="text-gray-500 text-sm mt-2">All monitored contracts appear safe</p>
        </div>
      ) : (
        <div className="space-y-4">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className={`bg-gray-900 rounded-lg p-6 border-2 ${getSeverityColor(alert.severity)}`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-4">
                  <div className={getSeverityColor(alert.severity)}>
                    {getSeverityIcon(alert.severity)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h4 className="text-lg font-bold text-white">{alert.type}</h4>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${getSeverityColor(alert.severity)}`}>
                        {alert.severity}
                      </span>
                    </div>
                    <p className="text-gray-300 mb-3">{alert.description}</p>
                    <a
                      href={`https://explorer.testnet.abs.xyz/address/${alert.contractAddress}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 hover:text-blue-400 font-mono text-sm"
                    >
                      {alert.contractAddress}
                    </a>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-gray-400 text-sm">
                    {new Date(alert.timestamp).toLocaleString()}
                  </div>
                </div>
              </div>
              
              {!alert.isResolved && (
                <div className="pt-4 border-t border-gray-800">
                  <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors text-sm font-semibold">
                    View Details
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
