/**
 * Fund the deployed FairFlip contract
 */

const hre = require("hardhat");

const CONTRACT_ADDRESS = "0xfe91f918A43904C379BbEAb1266b554B147A42fA";
const FUNDING_AMOUNT = "0.1"; // 0.1 ETH

async function main() {
    console.log("\n💰 Funding FairFlip Contract");
    console.log("================================\n");

    const [deployer] = await hre.ethers.getSigners();
    console.log("Funding from account:", deployer.address);

    const fairFlip = await hre.ethers.getContractAt("FairFlip", CONTRACT_ADDRESS);

    console.log("Contract address:", CONTRACT_ADDRESS);
    console.log("Funding amount:", FUNDING_AMOUNT, "ETH\n");

    const tx = await fairFlip.fundContract({
        value: hre.ethers.parseEther(FUNDING_AMOUNT)
    });
    console.log("Transaction hash:", tx.hash);

    await tx.wait();
    console.log("✅ Contract funded successfully!\n");

    const balance = await fairFlip.getContractBalance();
    console.log("Contract balance:", hre.ethers.formatEther(balance), "ETH");
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error("❌ Funding failed:");
        console.error(error);
        process.exit(1);
    });
