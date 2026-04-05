"use client";

import * as React from "react";
import { usePathname } from "@/i18n/navigation";
import { me } from "@/lib/api/auth";
import { listLoans } from "@/lib/api/loans";
import { listNotifications } from "@/lib/api/notifications";
import type { User } from "@/lib/types";
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";
import { DashboardTopbar } from "@/components/dashboard/dashboard-topbar";
import { PeriodProvider, usePeriod } from "@/components/dashboard/period-context";
import { Skeleton } from "@/components/ui/skeleton";

function titleForPath(pathname: string): string {
  if (pathname.includes("/dashboard")) return "Dashboard";
  if (pathname.includes("/chamas/create")) return "Create Chama";
  if (pathname.match(/\/chamas\/[^/]+$/)) return "Chama";
  if (pathname.includes("/chamas")) return "My Chamas";
  if (pathname.includes("/contributions")) return "Contributions";
  if (pathname.includes("/loans")) return "Loans";
  if (pathname.includes("/members")) return "Members";
  if (pathname.includes("/reports")) return "Reports";
  if (pathname.includes("/analytics")) return "Analytics";
  if (pathname.includes("/settings")) return "Settings";
  if (pathname.includes("/help")) return "Help";
  return "ChamaConnect";
}

function ShellInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { period, setPeriod } = usePeriod();
  const [user, setUser] = React.useState<User | null>(null);
  const [pendingLoans, setPendingLoans] = React.useState(0);
  const [unread, setUnread] = React.useState(0);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [u, loans, notes] = await Promise.all([
          me(),
          listLoans().catch(() => []),
          listNotifications().catch(() => []),
        ]);
        if (cancelled) return;
        setUser(u);
        setPendingLoans(
          loans.filter((l) => l.status === "pending").length
        );
        setUnread(notes.filter((n) => !n.read).length);
      } catch {
        setUser(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading || !user) {
    return (
      <div className="flex min-h-screen flex-1 flex-col gap-4 bg-[#0a0a0a] p-6">
        <Skeleton className="h-16 w-full rounded-2xl" />
        <div className="grid gap-4 md:grid-cols-4">
          <Skeleton className="h-28 rounded-2xl" />
          <Skeleton className="h-28 rounded-2xl" />
          <Skeleton className="h-28 rounded-2xl" />
          <Skeleton className="h-28 rounded-2xl" />
        </div>
        <Skeleton className="h-96 flex-1 rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#0a0a0a]">
      <DashboardSidebar user={user} pendingLoans={pendingLoans} />
      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardTopbar
          title={titleForPath(pathname)}
          user={user}
          pendingLoans={pendingLoans}
          unreadNotifications={unread}
          period={period}
          onPeriodChange={setPeriod}
        />
        <main className="flex-1 overflow-x-hidden p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <PeriodProvider>
      <ShellInner>{children}</ShellInner>
    </PeriodProvider>
  );
}
