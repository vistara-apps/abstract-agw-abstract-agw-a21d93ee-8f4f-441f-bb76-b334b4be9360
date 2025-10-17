'use client';

import { CheckBadgeIcon, ExclamationTriangleIcon, ClockIcon, UserIcon } from '@heroicons/react/24/outline';
import type { Contract } from '@/types';

interface ContractCardProps {
  contract: Contract;
}

export function ContractCard({ contract }: ContractCardProps) {
  const explorerUrl = `https://explorer.testnet.abs.xyz/address/${contract.address}`;
  
  return (
    <div className="bg-gray-900 rounded-lg p-6 border border-gray-800 hover:border-gray-700 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <h3 className="text-lg font-bold text-white">
              {contract.name || 'Unnamed Contract'}
            </h3>
            {contract.isVerified ? (
              <span className="flex items-center space-x-1 bg-green-500 bg-opacity-20 text-green-500 px-3 py-1 rounded-full text-xs font-semibold">
                <CheckBadgeIcon className="h-4 w-4" />
                <span>Verified</span>
              </span>
            ) : (
              <span className="flex items-center space-x-1 bg-gray-700 text-gray-400 px-3 py-1 rounded-full text-xs font-semibold">
                <ExclamationTriangleIcon className="h-4 w-4" />
                <span>Unverified</span>
              </span>
            )}
          </div>
          
          <a
            href={explorerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 hover:text-blue-400 font-mono text-sm"
          >
            {contract.address}
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div className="flex items-center space-x-2 text-sm">
          <UserIcon className="h-5 w-5 text-gray-400" />
          <div>
            <div className="text-gray-400">Deployer</div>
            <div className="text-white font-mono text-xs">
              {contract.deployer.slice(0, 6)}...{contract.deployer.slice(-4)}
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2 text-sm">
          <ClockIcon className="h-5 w-5 text-gray-400" />
          <div>
            <div className="text-gray-400">Deployed</div>
            <div className="text-white">
              {new Date(contract.timestamp).toLocaleDateString()}
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2 text-sm">
          <div className="text-gray-400">Block</div>
          <div className="text-white font-mono">
            #{contract.blockNumber}
          </div>
        </div>
      </div>

      {contract.transactionCount > 0 && (
        <div className="pt-4 border-t border-gray-800">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-400">Transaction Count</span>
            <span className="text-white font-semibold">{contract.transactionCount}</span>
          </div>
        </div>
      )}
    </div>
  );
}
