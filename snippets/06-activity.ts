import { getExistingWallet } from "./00-config.js";

async function main() {
  const wallet = await getExistingWallet();

  console.log(`Activity for ${wallet.address}:\n`);
  const res = await wallet.transfers({ tokens: "usdxm,usdc", status: "successful" });
  const transfers = res?.data ?? [];

  if (transfers.length === 0) {
    console.log("No transactions yet.");
    return;
  }

  for (const tx of transfers) {
    const symbol = (tx as any).token?.symbol ?? (tx as any).token?.locator ?? "?";
    const amount = (tx as any).token?.amount ?? "?";
    const recipientAddr = (tx as any).recipient?.address ?? "?";
    console.log(`  ${symbol} ${amount} → ${recipientAddr}`);
  }
}

main().catch((err) => {
  console.error("Error:", err.message ?? err);
  process.exit(1);
});
