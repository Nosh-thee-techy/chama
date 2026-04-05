"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TransactionsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Transactions</CardTitle>
      </CardHeader>
      <CardContent className="text-sm text-[#a1a1aa]">
        Full transaction ledger view will connect here.
      </CardContent>
    </Card>
  );
}
