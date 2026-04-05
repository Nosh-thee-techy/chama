"use client";

import { formatDistanceToNow } from "date-fns";
import { enUS } from "date-fns/locale";
import {
  Banknote,
  FileText,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Users,
  Wallet,
  X,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";
import { Link } from "@/i18n/navigation";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip as ReTooltip,
  XAxis,
  YAxis,
} from "recharts";
import { me } from "@/lib/api/auth";
import {
  dashboardActivity,
  dashboardChart,
  dashboardGoals,
  dashboardSummary,
} from "@/lib/api/dashboard";
import { ApiError } from "@/lib/api/client";
import { formatKES } from "@/lib/format";
import type { ActivityItem, DashboardSummary, Goal } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { usePeriod } from "@/components/dashboard/period-context";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

function AreaChartDemo({
  data,
}: {
  data: { name: string; contributions: number; loans: number; expenses: number }[];
}) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="c" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#22c55e" stopOpacity={0.35} />
            <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
        <XAxis dataKey="name" stroke="#52525b" fontSize={12} />
        <YAxis stroke="#52525b" fontSize={12} />
        <ReTooltip
          contentStyle={{
            background: "#111",
            border: "1px solid #2a2a2a",
            borderRadius: 12,
          }}
        />
        <Area
          type="monotone"
          dataKey="contributions"
          stroke="#22c55e"
          fillOpacity={1}
          fill="url(#c)"
          isAnimationActive
        />
        <Area
          type="monotone"
          dataKey="loans"
          stroke="#3b82f6"
          fillOpacity={0}
          strokeWidth={2}
          isAnimationActive
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function DashboardHome() {
  const t = useTranslations("dashboard");
  const tc = useTranslations("common");
  const locale = useLocale();
  const { period } = usePeriod();
  const dfLocale = enUS;

  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [chart, setChart] = useState<
    { name: string; contributions: number; loans: number; expenses: number }[]
  >([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [activity, setActivity] = useState<ActivityItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [firstName, setFirstName] = useState("Member");
  const [showCta, setShowCta] = useState(true);

  useEffect(() => {
    try {
      const dismissed = localStorage.getItem("chamaconnect_dismiss_cta");
      if (dismissed === "1") setShowCta(false);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        const u = await me();
        if (!cancelled) setFirstName(u.firstName);
        const [s, c, g, a] = await Promise.all([
          dashboardSummary(),
          dashboardChart(period),
          dashboardGoals(),
          dashboardActivity(),
        ]);
        if (!cancelled) {
          setSummary(s);
          setChart(c);
          setGoals(g);
          setActivity(a);
        }
      } catch (e) {
        if (!(e instanceof ApiError && e.status === 401)) {
          toast.error("Could not load dashboard");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [period]);

  const dateLabel = useMemo(() => {
    return new Intl.DateTimeFormat(locale === "sw" ? "sw-KE" : "en-KE", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date());
  }, [locale]);

  const stat = (
    title: string,
    value: string,
    sub: string,
    icon: ReactNode,
    trend?: number,
    danger?: boolean
  ) => (
    <Card className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-4 -top-4 h-24 w-24 rounded-full bg-green-500/10 blur-2xl" />
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-[#a1a1aa]">
          {title}
        </CardTitle>
        <div className={cn(danger && "text-red-400")}>{icon}</div>
      </CardHeader>
      <CardContent>
        <p className="font-mono text-3xl font-bold tabular-nums text-white">
          {value}
        </p>
        <p className="mt-1 text-xs text-[#52525b]">{sub}</p>
        {trend !== undefined && (
          <p
            className={cn(
              "mt-2 flex items-center gap-1 text-xs font-medium",
              trend >= 0 ? "text-green-400" : "text-red-400"
            )}
          >
            {trend >= 0 ? (
              <TrendingUp className="h-4 w-4" />
            ) : (
              <TrendingDown className="h-4 w-4" />
            )}
            {Math.abs(trend).toFixed(1)}%
          </p>
        )}
      </CardContent>
    </Card>
  );

  if (loading && !summary) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-2/3 rounded-xl" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Skeleton className="h-32 rounded-2xl" />
          <Skeleton className="h-32 rounded-2xl" />
          <Skeleton className="h-32 rounded-2xl" />
          <Skeleton className="h-32 rounded-2xl" />
        </div>
        <Skeleton className="h-72 rounded-2xl" />
      </div>
    );
  }

  const s = summary;

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
            {t("welcome")}, {firstName} 👋
          </h2>
          <p className="text-[#a1a1aa]">{t("subtitle")}</p>
        </div>
        <span className="inline-flex w-fit rounded-full border border-[#2a2a2a] bg-[#111] px-3 py-1 text-xs text-[#a1a1aa]">
          {dateLabel}
        </span>
      </div>

      {showCta && s && s.chamaCount === 0 && (
        <Card className="border-l-4 border-l-green-500 bg-gradient-to-r from-green-500/10 to-transparent">
          <CardContent className="flex flex-col gap-4 pt-6 md:flex-row md:items-center md:justify-between">
            <div className="flex gap-3">
              <Sparkles className="h-6 w-6 text-green-400" />
              <div>
                <p className="font-semibold">{t("ctaTitle")}</p>
                <p className="text-sm text-[#a1a1aa]">{t("ctaSub")}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button asChild>
                <Link href="/chamas/create" prefetch>{t("ctaButton")}</Link>
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Dismiss"
                onClick={() => {
                  setShowCta(false);
                  try {
                    localStorage.setItem("chamaconnect_dismiss_cta", "1");
                  } catch {
                    /* ignore */
                  }
                }}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stat(
          t("totalContributions"),
          s ? formatKES(s.totalContributions) : "—",
          `${period} • ${t("compared")}`,
          <Wallet className="h-5 w-5 text-green-400" />,
          s?.contributionsTrend
        )}
        {stat(
          t("incomeAnalysis"),
          s ? formatKES(s.income) : "—",
          `${period} • ${t("compared")}`,
          <TrendingUp className="h-5 w-5 text-green-400" />,
          s?.incomeTrend
        )}
        {stat(
          t("expenseAnalysis"),
          s ? formatKES(s.expenses) : "—",
          `${period} • ${t("compared")}`,
          <TrendingDown className="h-5 w-5 text-red-400" />,
          s?.expensesTrend,
          true
        )}
        {stat(
          t("activeLoans"),
          s ? String(s.activeLoans) : "—",
          s && s.overdueLoans > 0 ? "Overdue loans present" : "On track",
          <Banknote
            className={cn(
              "h-5 w-5",
              s && s.overdueLoans > 0 ? "text-red-400" : "text-green-400"
            )}
          />,
          undefined,
          Boolean(s && s.overdueLoans > 0)
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>{t("chartTitle")}</CardTitle>
          </CardHeader>
          <CardContent>
            {chart.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-3 py-12 text-center">
                <svg
                  viewBox="0 0 120 80"
                  className="h-24 w-32 text-[#52525b]"
                  aria-hidden
                >
                  <rect x="10" y="40" width="12" height="30" fill="currentColor" />
                  <rect x="30" y="25" width="12" height="45" fill="currentColor" />
                  <rect x="50" y="35" width="12" height="35" fill="currentColor" />
                  <text x="60" y="18" textAnchor="middle" fontSize="10">
                    ?
                  </text>
                </svg>
                <p className="text-sm text-[#a1a1aa]">{t("chartEmpty")}</p>
                <Button asChild variant="secondary">
                  <Link href="/chamas/create" prefetch>{t("addGroup")}</Link>
                </Button>
              </div>
            ) : (
              <div className="h-48 md:h-64">
                <AreaChartDemo data={chart} />
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>{t("goalsTitle")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {goals.length === 0 ? (
              <p className="text-sm text-[#a1a1aa]">{t("goalsEmpty")}</p>
            ) : (
              goals.map((g) => {
                const pct = Math.min(
                  100,
                  Math.round((g.currentAmount / g.targetAmount) * 100)
                );
                return (
                  <div key={g.id} className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-medium">{g.name}</p>
                      <p className="text-sm font-mono text-[#a1a1aa]">{pct}%</p>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#1a1a1a]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-green-600 to-green-400"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <p className="text-xs text-[#52525b]">
                      {formatKES(g.currentAmount)} / {formatKES(g.targetAmount)}
                    </p>
                  </div>
                );
              })
            )}
            <Button variant="ghost" className="w-full" asChild>
              <Link href="/dashboard">{t("addGoal")}</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>{t("activityTitle")}</CardTitle>
          <Button variant="ghost" asChild>
            <Link href="/transactions">{tc("viewAll")}</Link>
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {(activity.length === 0
            ? [
                {
                  id: "ac",
                  kind: "system" as const,
                  title: t("accountCreated"),
                  createdAt: new Date().toISOString(),
                },
              ]
            : activity
          ).map((a) => (
            <div
              key={a.id}
              className="flex items-start gap-4 border-b border-[#1a1a1a] pb-4 last:border-0 last:pb-0"
            >
              <span
                className={cn(
                  "mt-1 h-3 w-3 rounded-full",
                  a.kind === "contribution" && "bg-green-500",
                  a.kind === "loan" && "bg-blue-500",
                  a.kind === "expense" && "bg-red-500",
                  a.kind === "system" && "bg-zinc-500"
                )}
              />
              <div className="flex-1">
                <p className="font-semibold">{a.title}</p>
                {a.description ? (
                  <p className="text-sm text-[#52525b]">{a.description}</p>
                ) : null}
              </div>
              <div className="text-right">
                {a.amount !== undefined ? (
                  <p className="font-mono text-sm">{formatKES(a.amount)}</p>
                ) : null}
                <p className="text-xs text-[#52525b]">
                  {formatDistanceToNow(new Date(a.createdAt), {
                    addSuffix: true,
                    locale: dfLocale,
                  })}
                </p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            href: "/chamas/create",
            title: t("quickCreate"),
            icon: Users,
            color: "text-green-400",
          },
          {
            href: "/contributions/new",
            title: t("quickContrib"),
            icon: Wallet,
            color: "text-blue-400",
          },
          {
            href: "/loans/apply",
            title: t("quickLoan"),
            icon: Banknote,
            color: "text-amber-400",
          },
          {
            href: "/reports/new",
            title: t("quickReport"),
            icon: FileText,
            color: "text-purple-400",
          },
        ].map((x) => (
          <Link
            key={x.href}
            href={x.href}
            className="group flex cursor-pointer flex-col gap-2 rounded-2xl border border-[#2a2a2a] bg-[#111] p-5 transition-all hover:-translate-y-0.5 hover:bg-[#1a1a1a]"
          >
            <div
              className={cn(
                "w-fit rounded-xl p-3 bg-white/5 group-hover:bg-white/10",
                x.color
              )}
            >
              <x.icon className="h-6 w-6" />
            </div>
            <p className="font-semibold">{x.title}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
