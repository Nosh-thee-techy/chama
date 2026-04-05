"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { applyLoan, listLoans, repayLoan } from "@/lib/api/loans";
import type { Loan } from "@/lib/types";
import { formatKES } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";

export default function LoansPage() {
  const t = useTranslations("loans");
  const [loans, setLoans] = useState<Loan[]>([]);
  const [loading, setLoading] = useState(true);
  const [applyOpen, setApplyOpen] = useState(false);
  const [repayOpen, setRepayOpen] = useState<string | null>(null);

  const refresh = async () => {
    const data = await listLoans();
    setLoans(data);
  };

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        await refresh();
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const totals = loans.reduce(
    (a, l) => ({
      borrowed: a.borrowed + l.amount,
      outstanding: a.outstanding + l.balance,
    }),
    { borrowed: 0, outstanding: 0 }
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-bold md:text-3xl">{t("title")}</h1>
          <p className="text-[#a1a1aa]">Track borrowing and repayments.</p>
        </div>
        <Dialog open={applyOpen} onOpenChange={setApplyOpen}>
          <DialogTrigger asChild>
            <Button className="w-full md:w-auto">{t("apply")}</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Apply for a loan</DialogTitle>
            </DialogHeader>
            <form
              className="space-y-3"
              onSubmit={async (e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                try {
                  await applyLoan({
                    chamaId: String(fd.get("chamaId") ?? "c1"),
                    amount: Number(fd.get("amount") ?? 0),
                    purpose: String(fd.get("purpose") ?? ""),
                    months: Number(fd.get("months") ?? 6),
                  });
                  toast.success("Application submitted");
                  setApplyOpen(false);
                  await refresh();
                } catch (err) {
                  toast.error(err instanceof Error ? err.message : "Failed");
                }
              }}
            >
              <div className="space-y-2">
                <Label htmlFor="chamaId">Chama ID</Label>
                <Input id="chamaId" name="chamaId" defaultValue="c1" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="amount">Amount (Ksh)</Label>
                <Input id="amount" name="amount" type="number" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="purpose">Purpose</Label>
                <Textarea id="purpose" name="purpose" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="months">Repayment period (months)</Label>
                <Input id="months" name="months" type="number" defaultValue={6} />
              </div>
              <Button type="submit" className="w-full">
                Submit
              </Button>
            </form>
          </DialogContent>
        </Dialog>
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
                <CardTitle className="text-sm text-[#a1a1aa]">Total Borrowed</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-mono text-2xl font-bold">
                  {formatKES(totals.borrowed)}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm text-[#a1a1aa]">Outstanding</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-mono text-2xl font-bold">
                  {formatKES(totals.outstanding)}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm text-[#a1a1aa]">
                  Monthly Repayments
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-mono text-2xl font-bold">{formatKES(0)}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm text-[#a1a1aa]">Loans Cleared</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-mono text-2xl font-bold">
                  {loans.filter((l) => l.status === "paid").length}
                </p>
              </CardContent>
            </Card>
          </>
        )}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Active loans</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {loans.map((l) => (
            <div
              key={l.id}
              className="rounded-2xl border border-[#2a2a2a] bg-[#111] p-4"
            >
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div>
                  <p className="font-semibold">{l.chamaName ?? "Chama"}</p>
                  <p className="text-sm text-[#a1a1aa]">{l.borrowerName ?? "Borrower"}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <Badge>{l.status}</Badge>
                    <span className="text-xs text-[#52525b]">
                      Due {l.dueDate ? new Date(l.dueDate).toDateString() : "—"}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-mono text-lg font-bold">{formatKES(l.amount)}</p>
                  <p className="text-xs text-[#a1a1aa]">
                    Balance {formatKES(l.balance)}
                  </p>
                  <div className="mt-2 h-2 w-40 overflow-hidden rounded-full bg-[#1a1a1a] md:ml-auto">
                    <div
                      className="h-full rounded-full bg-green-500"
                      style={{ width: `${l.repaymentProgress ?? 40}%` }}
                    />
                  </div>
                  <Button
                    size="sm"
                    className="mt-3"
                    onClick={() => setRepayOpen(l.id)}
                  >
                    {t("repay")}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Dialog open={repayOpen !== null} onOpenChange={(o) => !o && setRepayOpen(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Repay loan</DialogTitle>
          </DialogHeader>
          <form
            className="space-y-3"
            onSubmit={async (e) => {
              e.preventDefault();
              if (!repayOpen) return;
              const fd = new FormData(e.currentTarget);
              try {
                await repayLoan(repayOpen, {
                  amount: Number(fd.get("amount") ?? 0),
                });
                toast.success("Repayment recorded (demo)");
                setRepayOpen(null);
                await refresh();
              } catch (err) {
                toast.error(err instanceof Error ? err.message : "Failed");
              }
            }}
          >
            <div className="space-y-2">
              <Label htmlFor="amt">Amount</Label>
              <Input id="amt" name="amount" type="number" />
            </div>
            <p className="text-xs text-[#52525b]">
              M-Pesa confirmation flow will connect here.
            </p>
            <Button type="submit" className="w-full">
              Confirm
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
