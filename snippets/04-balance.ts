import { getExistingWallet } from "./00-config.js";

const TOKENS = ["usdxm", "usdc"];

async function main() {
  const wallet = await getExistingWallet();

  // Fund with staging tokens
  const shouldFund = process.argv.includes("--fund");
  if (shouldFund) {
    console.log("Funding wallet with 10 USDXM...");
    await wallet.stagingFund(10);
    console.log("Funded.\n");
  }

  // Check balances
  console.log(`Balances for ${wallet.address}:`);
  const res = await wallet.balances(TOKENS);
  for (const t of res.tokens) {
    console.log(`  ${t.symbol.toUpperCase()}: ${t.amount}`);
  }
}

main().catch((err) => {
  console.error("Error:", err.message ?? err);
  process.exit(1);
});
