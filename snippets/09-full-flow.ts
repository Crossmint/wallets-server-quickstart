import { wallets, CHAIN, RECOVERY_SIGNER_SECRET, WALLET_SIGNER_SECRET } from "./00-config.js";

async function main() {
  const hr = () => console.log("\n" + "─".repeat(60) + "\n");

  // ── 1. Create Wallet ──
  console.log(`1. Creating wallet on ${CHAIN} with server signers...`);
  const wallet = await wallets.createWallet({
    chain: CHAIN,
    recovery: { type: "server", secret: RECOVERY_SIGNER_SECRET },
    signers: [{ type: "server", secret: WALLET_SIGNER_SECRET }],
  });
  await wallet.useSigner({ type: "server", secret: WALLET_SIGNER_SECRET });
  console.log(`   Address: ${wallet.address}`);
  console.log(`   Chain:   ${wallet.chain}`);
  console.log(`   Owner:   ${wallet.owner ?? "—"}`);

  hr();

  // ── 2. List Signers ──
  console.log("2. Listing registered signers...");
  const signersList = await wallet.signers();
  for (const s of signersList) {
    const locator = (s as any).locator ?? (s as any).signer ?? JSON.stringify(s);
    const status = (s as any).status ?? "—";
    console.log(`   [${(s as any).type ?? "?"}] ${locator} (status: ${status})`);
  }

  hr();

  // ── 3. Fund Wallet ──
  console.log("3. Funding wallet with 10 USDXM (staging)...");
  await wallet.stagingFund(10);
  console.log("   Funded.");

  hr();

  // ── 4. Check Balances ──
  console.log("4. Checking balances...");
  const balances = await wallet.balances(["usdxm", "usdc"]);
  for (const t of balances.tokens) {
    console.log(`   ${t.symbol.toUpperCase()}: ${t.amount}`);
  }

  hr();

  // ── 5. Transfer (self-send) ──
  console.log("5. Sending 1 USDXM to self...");
  const { explorerLink, transactionId } = await wallet.send(
    wallet.address,
    "usdxm",
    "1"
  );
  console.log(`   TX ID:    ${transactionId}`);
  console.log(`   Explorer: ${explorerLink}`);

  hr();

  // ── 6. Activity ──
  console.log("6. Loading transfer activity...");
  const activity = await wallet.transfers({ tokens: "usdxm,usdc", status: "successful" });
  const transfers = activity?.data ?? [];
  if (transfers.length === 0) {
    console.log("   No transfers found (may take a moment to index).");
  } else {
    for (const tx of transfers) {
      const symbol = (tx as any).token?.symbol ?? "?";
      const amount = (tx as any).token?.amount ?? "?";
      const recipient = (tx as any).recipient?.address ?? "?";
      console.log(`   ${symbol} ${amount} → ${recipient}`);
    }
  }

  hr();

  // ── 7. Prepare-Only + Approve ──
  console.log("7. Preparing transaction (prepareOnly)...");
  const prepared = await wallet.send(wallet.address, "usdxm", "1", {
    prepareOnly: true,
  });
  console.log(`   Prepared TX ID: ${prepared.transactionId}`);

  console.log("   Approving...");
  const approved = await wallet.approve({ transactionId: prepared.transactionId });
  console.log(`   Approved:`, JSON.stringify(approved, null, 2));

  hr();

  // ── 8. Final Balances ──
  console.log("8. Final balances...");
  const finalBalances = await wallet.balances(["usdxm", "usdc"]);
  for (const t of finalBalances.tokens) {
    console.log(`   ${t.symbol.toUpperCase()}: ${t.amount}`);
  }

  hr();

  // ── 9. Get Wallet (verify retrieval) ──
  console.log("9. Retrieving wallet via getWallet...");
  const retrieved = await wallets.getWallet(wallet.address, { chain: CHAIN });
  await retrieved.useSigner({ type: "server", secret: WALLET_SIGNER_SECRET });
  console.log(`   Address: ${retrieved.address}`);
  console.log(`   Chain:   ${retrieved.chain}`);
  console.log(`   Owner:   ${retrieved.owner ?? "—"}`);

  hr();
  console.log("Full flow complete.");
  console.log(`Wallet address: ${wallet.address}`);
}

main().catch((err) => {
  console.error("\nError:", err.message ?? err);
  if (err.response) {
    console.error("Response:", JSON.stringify(err.response, null, 2));
  }
  process.exit(1);
});
