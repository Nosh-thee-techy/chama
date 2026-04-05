"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { listChamas } from "@/lib/api/chamas";
import type { Chama, ChamaStatus } from "@/lib/types";
import { formatKES } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export default function ChamasPage() {
  const t = useTranslations("chamas");
  const [items, setItems] = useState<Chama[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | ChamaStatus>("all");
  const [q, setQ] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await listChamas();
        if (!cancelled) setItems(data);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = items.filter((c) => {
    if (filter !== "all" && c.status !== filter) return false;
    if (q && !c.name.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-bold md:text-3xl">{t("title")}</h1>
          <p className="text-[#a1a1aa]">{t("subtitle")}</p>
        </div>
        <Button asChild className="w-full md:w-auto">
          <Link href="/chamas/create" prefetch>
            {t("create")}
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Groups", value: items.length },
          {
            label: "Total Value",
            value: formatKES(items.reduce((a, c) => a + (c.totalContributions ?? 0), 0)),
          },
          {
            label: "Total Contributions",
            value: formatKES(items.reduce((a, c) => a + (c.totalContributions ?? 0), 0)),
          },
          { label: "Active Loans", value: formatKES(0) },
        ].map((x) => (
          <Card key={x.label}>
            <CardHeader>
              <CardTitle className="text-sm text-[#a1a1aa]">{x.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-mono text-2xl font-bold">{loading ? "—" : x.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative max-w-md flex-1">
          <Input
            placeholder={t("search")}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="pl-10"
          />
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#52525b]">
            🔍
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {(["all", "active", "pending", "inactive"] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-semibold transition-all",
                filter === f
                  ? "bg-green-500 text-black"
                  : "bg-[#111] text-[#a1a1aa] hover:bg-white/5"
              )}
            >
              {f === "all"
                ? t("filters.all")
                : f === "active"
                  ? t("filters.active")
                  : f === "pending"
                    ? t("filters.pending")
                    : t("filters.inactive")}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="grid gap-4 md:grid-cols-2">
          <Skeleton className="h-48 rounded-2xl" />
          <Skeleton className="h-48 rounded-2xl" />
        </div>
      ) : filtered.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center gap-4 py-16 text-center">
            <div className="text-6xl">🤝</div>
            <h2 className="text-xl font-bold">{t("emptyTitle")}</h2>
            <p className="max-w-md text-sm text-[#a1a1aa]">{t("emptySub")}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild>
                <Link href="/chamas/create" prefetch>{t("create")}</Link>
              </Button>
              <Button asChild variant="secondary">
                <Link href="/chamas">{t("join")}</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((c) => (
            <Card
              key={c.id}
              className="hover:shadow-[0_0_0_1px_rgba(34,197,94,0.35)]"
            >
              <CardHeader className="flex flex-row items-start justify-between gap-2">
                <div>
                  <CardTitle className="text-lg">{c.name}</CardTitle>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <Badge variant="secondary">{c.type.replaceAll("_", " ")}</Badge>
                    <span
                      className={cn(
                        "h-2 w-2 rounded-full",
                        c.status === "active" && "bg-green-500",
                        c.status === "pending" && "bg-amber-400",
                        c.status === "inactive" && "bg-zinc-500"
                      )}
                    />
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-3 gap-2 text-xs text-[#a1a1aa]">
                  <div>
                    <p className="text-[#52525b]">Members</p>
                    <p className="font-mono text-white">{c.memberCount ?? "—"}</p>
                  </div>
                  <div>
                    <p className="text-[#52525b]">Contributions</p>
                    <p className="font-mono text-white">
                      {formatKES(c.totalContributions ?? 0)}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#52525b]">Next meet</p>
                    <p className="font-mono text-white text-[10px]">
                      {c.nextMeetingDate
                        ? new Date(c.nextMeetingDate).toDateString()
                        : "—"}
                    </p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span>{t("monthlyGoal")}</span>
                    <span className="font-mono">{c.monthlyProgress ?? 0}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#1a1a1a]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-green-600 to-green-400"
                      style={{ width: `${c.monthlyProgress ?? 0}%` }}
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" className="flex-1" asChild>
                    <Link href={`/chamas/${c.id}`}>{t("view")}</Link>
                  </Button>
                  <Button className="flex-1" asChild>
                    <Link href={`/chamas/${c.id}`}>{t("manage")}</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-base">{t("status")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-[#a1a1aa]">Active</span>
              <Badge>{items.filter((i) => i.status === "active").length}</Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-[#a1a1aa]">Pending</span>
              <Badge variant="warning">
                {items.filter((i) => i.status === "pending").length}
              </Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-[#a1a1aa]">Inactive</span>
              <Badge variant="secondary">
                {items.filter((i) => i.status === "inactive").length}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
