'use client';

import { useQuery } from '@tanstack/react-query';
import type { SecurityAlert } from '@/types';

const mockAlerts: SecurityAlert[] = [
  {
    id: '1',
    contractAddress: '0x4567890123456789012345678901234567890123',
    type: 'High Risk Function Detected',
    severity: 'critical',
    timestamp: Date.now() - 1800000,
    description: 'Contract contains selfdestruct function with insufficient access controls. This could allow unauthorized destruction of the contract.',
    isResolved: false,
  },
  {
    id: '2',
    contractAddress: '0x5678901234567890123456789012345678901234',
    type: 'Unusual Transaction Pattern',
    severity: 'high',
    timestamp: Date.now() - 3600000,
    description: 'Detected rapid succession of high-value transactions immediately after deployment. Pattern matches known rug pull signatures.',
    isResolved: false,
  },
  {
    id: '3',
    contractAddress: '0x6789012345678901234567890123456789012345',
    type: 'Unverified Source Code',
    severity: 'medium',
    timestamp: Date.now() - 7200000,
    description: 'Contract has received significant transaction volume but source code remains unverified. Exercise caution when interacting.',
    isResolved: false,
  },
];

export function useSecurityAlerts() {
  const { data: alerts = [], isLoading } = useQuery({
    queryKey: ['security-alerts'],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      return mockAlerts;
    },
    refetchInterval: 15000,
  });

  return { alerts, isLoading };
}
