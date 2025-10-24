/**
 * @title FairFlip Deployment Script
 * @notice Deploys the FairFlip contract to Base Sepolia testnet
 * @dev Uses Pyth Entropy and Price Feed contracts on Base Sepolia
 */

const hre = require("hardhat");

// Pyth contract addresses on Base Sepolia
const PYTH_CONTRACT = "0xA2aa501b19aff244D90cc15a4Cf739D2725B5729";
const ENTROPY_CONTRACT = "0x41c9e39574F40Ad34c79f1C99B66A45eFB830d4c";
const ENTROPY_PROVIDER = "0x6CC14824Ea2918f5De5C2f75A9Da968ad4BD6344";

// Initial funding amount for contract operations
const INITIAL_FUNDING = hre.ethers.parseEther("0.5"); // 0.5 ETH for entropy fees + payouts

async function main() {
    console.log("\n🎲 FairFlip Deployment Script");
    console.log("================================\n");

    // Get deployer account
    const [deployer] = await hre.ethers.getSigners();
    console.log("Deploying contracts with account:", deployer.address);

    const balance = await hre.ethers.provider.getBalance(deployer.address);
    console.log("Account balance:", hre.ethers.formatEther(balance), "ETH\n");

    // Check if we're on the right network
    const network = await hre.ethers.provider.getNetwork();
    console.log("Network:", network.name);
    console.log("Chain ID:", network.chainId.toString());

    if (network.chainId !== 84532n) {
        console.warn("\n⚠️  WARNING: You're not on Base Sepolia (Chain ID 84532)");
        console.warn("Current Chain ID:", network.chainId.toString());
        console.warn("Continuing anyway...\n");
    }

    // Deploy FairFlip contract
    console.log("\n📝 Deploying FairFlip contract...");
    console.log("Pyth Price Feed:", PYTH_CONTRACT);
    console.log("Pyth Entropy:", ENTROPY_CONTRACT);
    console.log("Entropy Provider:", ENTROPY_PROVIDER);

    const FairFlip = await hre.ethers.getContractFactory("FairFlip");
    const fairFlip = await FairFlip.deploy(
        PYTH_CONTRACT,
        ENTROPY_CONTRACT,
        ENTROPY_PROVIDER
    );

    await fairFlip.waitForDeployment();
    const contractAddress = await fairFlip.getAddress();

    console.log("\n✅ FairFlip deployed to:", contractAddress);

    // Fund the contract for entropy fees and payouts
    console.log("\n💰 Funding contract with", hre.ethers.formatEther(INITIAL_FUNDING), "ETH...");
    const fundTx = await fairFlip.fundContract({ value: INITIAL_FUNDING });
    await fundTx.wait();
    console.log("✅ Contract funded successfully");

    // Verify contract balance
    const contractBalance = await fairFlip.getContractBalance();
    console.log("Contract balance:", hre.ethers.formatEther(contractBalance), "ETH");

    // Display deployment summary
    console.log("\n📋 Deployment Summary");
    console.log("================================");
    console.log("FairFlip Contract:", contractAddress);
    console.log("Owner:", await fairFlip.owner());
    console.log("Min Bet:", hre.ethers.formatEther(await fairFlip.MIN_BET()), "ETH");
    console.log("Max Bet:", hre.ethers.formatEther(await fairFlip.MAX_BET()), "ETH");
    console.log("Pyth Price Feed:", await fairFlip.pyth());
    console.log("Pyth Entropy:", await fairFlip.entropy());
    console.log("Entropy Provider:", await fairFlip.entropyProvider());

    // Verification instructions
    console.log("\n🔍 To verify on BaseScan:");
    console.log("npx hardhat verify --network baseSepolia", contractAddress, PYTH_CONTRACT, ENTROPY_CONTRACT, ENTROPY_PROVIDER);

    // Save deployment info
    const deploymentInfo = {
        network: network.name,
        chainId: network.chainId.toString(),
        contractAddress: contractAddress,
        owner: deployer.address,
        pythContract: PYTH_CONTRACT,
        entropyContract: ENTROPY_CONTRACT,
        entropyProvider: ENTROPY_PROVIDER,
        initialFunding: hre.ethers.formatEther(INITIAL_FUNDING),
        deployedAt: new Date().toISOString(),
        blockNumber: (await hre.ethers.provider.getBlockNumber()).toString()
    };

    console.log("\n💾 Deployment info:");
    console.log(JSON.stringify(deploymentInfo, null, 2));

    console.log("\n✨ Deployment complete!");
    console.log("\nNext steps:");
    console.log("1. Verify contract on BaseScan");
    console.log("2. Update frontend with contract address");
    console.log("3. Test coin flip functionality");
    console.log("4. Submit PR to pyth-network/pyth-examples\n");
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error("\n❌ Deployment failed:");
        console.error(error);
        process.exit(1);
    });
