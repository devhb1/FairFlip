"use client";

import { useState } from "react";
import { ConnectKitButton } from "connectkit";
import { useAccount } from "wagmi";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Coins, TrendingUp, Zap } from "lucide-react";
import { useFairFlipRead, useRequestFlip, useHasActiveBet } from "@/hooks/use-fairflip";
import { LivePriceFeed } from "@/components/live-price-feed";
import { ActiveBetCard } from "@/components/active-bet-card";
import { randomBytes } from "crypto";

export function CoinFlipGame() {
    const { address, isConnected } = useAccount();
    const { minBet, maxBet, contractBalance } = useFairFlipRead();
    const { hasActiveBet } = useHasActiveBet(address);
    const { requestFlip, isPending, isConfirming, isSuccess } = useRequestFlip();

    const [betAmount, setBetAmount] = useState("0.01");
    const [selectedMode, setSelectedMode] = useState<"classic" | "price" | "dynamic">("classic");

    const handleFlip = async () => {
        if (!isConnected) return;

        // Generate random user commitment (32 bytes)
        const randomness = `0x${Array.from(randomBytes(32))
            .map(b => b.toString(16).padStart(2, '0'))
            .join('')}` as `0x${string}`;

        try {
            await requestFlip(betAmount, randomness);
        } catch (error) {
            console.error("Flip failed:", error);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-blue-900 flex items-center justify-center p-4">
            <div className="max-w-2xl w-full space-y-6">
                {/* Header */}
                <div className="text-center space-y-2">
                    <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                        FAIRFLIP
                    </h1>
                    <p className="text-gray-400">Provably Fair On-Chain Gaming</p>
                    <Badge variant="outline" className="text-green-400 border-green-400">
                        Powered by Pyth Network
                    </Badge>
                </div>

                {/* Wallet Connection */}
                <Card className="bg-black/40 backdrop-blur-lg border-purple-500/30">
                    <CardContent className="pt-6">
                        <div className="flex justify-center">
                            <ConnectKitButton />
                        </div>
                    </CardContent>
                </Card>

                {isConnected && (
                    <>
                        {/* Contract Stats */}
                        <Card className="bg-black/40 backdrop-blur-lg border-purple-500/30">
                            <CardHeader>
                                <CardTitle className="text-cyan-400">Contract Info</CardTitle>
                            </CardHeader>
                            <CardContent className="grid grid-cols-3 gap-4">
                                <div className="text-center">
                                    <p className="text-gray-400 text-sm">Min Bet</p>
                                    <p className="text-xl font-bold text-white">{minBet} ETH</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-gray-400 text-sm">Max Bet</p>
                                    <p className="text-xl font-bold text-white">{maxBet} ETH</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-gray-400 text-sm">Pool</p>
                                    <p className="text-xl font-bold text-white">{contractBalance} ETH</p>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Live Price Feed */}
                        <LivePriceFeed />

                        {/* Active Bet Display */}
                        <ActiveBetCard />

                        {/* Game Mode Selection */}
                        <Card className="bg-black/40 backdrop-blur-lg border-purple-500/30">
                            <CardHeader>
                                <CardTitle className="text-cyan-400">Select Game Mode</CardTitle>
                                <CardDescription>Choose your challenge</CardDescription>
                            </CardHeader>
                            <CardContent className="grid grid-cols-3 gap-4">
                                <Button
                                    variant={selectedMode === "classic" ? "default" : "outline"}
                                    className={selectedMode === "classic" ? "bg-purple-600 hover:bg-purple-700" : ""}
                                    onClick={() => setSelectedMode("classic")}
                                >
                                    <Coins className="mr-2 h-4 w-4" />
                                    Classic
                                    <Badge className="ml-2">2x</Badge>
                                </Button>
                                <Button
                                    variant={selectedMode === "price" ? "default" : "outline"}
                                    className={selectedMode === "price" ? "bg-purple-600 hover:bg-purple-700" : ""}
                                    onClick={() => setSelectedMode("price")}
                                    disabled
                                >
                                    <TrendingUp className="mr-2 h-4 w-4" />
                                    Price
                                    <Badge className="ml-2">3x</Badge>
                                </Button>
                                <Button
                                    variant={selectedMode === "dynamic" ? "default" : "outline"}
                                    className={selectedMode === "dynamic" ? "bg-purple-600 hover:bg-purple-700" : ""}
                                    onClick={() => setSelectedMode("dynamic")}
                                    disabled
                                >
                                    <Zap className="mr-2 h-4 w-4" />
                                    Dynamic
                                    <Badge className="ml-2">2-5x</Badge>
                                </Button>
                            </CardContent>
                        </Card>

                        {/* Bet Input */}
                        <Card className="bg-black/40 backdrop-blur-lg border-purple-500/30">
                            <CardHeader>
                                <CardTitle className="text-cyan-400">Place Your Bet</CardTitle>
                                <CardDescription>
                                    {selectedMode === "classic" && "Simple coin flip - 50/50 chance to win 2x"}
                                    {selectedMode === "price" && "Predict price + flip - 3x payout (Coming Soon)"}
                                    {selectedMode === "dynamic" && "Market-based multiplier - 2-5x payout (Coming Soon)"}
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="bet-amount">Bet Amount (ETH)</Label>
                                    <Input
                                        id="bet-amount"
                                        type="number"
                                        step="0.001"
                                        min={minBet}
                                        max={maxBet}
                                        value={betAmount}
                                        onChange={(e) => setBetAmount(e.target.value)}
                                        placeholder="0.01"
                                        className="bg-black/50 border-purple-500/30"
                                    />
                                    <p className="text-xs text-gray-400">
                                        Potential win: {(parseFloat(betAmount) * 2).toFixed(3)} ETH
                                    </p>
                                </div>

                                <Button
                                    size="lg"
                                    className="w-full bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white font-bold text-lg"
                                    onClick={handleFlip}
                                    disabled={isPending || isConfirming || hasActiveBet || parseFloat(betAmount) < parseFloat(minBet)}
                                >
                                    {isPending && "Confirming..."}
                                    {isConfirming && "Processing..."}
                                    {!isPending && !isConfirming && (hasActiveBet ? "Bet Active - Resolve First" : "🎲 FLIP COIN")}
                                </Button>

                                {isSuccess && (
                                    <div className="p-4 bg-green-500/20 border border-green-500/50 rounded-lg">
                                        <p className="text-green-400 text-center font-semibold">
                                            ✅ Flip Requested! Waiting for Pyth Entropy...
                                        </p>
                                    </div>
                                )}

                                {hasActiveBet && (
                                    <div className="p-4 bg-yellow-500/20 border border-yellow-500/50 rounded-lg">
                                        <p className="text-yellow-400 text-center text-sm">
                                            You have an active bet. Please resolve it before placing a new one.
                                        </p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </>
                )}

                {/* Footer */}
                <div className="text-center text-gray-500 text-sm">
                    <p>Base Sepolia Testnet • Pyth Entropy + Price Feeds</p>
                    <p className="text-xs mt-1">Contract: 0xfe91...42fA</p>
                </div>
            </div>
        </div>
    );
}
