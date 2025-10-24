// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title IEntropy
 * @notice Interface for Pyth Network Entropy (Randomness)
 */
interface IEntropy {
    /**
     * @notice Request a random number
     * @param provider The entropy provider address
     * @param userCommitment User's random commitment
     * @param useBlockhash Whether to use blockhash
     * @return sequenceNumber The sequence number for this request
     */
    function request(
        address provider,
        bytes32 userCommitment,
        bool useBlockhash
    ) external payable returns (uint64 sequenceNumber);

    /**
     * @notice Reveal the random number for a given sequence
     * @param provider The entropy provider address
     * @param sequenceNumber The sequence number from request
     * @param userRandomness User's revealed randomness
     * @param providerRevelation Provider's revelation
     * @return randomNumber The final random number
     */
    function reveal(
        address provider,
        uint64 sequenceNumber,
        bytes32 userRandomness,
        bytes32 providerRevelation
    ) external returns (bytes32 randomNumber);

    /**
     * @notice Get the fee required for requesting entropy
     * @param provider The entropy provider address
     * @return feeAmount The required fee in wei
     */
    function getFee(address provider) external view returns (uint256 feeAmount);
}
