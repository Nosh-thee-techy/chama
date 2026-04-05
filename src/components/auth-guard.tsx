"use client";

import { useEffect, useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { getStoredToken } from "@/lib/api/client";

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [ok, setOk] = useState<boolean | null>(null);

  useEffect(() => {
    const token = getStoredToken();
    if (!token) {
      router.replace("/login");
      return;
    }
    setOk(true);
  }, [router]);

  if (ok === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0a0a0a]">
        <div className="h-10 w-10 animate-pulse rounded-xl bg-[#1a1a1a]" />
      </div>
    );
  }

  if (!ok) return null;
  return <>{children}</>;
}
