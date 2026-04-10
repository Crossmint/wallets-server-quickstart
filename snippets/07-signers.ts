import { getExistingWallet, WALLET_SIGNER_SECRET } from "./00-config.js";

async function main() {
  const action = process.argv[2] ?? "list";
  const wallet = await getExistingWallet();

  switch (action) {
    case "list": {
      const signersList = await wallet.signers();
      console.log(`Registered Signers (${signersList.length}):`);
      for (const s of signersList) {
        const locator = (s as any).locator ?? (s as any).signer ?? "unknown";
        const status = (s as any).status ?? "—";
        const type = (s as any).type ?? locator.split(":")[0];
        console.log(`  [${type}] ${locator} (status: ${status})`);
      }
      break;
    }

    case "add-server": {
      const secret = process.argv[3];
      if (!secret) {
        console.error("Usage: pnpm signers add-server <secret>");
        process.exit(1);
      }
      console.log("Adding server signer...");
      const result = await wallet.addSigner({ type: "server", secret });
      console.log("Signer added:", JSON.stringify(result, null, 2));
      break;
    }

    case "use": {
      const locator = process.argv[3];
      if (!locator) {
        console.error("Usage: pnpm signers use <locator>");
        console.error("  Example: pnpm signers use server:0xabc...");
        process.exit(1);
      }
      console.log(`Switching to signer: ${locator}`);
      await wallet.useSigner(locator as any);
      console.log("Active signer set.");
      break;
    }

    case "use-server": {
      const secret = process.argv[3] ?? WALLET_SIGNER_SECRET;
      console.log("Switching to server signer...");
      await wallet.useSigner({ type: "server", secret });
      console.log("Active signer set to server signer.");
      break;
    }

    case "check-recovery": {
      const needs = wallet.needsRecovery();
      console.log(`Needs recovery: ${needs}`);
      break;
    }

    case "recover": {
      console.log("Initiating recovery...");
      await wallet.recover();
      console.log("Recovery complete.");
      break;
    }

    default:
      console.error(`Unknown action: ${action}`);
      console.error("Actions: list, add-server <secret>, use <locator>, use-server [secret], check-recovery, recover");
      console.error("Example: pnpm signers list");
      process.exit(1);
  }
}

main().catch((err) => {
  console.error("Error:", err.message ?? err);
  process.exit(1);
});
