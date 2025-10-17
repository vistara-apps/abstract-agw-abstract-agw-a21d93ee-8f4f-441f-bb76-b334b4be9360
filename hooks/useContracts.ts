'use client';

import { useQuery } from '@tanstack/react-query';
import type { Contract } from '@/types';

const mockContracts: Contract[] = [
  {
    address: '0x1234567890123456789012345678901234567890',
    deployer: '0xabcdefabcdefabcdefabcdefabcdefabcdefabcd',
    blockNumber: 1234567,
    timestamp: Date.now() - 3600000,
    transactionHash: '0xhash1234567890',
    isVerified: true,
    name: 'Token Contract',
    transactionCount: 42,
  },
  {
    address: '0x2345678901234567890123456789012345678901',
    deployer: '0xbcdefabcdefabcdefabcdefabcdefabcdefabcde',
    blockNumber: 1234568,
    timestamp: Date.now() - 7200000,
    transactionHash: '0xhash2345678901',
    isVerified: false,
    name: 'NFT Marketplace',
    transactionCount: 128,
  },
  {
    address: '0x3456789012345678901234567890123456789012',
    deployer: '0xcdefabcdefabcdefabcdefabcdefabcdefabcdef',
    blockNumber: 1234569,
    timestamp: Date.now() - 10800000,
    transactionHash: '0xhash3456789012',
    isVerified: true,
    name: 'DeFi Protocol',
    transactionCount: 256,
  },
];

export function useContracts() {
  const { data: contracts = [], isLoading } = useQuery({
    queryKey: ['contracts'],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      return mockContracts;
    },
    refetchInterval: 30000,
  });

  return { contracts, isLoading };
}
