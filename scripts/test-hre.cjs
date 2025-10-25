const hre = require("hardhat");

async function test() {
    console.log("hre keys:", Object.keys(hre));
    console.log("hre.ethers:", typeof hre.ethers);

    if (hre.ethers) {
        console.log("ethers keys:", Object.keys(hre.ethers));
        const signers = await hre.ethers.getSigners();
        console.log("Got", signers.length, "signers");
    }
}

test().catch(console.error);
