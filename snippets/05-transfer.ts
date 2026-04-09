import { getExistingWallet } from "./00-config.js";

async function main() {
  const recipient = process.argv[2];
  const token = process.argv[3] ?? "usdxm";
  const amount = process.argv[4] ?? "1";

  if (!recipient) {
    console.error("Usage: npm run transfer -- <recipient> [token] [amount]");
    console.error("  Example: npm run transfer -- 0x1234...abcd usdxm 1");
    process.exit(1);
  }

  const wallet = await getExistingWallet();

  console.log(`Sending ${amount} ${token.toUpperCase()} to ${recipient}...`);
  const { explorerLink, transactionId } = await wallet.send(recipient, token, amount);

  console.log("\nTransfer complete:");
  console.log(`  Transaction ID: ${transactionId}`);
  console.log(`  Explorer:       ${explorerLink}`);
}

main().catch((err) => {
  console.error("Error:", err.message ?? err);
  process.exit(1);
});
