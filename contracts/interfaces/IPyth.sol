// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title IPyth
 * @notice Interface for Pyth Network Price Feeds
 */
interface IPyth {
    struct Price {
        int64 price;
        uint64 conf;
        int32 expo;
        uint256 publishTime;
    }

    struct PriceFeed {
        bytes32 id;
        Price price;
        Price emaPrice;
    }

    /**
     * @notice Update price feeds with given update messages
     * @param updateData Array of price update data
     */
    function updatePriceFeeds(bytes[] calldata updateData) external payable;
    
    /**
     * @notice Returns the price of a price feed without any checks
     * @param id The price feed id
     */
    function getPriceUnsafe(bytes32 id) external view returns (Price memory price);
    
    /**
     * @notice Returns the price that is no older than the given age
     * @param id The price feed id
     * @param age The maximum age of the price
     */
    function getPriceNoOlderThan(bytes32 id, uint256 age) external view returns (Price memory price);
    
    /**
     * @notice Returns the required fee for updating price feeds
     * @param updateData Array of price update data
     */
    function getUpdateFee(bytes[] calldata updateData) external view returns (uint256 feeAmount);
}
