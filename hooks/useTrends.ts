'use client';

import { useQuery } from '@tanstack/react-query';
import type { TrendsData } from '@/types';

const mockTrends: TrendsData = {
  totalContracts: 1247,
  deploymentsToday: 23,
  activeDeployers: 156,
  chartData: [
    { date: 'Mon', count: 12 },
    { date: 'Tue', count: 19 },
    { date: 'Wed', count: 15 },
    { date: 'Thu', count: 22 },
    { date: 'Fri', count: 28 },
    { date: 'Sat', count: 18 },
    { date: 'Sun', count: 23 },
  ],
  topTypes: [
    { name: 'ERC-20 Tokens', count: 456, percentage: 36 },
    { name: 'NFT Contracts', count: 342, percentage: 27 },
    { name: 'DeFi Protocols', count: 289, percentage: 23 },
    { name: 'DAOs', count: 160, percentage: 14 },
  ],
};

export function useTrends() {
  const { data: trends = mockTrends, isLoading } = useQuery({
    queryKey: ['trends'],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      return mockTrends;
    },
    refetchInterval: 60000,
  });

  return { trends, isLoading };
}
