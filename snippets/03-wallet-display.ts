import { getExistingWallet } from "./00-config.js";

async function main() {
  const wallet = await getExistingWallet();

  console.log("Wallet Details:");
  console.log(`  Address:  ${wallet.address}`);
  console.log(`  Chain:    ${wallet.chain}`);
  console.log(`  Owner:    ${wallet.owner ?? "—"}`);

  const signersList = await wallet.signers();
  console.log(`\nRegistered Signers (${signersList.length}):`);
  for (const s of signersList) {
    const locator = (s as any).locator ?? (s as any).signer ?? JSON.stringify(s);
    console.log(`  - ${locator}`);
  }
}

main().catch((err) => {
  console.error("Error:", err.message ?? err);
  process.exit(1);
});
