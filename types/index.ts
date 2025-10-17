export interface Contract {
  address: string;
  deployer: string;
  blockNumber: number;
  timestamp: number;
  transactionHash: string;
  isVerified: boolean;
  name?: string;
  transactionCount: number;
}

export interface SecurityAlert {
  id: string;
  contractAddress: string;
  type: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  timestamp: number;
  description: string;
  isResolved: boolean;
}

export interface TrendsData {
  totalContracts: number;
  deploymentsToday: number;
  activeDeployers: number;
  chartData: Array<{ date: string; count: number }>;
  topTypes: Array<{ name: string; count: number; percentage: number }>;
}
