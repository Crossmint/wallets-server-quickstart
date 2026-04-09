"use client";

import { useEffect, useState } from "react";
import { useWallet, type Transfers } from "@crossmint/client-sdk-react-ui";

type Transfer = Transfers["data"][number];

export function TransferActivity() {
  const { wallet } = useWallet();
  const [transfers, setTransfers] = useState<Transfer[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchActivity() {
      if (!wallet) return;
      try {
        setIsLoading(true);
        const res = await wallet.transfers({ tokens: "usdc" });
        setTransfers(res?.data ?? []);
      } catch (error) {
        console.error("Error fetching transfer activity:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchActivity();
  }, [wallet]);

  const formatAddress = (address: string) =>
    `${address.slice(0, 6)}...${address.slice(-4)}`;

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (isLoading) {
    return (
      <div className="bg-white flex flex-col gap-3 rounded-xl border shadow-sm p-5">
        <h2 className="text-lg font-medium">Recent Activity</h2>
        <div className="flex justify-center py-4">
          <div className="w-5 h-5 border-2 border-accent border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white flex flex-col gap-3 rounded-xl border shadow-sm p-5">
      <h2 className="text-lg font-medium">Recent Activity</h2>
      {transfers.length === 0 ? (
        <p className="text-sm text-gray-500 py-2">No transfers yet</p>
      ) : (
        <div className="flex flex-col gap-2">
          {transfers.slice(0, 5).map((tx, i) => {
            const isIncoming = tx.type === "wallets.transfer.in";
            const symbol =
              (tx as any).token?.symbol?.toUpperCase() ??
              (tx as any).token?.locator ??
              "TOKEN";
            const amount = (tx as any).token?.amount ?? "0";
            const address = isIncoming
              ? (tx as any).sender?.address
              : (tx as any).recipient?.address;
            const explorerLink = (tx as any).onChain?.explorerLink;
            const completedAt = (tx as any).completedAt;

            return (
              <div
                key={(tx as any).transferId ?? i}
                className="flex items-center justify-between py-2 border-b last:border-b-0"
              >
                <div className="flex flex-col gap-0.5">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`text-xs font-medium px-1.5 py-0.5 rounded ${
                        isIncoming
                          ? "bg-green-100 text-green-700"
                          : "bg-orange-100 text-orange-700"
                      }`}
                    >
                      {isIncoming ? "IN" : "OUT"}
                    </span>
                    <span className="text-sm font-medium">
                      {amount} {symbol}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500">
                    {isIncoming ? "From" : "To"}{" "}
                    {address ? formatAddress(address) : "unknown"}
                    {completedAt && ` · ${formatDate(completedAt)}`}
                  </span>
                </div>
                {explorerLink && (
                  <a
                    href={explorerLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-accent hover:underline"
                  >
                    View
                  </a>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
