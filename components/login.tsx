"use client";

import { useCrossmintAuth } from "@crossmint/client-sdk-react-ui";

export function LoginButton() {
  const { login } = useCrossmintAuth();

  return (
    <button
      className="w-full py-2 px-4 rounded-md text-sm font-medium border bg-gray-50 hover:bg-gray-100 transition-colors"
      onClick={login}
    >
      Login
    </button>
  );
}
