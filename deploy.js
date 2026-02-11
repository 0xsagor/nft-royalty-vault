const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  
  // Deploying with 5% royalty (500 basis points)
  const nft = await hre.ethers.deployContract("RoyaltyNFT", [
    "CreatorAsset", 
    "CAST", 
    deployer.address, 
    500
  ]);

  await nft.waitForDeployment();
  console.log("Royalty NFT deployed to:", await nft.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
