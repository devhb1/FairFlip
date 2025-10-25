"use client";

import { useReadContract, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { FAIRFLIP_ADDRESS, FAIRFLIP_ABI } from "@/lib/contract";
import { parseEther, formatEther } from "viem";

/**
 * Hook to read contract data
 */
export function useFairFlipRead() {
    // Read MIN_BET
    const { data: minBet } = useReadContract({
        address: FAIRFLIP_ADDRESS,
        abi: FAIRFLIP_ABI,
        functionName: "MIN_BET",
    });

    // Read MAX_BET
    const { data: maxBet } = useReadContract({
        address: FAIRFLIP_ADDRESS,
        abi: FAIRFLIP_ABI,
        functionName: "MAX_BET",
    });

    // Read contract balance
    const { data: contractBalance } = useReadContract({
        address: FAIRFLIP_ADDRESS,
        abi: FAIRFLIP_ABI,
        functionName: "getContractBalance",
    });

    return {
        minBet: minBet ? formatEther(minBet as bigint) : "0.001",
        maxBet: maxBet ? formatEther(maxBet as bigint) : "1",
        contractBalance: contractBalance ? formatEther(contractBalance as bigint) : "0",
    };
}

/**
 * Hook to check if player has active bet
 */
export function useHasActiveBet(address?: `0x${string}`) {
    const { data: hasActiveBet, refetch } = useReadContract({
        address: FAIRFLIP_ADDRESS,
        abi: FAIRFLIP_ABI,
        functionName: "hasActiveBet",
        args: address ? [address] : undefined,
        query: {
            enabled: !!address,
        },
    });

    return {
        hasActiveBet: hasActiveBet as boolean | undefined,
        refetch,
    };
}

/**
 * Hook to read ETH/USD price from Pyth
 */
export function useEthPrice() {
    const { data, refetch } = useReadContract({
        address: FAIRFLIP_ADDRESS,
        abi: FAIRFLIP_ABI,
        functionName: "getEthPrice",
    });

    const result = data as [bigint, bigint] | undefined;

    return {
        price: result ? Number(result[0]) / 1e8 : null, // Pyth prices have 8 decimals
        timestamp: result ? Number(result[1]) : null,
        refetch,
    };
}

/**
 * Hook to read BTC/USD price from Pyth
 */
export function useBtcPrice() {
    const { data, refetch } = useReadContract({
        address: FAIRFLIP_ADDRESS,
        abi: FAIRFLIP_ABI,
        functionName: "getBtcPrice",
    });

    const result = data as [bigint, bigint] | undefined;

    return {
        price: result ? Number(result[0]) / 1e8 : null,
        timestamp: result ? Number(result[1]) : null,
        refetch,
    };
}

/**
 * Hook to get dynamic multiplier
 */
export function useDynamicMultiplier() {
    const { data: multiplier, refetch } = useReadContract({
        address: FAIRFLIP_ADDRESS,
        abi: FAIRFLIP_ABI,
        functionName: "getDynamicMultiplier",
    });

    return {
        multiplier: multiplier ? Number(multiplier) : 2,
        refetch,
    };
}

/**
 * Hook to request a coin flip
 */
export function useRequestFlip() {
    const { writeContract, data: hash, isPending, error } = useWriteContract();

    const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
        hash,
    });

    const requestFlip = async (betAmount: string, userCommitment: `0x${string}`) => {
        writeContract({
            address: FAIRFLIP_ADDRESS,
            abi: FAIRFLIP_ABI,
            functionName: "requestFlip",
            args: [userCommitment],
            value: parseEther(betAmount),
        });
    };

    return {
        requestFlip,
        hash,
        isPending,
        isConfirming,
        isSuccess,
        error,
    };
}

/**
 * Hook to resolve a coin flip
 */
export function useResolveFlip() {
    const { writeContract, data: hash, isPending, error } = useWriteContract();

    const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
        hash,
    });

    const resolveFlip = async (
        sequenceNumber: bigint,
        userRandomness: `0x${string}`,
        providerRevelation: `0x${string}`
    ) => {
        writeContract({
            address: FAIRFLIP_ADDRESS,
            abi: FAIRFLIP_ABI,
            functionName: "resolveFlip",
            args: [sequenceNumber, userRandomness, providerRevelation],
        });
    };

    return {
        resolveFlip,
        hash,
        isPending,
        isConfirming,
        isSuccess,
        error,
    };
}
