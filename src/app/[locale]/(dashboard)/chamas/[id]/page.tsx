"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  getChama,
  getChamaActivity,
  getChamaStats,
  getMembers,
} from "@/lib/api/chamas";
import type { ActivityItem, Chama, ChamaStats, Member } from "@/lib/types";
import { formatKES } from "@/lib/format";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export default function ChamaDetailPage() {
  const params = useParams();
  const id = String(params.id);
  const [chama, setChama] = useState<Chama | null>(null);
  const [stats, setStats] = useState<ChamaStats | null>(null);
  const [members, setMembers] = useState<Member[]>([]);
  const [activity, setActivity] = useState<ActivityItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [c, s, m, a] = await Promise.all([
          getChama(id),
          getChamaStats(id),
          getMembers(id),
          getChamaActivity(id),
        ]);
        if (!cancelled) {
          setChama(c);
          setStats(s);
          setMembers(m);
          setActivity(a);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading || !chama) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-16 w-full rounded-2xl" />
        <Skeleton className="h-10 w-full rounded-xl" />
        <Skeleton className="h-64 rounded-2xl" />
      </div>
    );
  }

  const initials = chama.name.slice(0, 2).toUpperCase();
  const chartData =
    stats?.chart?.length ? stats.chart : [{ name: "W1", contributions: 4000, loans: 1000, expenses: 500 }];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="flex items-start gap-4">
          <Avatar className="h-16 w-16 rounded-2xl">
            <AvatarFallback className="rounded-2xl text-lg">{initials}</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-2xl font-bold md:text-3xl">{chama.name}</h1>
            <div className="mt-2 flex flex-wrap gap-2">
              <Badge variant="secondary">{chama.type.replaceAll("_", " ")}</Badge>
              <Badge>{chama.status}</Badge>
              <Badge variant="outline">{chama.memberCount ?? members.length} members</Badge>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary">Edit</Button>
          <Button variant="ghost">Leave Group</Button>
        </div>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="w-full flex-wrap justify-start overflow-x-auto">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="members">Members</TabsTrigger>
          <TabsTrigger value="contributions">Contributions</TabsTrigger>
          <TabsTrigger value="loans">Loans</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Total Value", value: formatKES(stats?.totalValue ?? 0) },
              {
                label: "This Month",
                value: formatKES(stats?.monthContributions ?? 0),
              },
              { label: "Active Loans", value: String(stats?.activeLoans ?? 0) },
              { label: "Members", value: String(stats?.members ?? members.length) },
            ].map((x) => (
              <Card key={x.label}>
                <CardHeader>
                  <CardTitle className="text-sm text-[#a1a1aa]">{x.label}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-mono text-2xl font-bold">{x.value}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Monthly activity</CardTitle>
            </CardHeader>
            <CardContent className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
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
                  <Area
                    type="monotone"
                    dataKey="contributions"
                    stroke="#22c55e"
                    fill="rgba(34,197,94,0.2)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {activity.map((a) => (
                <div key={a.id} className="flex justify-between gap-4 text-sm">
                  <div>
                    <p className="font-semibold">{a.title}</p>
                    <p className="text-[#52525b]">{a.description}</p>
                  </div>
                  <p className="text-xs text-[#52525b]">
                    {new Date(a.createdAt).toLocaleString()}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="members">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Members</CardTitle>
              <Button>Invite Member</Button>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              {members.map((m) => (
                <div
                  key={m.id}
                  className="flex items-center justify-between rounded-xl border border-[#2a2a2a] p-4"
                >
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback>
                        {m.name.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{m.name}</p>
                      <p className="text-xs text-[#52525b]">{m.role}</p>
                    </div>
                  </div>
                  <div className="text-right text-sm">
                    <p className="font-mono">{formatKES(m.totalContributed)}</p>
                    <Button variant="ghost" size="sm" className="text-red-400">
                      Remove
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contributions">
          <Card>
            <CardHeader>
              <CardTitle>Contributions</CardTitle>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="text-[#a1a1aa]">
                  <tr>
                    <th className="p-2">Member</th>
                    <th className="p-2">Amount</th>
                    <th className="p-2">Date</th>
                    <th className="p-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-[#1a1a1a]">
                    <td className="p-2">Amina</td>
                    <td className="p-2 font-mono">{formatKES(5000)}</td>
                    <td className="p-2">Today</td>
                    <td className="p-2">
                      <Badge>Paid</Badge>
                    </td>
                  </tr>
                </tbody>
              </table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="loans">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Loans</CardTitle>
              <Button>Apply</Button>
            </CardHeader>
            <CardContent className="text-sm text-[#a1a1aa]">
              Loan applications and schedules will appear here.
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports">
          <Card>
            <CardHeader>
              <CardTitle>Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <Button>Generate Report</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings">
          <Card>
            <CardHeader>
              <CardTitle>Settings</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-[#a1a1aa]">
              Admin settings for this chama.
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
