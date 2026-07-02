"use client";

import { useGoogleLogin } from "@react-oauth/google";
import { useRouter } from "next/navigation";
import { useState } from "react";

type GoogleAuthButtonProps = {
  label: string;
};

type GoogleLoginSuccess = {
  access_token?: string;
};

export function GoogleAuthButton({ label }: GoogleAuthButtonProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const login = useGoogleLogin({
    flow: "implicit",
    onSuccess: async (tokenResponse: GoogleLoginSuccess) => {
      if (!tokenResponse.access_token) {
        return;
      }

      setIsLoading(true);

      try {
        const response = await fetch("/api/auth/google", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ accessToken: tokenResponse.access_token }),
        });

        if (!response.ok) {
          throw new Error("Google sign-in failed");
        }

        router.push("/home");
        router.refresh();
      } catch {
        setIsLoading(false);
      }
    },
    onError: () => {
      setIsLoading(false);
    },
  });

  return (
    <button
      type="button"
      onClick={() => login()}
      disabled={isLoading}
      className="inline-flex h-12 w-full items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-800 transition hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
    >
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[conic-gradient(from_180deg_at_50%_50%,#ea4335_0deg_90deg,#fbbc05_90deg_180deg,#34a853_180deg_270deg,#4285f4_270deg_360deg)]" />
      {isLoading ? "Connecting..." : label}
    </button>
  );
}