"use client";

import { WagmiProvider, createConfig, http } from "wagmi";
import { baseSepolia } from "wagmi/chains";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ConnectKitProvider, getDefaultConfig } from "connectkit";
import { ReactNode } from "react";

// Create Wagmi config
const config = createConfig(
    getDefaultConfig({
        // Required
        appName: "FairFlip",
        walletConnectProjectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || "",

        // Required
        chains: [baseSepolia],
        transports: {
            [baseSepolia.id]: http(),
        },

        // Optional
        appDescription: "Provably fair on-chain gaming powered by Pyth Network",
        appUrl: "https://fairflip.vercel.app",
        appIcon: "https://fairflip.vercel.app/logo.png",
    })
);

// Create query client
const queryClient = new QueryClient();

export function Web3Provider({ children }: { children: ReactNode }) {
    return (
        <WagmiProvider config={config}>
            <QueryClientProvider client={queryClient}>
                <ConnectKitProvider theme="auto">{children}</ConnectKitProvider>
            </QueryClientProvider>
        </WagmiProvider>
    );
}
