"use client";

import {
  CrossmintProvider,
  CrossmintAuthProvider,
  CrossmintWalletProvider,
} from "@crossmint/client-sdk-react-ui";

const apiKey = process.env.NEXT_PUBLIC_CROSSMINT_API_KEY ?? "";

export function Providers({ children }: { children: React.ReactNode }) {
  if (!apiKey) {
    return <>{children}</>;
  }

  return (
    <CrossmintProvider apiKey={apiKey}>
      <CrossmintAuthProvider
        authModalTitle="Wallets Quickstart"
        loginMethods={["google", "email"]}
      >
        <CrossmintWalletProvider
          createOnLogin={{
            chain: "base-sepolia",
            recovery: {
              type: "email",
            },
          }}
        >
          {children}
        </CrossmintWalletProvider>
      </CrossmintAuthProvider>
    </CrossmintProvider>
  );
}
