import { ethers } from "hardhat";
import * as dotenv from "dotenv";

dotenv.config();

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contracts...");
  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("Account balance:", ethers.formatEther(balance), "ETH");

  // Deploy ReviewPlatform
  console.log("\nDeploying ReviewPlatform...");
  const ReviewPlatform = await ethers.getContractFactory("ReviewPlatform");
  const reviewPlatform = await ReviewPlatform.deploy();
  await reviewPlatform.waitForDeployment();
  const reviewPlatformAddress = await reviewPlatform.getAddress();
  console.log("ReviewPlatform deployed to:", reviewPlatformAddress);

  // Deploy RatingSystem
  console.log("\nDeploying RatingSystem...");
  const RatingSystem = await ethers.getContractFactory("RatingSystem");
  const ratingSystem = await RatingSystem.deploy();
  await ratingSystem.waitForDeployment();
  const ratingSystemAddress = await ratingSystem.getAddress();
  console.log("RatingSystem deployed to:", ratingSystemAddress);

  // Deploy ModerationManager
  console.log("\nDeploying ModerationManager...");
  const ModerationManager = await ethers.getContractFactory("ModerationManager");
  const moderationManager = await ModerationManager.deploy();
  await moderationManager.waitForDeployment();
  const moderationManagerAddress = await moderationManager.getAddress();
  console.log("ModerationManager deployed to:", moderationManagerAddress);

  // Summary
  console.log("\n" + "=".repeat(60));
  console.log("Deployment Summary");
  console.log("=".repeat(60));
  console.log("REVIEW_PLATFORM:", reviewPlatformAddress);
  console.log("RATING_SYSTEM:", ratingSystemAddress);
  console.log("MODERATION_MANAGER:", moderationManagerAddress);
  console.log("=".repeat(60));

  // Save addresses to .env format
  console.log("\nAdd these to your .env file:");
  console.log(`REVIEW_PLATFORM_ADDRESS=${reviewPlatformAddress}`);
  console.log(`RATING_SYSTEM_ADDRESS=${ratingSystemAddress}`);
  console.log(`MODERATION_MANAGER_ADDRESS=${moderationManagerAddress}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });