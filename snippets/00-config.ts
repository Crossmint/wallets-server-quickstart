import { createCrossmint, CrossmintWallets } from "@crossmint/wallets-sdk";

/**
 * Shared config for all server signer scripts.
 *
 * Required env vars:
 *   CROSSMINT_SERVER_API_KEY  — Server-side API key (sk_...)
 *   RECOVERY_SIGNER_SECRET   — Secret for the recovery signer
 *   WALLET_SIGNER_SECRET     — Secret for the wallet (operational) signer
 *
 * Optional:
 *   CHAIN                     — Chain to use (default: "base-sepolia")
 *   WALLET_ADDRESS            — Wallet address for scripts that retrieve an existing wallet
 */

function requireEnv(name: string): string {
  const val = process.env[name];
  if (!val) {
    console.error(`Missing required env var: ${name}`);
    process.exit(1);
  }
  return val;
}

export const SERVER_API_KEY = requireEnv("CROSSMINT_SERVER_API_KEY");
export const RECOVERY_SIGNER_SECRET = requireEnv("RECOVERY_SIGNER_SECRET");
export const WALLET_SIGNER_SECRET = requireEnv("WALLET_SIGNER_SECRET");
export const CHAIN = (process.env.CHAIN ?? "base-sepolia") as any;
export const WALLET_ADDRESS = process.env.WALLET_ADDRESS ?? "";

const crossmint = createCrossmint({ apiKey: SERVER_API_KEY });
export const wallets = CrossmintWallets.from(crossmint);

export async function getExistingWallet() {
  if (!WALLET_ADDRESS) {
    console.error("Missing WALLET_ADDRESS env var. Run create-wallet first.");
    process.exit(1);
  }
  const wallet = await wallets.getWallet(WALLET_ADDRESS, { chain: CHAIN });
  await wallet.useSigner({ type: "server", secret: WALLET_SIGNER_SECRET });
  return wallet;
}
