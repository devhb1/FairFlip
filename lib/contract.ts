/**
 * FairFlip Contract Configuration
 * Deployed on Base Sepolia
 */

export const FAIRFLIP_ADDRESS = "0xfe91f918A43904C379BbEAb1266b554B147A42fA" as const;

export const FAIRFLIP_ABI = [
    // View functions
    "function MIN_BET() view returns (uint256)",
    "function MAX_BET() view returns (uint256)",
    "function ETH_USD_PRICE_ID() view returns (bytes32)",
    "function BTC_USD_PRICE_ID() view returns (bytes32)",
    "function owner() view returns (address)",
    "function pyth() view returns (address)",
    "function entropy() view returns (address)",
    "function entropyProvider() view returns (address)",
    "function getContractBalance() view returns (uint256)",
    "function hasActiveBet(address player) view returns (bool)",
    "function activeBets(address player) view returns (address player, uint256 amount, uint8 mode, uint64 entropySequence, bytes32 userRandomness, bool resolved, uint256 timestamp)",
    "function getEthPrice() view returns (int64 price, uint64 timestamp)",
    "function getBtcPrice() view returns (int64 price, uint64 timestamp)",
    "function getDynamicMultiplier() view returns (uint256 multiplier)",

    // Game functions
    "function requestFlip(bytes32 userCommitment) payable",
    "function resolveFlip(uint64 sequenceNumber, bytes32 userRandomness, bytes32 providerRevelation)",

    // Price feed functions
    "function updatePrices(bytes[] calldata priceUpdate) payable",

    // Admin functions
    "function fundContract() payable",
    "function emergencyWithdraw()",

    // Events
    "event FlipRequested(address indexed player, uint256 amount, uint8 mode, uint64 sequence, uint256 timestamp)",
    "event FlipResolved(address indexed player, bool won, uint256 payout, bytes32 randomness, uint8 mode)",
    "event PriceUpdated(bytes32 indexed priceId, int64 price, uint64 timestamp)"
] as const;

// Network configuration
export const BASE_SEPOLIA_CHAIN_ID = 84532;

export const BASE_SEPOLIA_CONFIG = {
    id: BASE_SEPOLIA_CHAIN_ID,
    name: "Base Sepolia",
    network: "base-sepolia",
    nativeCurrency: {
        name: "Ether",
        symbol: "ETH",
        decimals: 18,
    },
    rpcUrls: {
        default: {
            http: ["https://sepolia.base.org"],
        },
        public: {
            http: ["https://sepolia.base.org"],
        },
    },
    blockExplorers: {
        default: {
            name: "BaseScan",
            url: "https://sepolia.basescan.org",
        },
    },
    testnet: true,
} as const;

// Game mode enum (matches contract)
export enum GameMode {
    CLASSIC_FLIP = 0,
    PRICE_DIRECTION = 1,
    DYNAMIC_MULTIPLIER = 2,
}
