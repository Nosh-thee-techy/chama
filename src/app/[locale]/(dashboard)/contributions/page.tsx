"use client";

import { useEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  contributionsSummary,
  listContributions,
} from "@/lib/api/contributions";
import type { Contribution, ContributionSummary } from "@/lib/types";
import { formatKES } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export default function ContributionsPage() {
  const t = useTranslations("contributions");
  const [summary, setSummary] = useState<ContributionSummary | null>(null);
  const [rows, setRows] = useState<Contribution[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [s, list] = await Promise.all([
          contributionsSummary(),
          listContributions(),
        ]);
        if (!cancelled) {
          setSummary(s);
          setRows(list);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const chart = useMemo(() => {
    const map = new Map<string, number>();
    for (const r of rows) {
      const k = r.chamaName ?? "Chama";
      map.set(k, (map.get(k) ?? 0) + r.amount);
    }
    return Array.from(map.entries()).map(([name, total]) => ({ name, total }));
  }, [rows]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-bold md:text-3xl">{t("title")}</h1>
          <p className="text-[#a1a1aa]">{t("subtitle")}</p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Button asChild className="w-full sm:w-auto">
            <Link href="/contributions/new">{t("record")}</Link>
          </Button>
          <Button variant="secondary" className="w-full sm:w-auto">
            {t("exportCsv")}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {loading ? (
          <>
            <Skeleton className="h-28 rounded-2xl" />
            <Skeleton className="h-28 rounded-2xl" />
            <Skeleton className="h-28 rounded-2xl" />
            <Skeleton className="h-28 rounded-2xl" />
          </>
        ) : (
          <>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm text-[#a1a1aa]">
                  Total Contributed
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-mono text-2xl font-bold">
                  {formatKES(summary?.totalContributed ?? 0)}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm text-[#a1a1aa]">This Month</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-mono text-2xl font-bold">
                  {formatKES(summary?.thisMonth ?? 0)}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm text-[#a1a1aa]">On-Time Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-mono text-2xl font-bold">
                  {summary?.onTimeRate ?? 0}%
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm text-[#a1a1aa]">Pending</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-mono text-2xl font-bold">
                  {summary?.pendingCount ?? 0}
                </p>
              </CardContent>
            </Card>
          </>
        )}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Monthly trend</CardTitle>
        </CardHeader>
        <CardContent className="h-56">
          {chart.length === 0 ? (
            <p className="text-sm text-[#a1a1aa]">{t("empty")}</p>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chart}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                <XAxis dataKey="name" stroke="#52525b" />
                <YAxis stroke="#52525b" />
                <Tooltip
                  contentStyle={{
                    background: "#111",
                    border: "1px solid #2a2a2a",
                    borderRadius: 12,
                  }}
                />
                <Bar dataKey="total" fill="#22c55e" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>All contributions</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          {rows.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-12 text-center">
              <div className="text-5xl">📒</div>
              <p className="text-[#a1a1aa]">{t("empty")}</p>
              <Button asChild>
                <Link href="/contributions/new">{t("record")}</Link>
              </Button>
            </div>
          ) : (
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="text-[#a1a1aa]">
                <tr>
                  <th className="p-2">Chama</th>
                  <th className="p-2">Amount</th>
                  <th className="p-2">Date</th>
                  <th className="p-2">Status</th>
                  <th className="p-2">Method</th>
                  <th className="p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} className="border-t border-[#1a1a1a]">
                    <td className="p-2">{r.chamaName ?? "—"}</td>
                    <td className="p-2 font-mono">{formatKES(r.amount)}</td>
                    <td className="p-2">{new Date(r.date).toDateString()}</td>
                    <td className="p-2">
                      <Badge
                        variant={
                          r.status === "paid"
                            ? "default"
                            : r.status === "pending"
                              ? "warning"
                              : "danger"
                        }
                      >
                        {r.status}
                      </Badge>
                    </td>
                    <td className="p-2">{r.paymentMethod ?? "—"}</td>
                    <td className="p-2">
                      <Button size="sm" variant="ghost">
                        View
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
