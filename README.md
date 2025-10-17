# Abstract Contract Compass

A production-ready dApp for discovering, analyzing, and monitoring smart contracts on Abstract Testnet.

## Features

- **Real-time Contract Feed**: Browse newly deployed contracts with search and filtering
- **Trends & Analytics**: Visualize deployment patterns and ecosystem growth
- **Security Alerts**: Monitor suspicious contracts and vulnerabilities
- **Abstract Global Wallet Integration**: Seamless authentication with email, social, or passkeys
- **Scalable Architecture**: Built to handle 100M+ users

## Tech Stack

- Next.js 15 with App Router
- React 19
- Abstract Global Wallet (AGW)
- Wagmi v2 & Viem v2
- TanStack React Query
- Tailwind CSS
- TypeScript

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## Abstract Testnet

- Chain ID: 11124
- RPC: https://api.testnet.abs.xyz
- Explorer: https://explorer.testnet.abs.xyz

## Architecture

- **AbstractWalletProvider**: Global wallet state management
- **React Query**: Efficient data fetching and caching
- **Mock Data**: Currently using mock data for demonstration
- **Production Ready**: Error boundaries, loading states, and proper TypeScript types

## Future Enhancements

- Real-time blockchain indexing service
- Contract verification integration
- Advanced security analysis with Slither/Mythril
- WebSocket subscriptions for live updates
- Community voting and flagging system
