"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { me } from "@/lib/api/auth";
import { listLoans } from "@/lib/api/loans";
import { listNotifications } from "@/lib/api/notifications";
import type { User } from "@/lib/types";
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";
import { DashboardTopbar } from "@/components/dashboard/dashboard-topbar";
import { PeriodProvider, usePeriod } from "@/components/dashboard/period-context";
import { Skeleton } from "@/components/ui/skeleton";

function ShellInner({ children }: { children: React.ReactNode }) {
  const t = useTranslations("nav");
  const tc = useTranslations("common");
  const pathname = usePathname();

  const titleForPath = React.useCallback((): string => {
    if (pathname.includes("/dashboard")) return t("dashboard");
    if (pathname.includes("/chamas/create")) return t("createChama");
    if (pathname.match(/\/chamas\/[^/]+$/)) return t("chamaDetail");
    if (pathname.includes("/chamas")) return t("chamas");
    if (pathname.includes("/contributions")) return t("contributions");
    if (pathname.includes("/loans")) return t("loans");
    if (pathname.includes("/members")) return t("members");
    if (pathname.includes("/reports")) return t("reports");
    if (pathname.includes("/analytics")) return t("analytics");
    if (pathname.includes("/settings")) return t("settings");
    if (pathname.includes("/help")) return t("help");
    if (pathname.includes("/messages")) return t("messages");
    return tc("brand");
  }, [pathname, t, tc]);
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
      <div className="flex min-h-screen flex-1 flex-col gap-4 bg-[var(--background)] p-6">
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
    <div className="flex min-h-screen bg-[var(--background)]">
      <DashboardSidebar user={user} pendingLoans={pendingLoans} />
      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardTopbar
          title={titleForPath()}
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
