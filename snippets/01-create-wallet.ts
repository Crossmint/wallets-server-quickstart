import { wallets, CHAIN, RECOVERY_SIGNER_SECRET, WALLET_SIGNER_SECRET } from "./00-config.js";

async function main() {
  console.log(`Creating wallet on ${CHAIN} with server signers...`);

  const wallet = await wallets.createWallet({
    chain: CHAIN,
    recovery: {
      type: "server",
      secret: RECOVERY_SIGNER_SECRET,
    },
    signers: [{ type: "server", secret: WALLET_SIGNER_SECRET }],
  });

  await wallet.useSigner({ type: "server", secret: WALLET_SIGNER_SECRET });

  console.log("\nWallet created:");
  console.log(`  Address: ${wallet.address}`);
  console.log(`  Chain:   ${wallet.chain}`);
  console.log(`  Owner:   ${wallet.owner ?? "—"}`);
  console.log(`\nSet WALLET_ADDRESS=${wallet.address} in your .env to use with other scripts.`);
}

main().catch((err) => {
  console.error("Error:", err.message ?? err);
  process.exit(1);
});
