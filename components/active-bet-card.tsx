"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, AlertCircle } from "lucide-react";
import { useAccount, useReadContract } from "wagmi";
import { FAIRFLIP_ADDRESS, FAIRFLIP_ABI } from "@/lib/contract";
import { formatEther } from "viem";

export function ActiveBetCard() {
    const { address } = useAccount();

    // Read active bet details
    const { data: betData, refetch } = useReadContract({
        address: FAIRFLIP_ADDRESS,
        abi: FAIRFLIP_ABI,
        functionName: "activeBets",
        args: address ? [address] : undefined,
        query: {
            enabled: !!address,
        },
    });

    const bet = betData as any;

    if (!bet || bet.player === "0x0000000000000000000000000000000000000000") {
        return null;
    }

    const betAmount = bet.amount ? formatEther(bet.amount as bigint) : "0";
    const timestamp = bet.timestamp ? new Date(Number(bet.timestamp) * 1000).toLocaleString() : "";
    const sequenceNumber = bet.entropySequence ? bet.entropySequence.toString() : "0";

    return (
        <Card className="bg-yellow-900/20 backdrop-blur-lg border-yellow-500/50">
            <CardHeader>
                <div className="flex items-center justify-between">
                    <CardTitle className="text-yellow-400 flex items-center gap-2">
                        <Clock className="h-5 w-5 animate-pulse" />
                        Active Bet
                    </CardTitle>
                    <Badge variant="outline" className="text-yellow-400 border-yellow-400">
                        PENDING
                    </Badge>
                </div>
                <CardDescription>Waiting for Pyth Entropy to resolve</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <p className="text-sm text-gray-400">Bet Amount</p>
                        <p className="text-xl font-bold text-white">{betAmount} ETH</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-400">Sequence #</p>
                        <p className="text-xl font-bold text-white">{sequenceNumber}</p>
                    </div>
                </div>

                <div>
                    <p className="text-sm text-gray-400">Requested At</p>
                    <p className="text-sm text-white">{timestamp}</p>
                </div>

                <div className="p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                    <div className="flex items-start gap-2">
                        <AlertCircle className="h-4 w-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                        <div className="text-xs text-yellow-200">
                            <p className="font-semibold mb-1">Waiting for Entropy Provider</p>
                            <p className="text-yellow-300/80">
                                The Pyth Entropy provider needs to reveal the random number. This typically takes 30-60 seconds.
                                Once available, you can resolve your bet to see if you won!
                            </p>
                        </div>
                    </div>
                </div>

                <Button
                    variant="outline"
                    className="w-full border-yellow-500 text-yellow-400 hover:bg-yellow-500/10"
                    disabled
                >
                    Waiting for Entropy Reveal...
                </Button>

                <p className="text-xs text-center text-gray-500">
                    You cannot place another bet until this one is resolved
                </p>
            </CardContent>
        </Card>
    );
}
