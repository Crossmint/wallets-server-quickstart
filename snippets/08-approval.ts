import { getExistingWallet } from "./00-config.js";

async function main() {
  const action = process.argv[2] ?? "prepare";

  const wallet = await getExistingWallet();

  switch (action) {
    case "prepare": {
      const recipient = process.argv[3];
      const token = process.argv[4] ?? "usdxm";
      const amount = process.argv[5] ?? "1";

      if (!recipient) {
        console.error("Usage: pnpm approval prepare <recipient> [token] [amount]");
        process.exit(1);
      }

      console.log(`Preparing ${amount} ${token.toUpperCase()} to ${recipient}...`);
      const res = await wallet.send(recipient, token, amount, { prepareOnly: true });
      console.log("\nPrepared transaction:");
      console.log(JSON.stringify(res, null, 2));
      console.log(`\nApprove with: pnpm approval approve-tx ${res.transactionId}`);
      break;
    }

    case "approve-tx": {
      const txId = process.argv[3];
      if (!txId) {
        console.error("Usage: pnpm approval approve-tx <transactionId>");
        process.exit(1);
      }
      console.log(`Approving transaction ${txId}...`);
      const res = await wallet.approve({ transactionId: txId });
      console.log("\nApproved:");
      console.log(JSON.stringify(res, null, 2));
      break;
    }

    case "approve-sig": {
      const sigId = process.argv[3];
      if (!sigId) {
        console.error("Usage: pnpm approval approve-sig <signatureId>");
        process.exit(1);
      }
      console.log(`Approving signature ${sigId}...`);
      const res = await wallet.approve({ signatureId: sigId });
      console.log("\nApproved:");
      console.log(JSON.stringify(res, null, 2));
      break;
    }

    default:
      console.error(`Unknown action: ${action}`);
      console.error("Actions: prepare <recipient> [token] [amount], approve-tx <txId>, approve-sig <sigId>");
      console.error("Example: pnpm approval prepare 0x1234...abcd usdxm 1");
      process.exit(1);
  }
}

main().catch((err) => {
  console.error("Error:", err.message ?? err);
  process.exit(1);
});
