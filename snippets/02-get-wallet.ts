import { getExistingWallet } from "./00-config.js";

async function main() {
  console.log("Retrieving wallet...");

  const wallet = await getExistingWallet();

  console.log("\nWallet retrieved:");
  console.log(`  Address: ${wallet.address}`);
  console.log(`  Chain:   ${wallet.chain}`);
  console.log(`  Owner:   ${wallet.owner ?? "—"}`);
}

main().catch((err) => {
  console.error("Error:", err.message ?? err);
  process.exit(1);
});
