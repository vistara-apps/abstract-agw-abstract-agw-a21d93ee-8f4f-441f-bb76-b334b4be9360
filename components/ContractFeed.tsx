'use client';

import { useState } from 'react';
import { MagnifyingGlassIcon, ClockIcon, UserIcon } from '@heroicons/react/24/outline';
import { useContracts } from '@/hooks/useContracts';
import { ContractCard } from './ContractCard';

export function ContractFeed() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'verified' | 'unverified'>('all');
  const { contracts, isLoading } = useContracts();

  const filteredContracts = contracts.filter(contract => {
    const matchesSearch = 
      contract.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contract.deployer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (contract.name && contract.name.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesFilter = 
      filterStatus === 'all' ||
      (filterStatus === 'verified' && contract.isVerified) ||
      (filterStatus === 'unverified' && !contract.isVerified);

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by contract address, deployer, or name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                filterStatus === 'all'
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilterStatus('verified')}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                filterStatus === 'verified'
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              Verified
            </button>
            <button
              onClick={() => setFilterStatus('unverified')}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                filterStatus === 'unverified'
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              Unverified
            </button>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
        </div>
      ) : filteredContracts.length === 0 ? (
        <div className="bg-gray-900 rounded-lg p-12 border border-gray-800 text-center">
          <p className="text-gray-400 text-lg">No contracts found matching your criteria</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {filteredContracts.map((contract) => (
            <ContractCard key={contract.address} contract={contract} />
          ))}
        </div>
      )}
    </div>
  );
}
