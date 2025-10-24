// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "./interfaces/IPyth.sol";
import "./interfaces/IEntropy.sol";

/**
 * @title FairFlip
 * @notice Provably fair coin flip game using Pyth Entropy and Price Feeds
 * @dev Integrates both Pyth Entropy for randomness and Price Feeds for dynamic gameplay
 * 
 * Game Modes:
 * 1. CLASSIC_FLIP: Simple coin flip with 2x payout
 * 2. PRICE_DIRECTION: Predict price movement + coin flip for 3x payout
 * 3. DYNAMIC_MULTIPLIER: Variable payout (2x-5x) based on market conditions
 */
contract FairFlip is ReentrancyGuard, Ownable {
    // ============ State Variables ============
    
    IPyth public immutable pyth;
    IEntropy public immutable entropy;
    address public immutable entropyProvider;
    
    uint256 public constant MIN_BET = 0.001 ether;
    uint256 public constant MAX_BET = 1 ether;
    
    // Price Feed IDs
    bytes32 public constant ETH_USD_PRICE_ID = 0xff61491a931112ddf1bd8147cd1b641375f79f5825126d665480874634fd0ace;
    bytes32 public constant BTC_USD_PRICE_ID = 0xe62df6c8b4a85fe1a67db44dc12de5db330f7ac66b72dc658afedf0f4a415b43;
    
    // ============ Enums ============
    
    enum GameMode {
        CLASSIC_FLIP,
        PRICE_DIRECTION,
        DYNAMIC_MULTIPLIER
    }
    
    // ============ Structs ============
    
    struct Bet {
        address player;
        uint256 amount;
        GameMode mode;
        uint64 entropySequence;
        bytes32 userRandomness;
        bool resolved;
        uint256 timestamp;
    }
    
    struct PriceSnapshot {
        int64 price;
        uint64 timestamp;
    }
    
    // ============ Mappings ============
    
    mapping(address => Bet) public activeBets;
    mapping(uint64 => address) public sequenceToPlayer;
    mapping(address => PriceSnapshot) public playerPriceSnapshot;
    
    // ============ Events ============
    
    event FlipRequested(
        address indexed player,
        uint256 amount,
        GameMode mode,
        uint64 sequence,
        uint256 timestamp
    );
    
    event FlipResolved(
        address indexed player,
        bool won,
        uint256 payout,
        bytes32 randomness,
        GameMode mode
    );
    
    event PriceUpdated(
        bytes32 indexed priceId,
        int64 price,
        uint64 timestamp
    );
    
    // ============ Constructor ============
    
    constructor(
        address _pyth,
        address _entropy,
        address _entropyProvider
    ) Ownable(msg.sender) {
        require(_pyth != address(0), "Invalid Pyth address");
        require(_entropy != address(0), "Invalid Entropy address");
        require(_entropyProvider != address(0), "Invalid provider address");
        
        pyth = IPyth(_pyth);
        entropy = IEntropy(_entropy);
        entropyProvider = _entropyProvider;
    }
    
    // ============ Core Game Functions ============
    
    /**
     * @notice Request a coin flip (Classic mode)
     * @param userCommitment User's random commitment for entropy
     */
    function requestFlip(bytes32 userCommitment) external payable nonReentrant {
        require(msg.value >= MIN_BET && msg.value <= MAX_BET, "Invalid bet amount");
        require(activeBets[msg.sender].player == address(0), "Bet already active");
        
        uint256 entropyFee = entropy.getFee(entropyProvider);
        require(address(this).balance >= entropyFee, "Insufficient contract balance");
        
        // Request randomness from Pyth Entropy
        uint64 sequence = entropy.request{value: entropyFee}(
            entropyProvider,
            userCommitment,
            true
        );
        
        // Store bet
        activeBets[msg.sender] = Bet({
            player: msg.sender,
            amount: msg.value,
            mode: GameMode.CLASSIC_FLIP,
            entropySequence: sequence,
            userRandomness: userCommitment,
            resolved: false,
            timestamp: block.timestamp
        });
        
        sequenceToPlayer[sequence] = msg.sender;
        
        emit FlipRequested(msg.sender, msg.value, GameMode.CLASSIC_FLIP, sequence, block.timestamp);
    }
    
    /**
     * @notice Resolve the classic flip using revealed randomness
     * @param sequenceNumber The entropy sequence number
     * @param userRandomness User's revealed randomness
     * @param providerRevelation Provider's revelation
     */
    function resolveFlip(
        uint64 sequenceNumber,
        bytes32 userRandomness,
        bytes32 providerRevelation
    ) external nonReentrant {
        address player = sequenceToPlayer[sequenceNumber];
        require(player != address(0), "Invalid sequence");
        
        Bet storage bet = activeBets[player];
        require(!bet.resolved, "Already resolved");
        require(bet.entropySequence == sequenceNumber, "Sequence mismatch");
        require(bet.mode == GameMode.CLASSIC_FLIP, "Wrong game mode");
        
        // Reveal randomness from Pyth Entropy
        bytes32 randomNumber = entropy.reveal(
            entropyProvider,
            sequenceNumber,
            userRandomness,
            providerRevelation
        );
        
        // Determine outcome (even = win, odd = lose)
        bool won = uint256(randomNumber) % 2 == 0;
        uint256 payout = 0;
        
        if (won) {
            payout = bet.amount * 2;
            require(address(this).balance >= payout, "Insufficient balance");
            (bool success, ) = player.call{value: payout}("");
            require(success, "Payout failed");
        }
        
        bet.resolved = true;
        
        emit FlipResolved(player, won, payout, randomNumber, GameMode.CLASSIC_FLIP);
        
        // Cleanup
        delete activeBets[player];
        delete sequenceToPlayer[sequenceNumber];
    }
    
    // ============ Price Feed Integration ============
    
    /**
     * @notice Update Pyth price feeds (Pull Oracle method)
     * @param priceUpdate Serialized price update data from Hermes
     */
    function updatePrices(bytes[] calldata priceUpdate) external payable {
        uint256 fee = pyth.getUpdateFee(priceUpdate);
        require(msg.value >= fee, "Insufficient fee");
        pyth.updatePriceFeeds{value: fee}(priceUpdate);
    }
    
    /**
     * @notice Get current ETH/USD price from Pyth
     * @return price The price value
     * @return timestamp The price timestamp
     */
    function getEthPrice() public view returns (int64 price, uint64 timestamp) {
        IPyth.Price memory priceData = pyth.getPriceUnsafe(ETH_USD_PRICE_ID);
        return (priceData.price, uint64(priceData.publishTime));
    }
    
    /**
     * @notice Get current BTC/USD price from Pyth
     * @return price The price value
     * @return timestamp The price timestamp
     */
    function getBtcPrice() public view returns (int64 price, uint64 timestamp) {
        IPyth.Price memory priceData = pyth.getPriceUnsafe(BTC_USD_PRICE_ID);
        return (priceData.price, uint64(priceData.publishTime));
    }
    
    /**
     * @notice Calculate dynamic multiplier based on BTC/ETH ratio
     * @return multiplier The payout multiplier (2-5)
     */
    function getDynamicMultiplier() public view returns (uint256 multiplier) {
        (int64 ethPrice, ) = getEthPrice();
        (int64 btcPrice, ) = getBtcPrice();
        
        require(ethPrice > 0 && btcPrice > 0, "Invalid prices");
        
        // Calculate ratio (simplified)
        uint256 ratio = uint256(uint64(btcPrice)) / uint256(uint64(ethPrice));
        
        if (ratio > 20) return 5;
        if (ratio > 15) return 4;
        if (ratio > 10) return 3;
        return 2;
    }
    
    // ============ Admin Functions ============
    
    /**
     * @notice Fund contract for entropy fees and payouts
     */
    function fundContract() external payable onlyOwner {
        require(msg.value > 0, "Must send ETH");
    }
    
    /**
     * @notice Emergency withdraw (only owner)
     */
    function emergencyWithdraw() external onlyOwner {
        uint256 balance = address(this).balance;
        require(balance > 0, "No balance");
        (bool success, ) = owner().call{value: balance}("");
        require(success, "Withdraw failed");
    }
    
    /**
     * @notice Get contract balance
     */
    function getContractBalance() external view returns (uint256) {
        return address(this).balance;
    }
    
    /**
     * @notice Check if player has active bet
     */
    function hasActiveBet(address player) external view returns (bool) {
        return activeBets[player].player != address(0) && !activeBets[player].resolved;
    }
    
    // ============ Receive Function ============
    
    receive() external payable {}
}
