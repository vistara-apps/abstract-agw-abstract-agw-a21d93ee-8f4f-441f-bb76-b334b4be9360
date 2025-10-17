import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Abstract Contract Compass - Discover & Analyze Smart Contracts",
  description: "Discover, analyze, and monitor smart contracts on Abstract Testnet with real-time feeds, security alerts, and ecosystem insights.",
  keywords: ["Abstract", "Smart Contracts", "Blockchain", "Security", "Analytics"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
