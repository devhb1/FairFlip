"use client";

import { useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, RefreshCw } from "lucide-react";
import { useEthPrice, useBtcPrice, useDynamicMultiplier } from "@/hooks/use-fairflip";

export function LivePriceFeed() {
    const { price: ethPrice, timestamp: ethTimestamp, refetch: refetchEth } = useEthPrice();
    const { price: btcPrice, timestamp: btcTimestamp, refetch: refetchBtc } = useBtcPrice();
    const { multiplier, refetch: refetchMultiplier } = useDynamicMultiplier();

    // Auto-refresh prices every 10 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            refetchEth();
            refetchBtc();
            refetchMultiplier();
        }, 10000);

        return () => clearInterval(interval);
    }, [refetchEth, refetchBtc, refetchMultiplier]);

    const formatPrice = (price: number | null) => {
        if (!price) return "Loading...";
        return `$${price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    };

    const formatTimestamp = (timestamp: number | null) => {
        if (!timestamp) return "";
        const date = new Date(timestamp * 1000);
        return date.toLocaleTimeString();
    };

    const ratio = ethPrice && btcPrice ? (btcPrice / ethPrice).toFixed(2) : null;

    return (
        <Card className="bg-black/40 backdrop-blur-lg border-cyan-500/30">
            <CardHeader>
                <div className="flex items-center justify-between">
                    <CardTitle className="text-cyan-400 flex items-center gap-2">
                        <TrendingUp className="h-5 w-5" />
                        Live Pyth Price Feeds
                    </CardTitle>
                    <Badge variant="outline" className="text-green-400 border-green-400 animate-pulse">
                        LIVE
                    </Badge>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                {/* ETH Price */}
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-900/20 to-transparent rounded-lg border border-purple-500/20">
                    <div>
                        <p className="text-sm text-gray-400">ETH/USD</p>
                        <p className="text-2xl font-bold text-white">{formatPrice(ethPrice)}</p>
                        {ethTimestamp && (
                            <p className="text-xs text-gray-500">Updated: {formatTimestamp(ethTimestamp)}</p>
                        )}
                    </div>
                    <div className="text-purple-400">
                        <TrendingUp className="h-8 w-8" />
                    </div>
                </div>

                {/* BTC Price */}
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-orange-900/20 to-transparent rounded-lg border border-orange-500/20">
                    <div>
                        <p className="text-sm text-gray-400">BTC/USD</p>
                        <p className="text-2xl font-bold text-white">{formatPrice(btcPrice)}</p>
                        {btcTimestamp && (
                            <p className="text-xs text-gray-500">Updated: {formatTimestamp(btcTimestamp)}</p>
                        )}
                    </div>
                    <div className="text-orange-400">
                        <TrendingUp className="h-8 w-8" />
                    </div>
                </div>

                {/* Ratio & Dynamic Multiplier */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-cyan-900/20 rounded-lg border border-cyan-500/20">
                        <p className="text-xs text-gray-400 mb-1">BTC/ETH Ratio</p>
                        <p className="text-xl font-bold text-cyan-400">{ratio || "..."}</p>
                    </div>
                    <div className="p-3 bg-gradient-to-r from-pink-900/20 to-purple-900/20 rounded-lg border border-pink-500/20">
                        <p className="text-xs text-gray-400 mb-1">Dynamic Multiplier</p>
                        <p className="text-xl font-bold text-pink-400">{multiplier}x</p>
                    </div>
                </div>

                {/* Info */}
                <div className="text-xs text-gray-500 text-center pt-2 border-t border-gray-800">
                    <p className="flex items-center justify-center gap-2">
                        <RefreshCw className="h-3 w-3 animate-spin" />
                        Auto-refreshing every 10 seconds
                    </p>
                </div>
            </CardContent>
        </Card>
    );
}
