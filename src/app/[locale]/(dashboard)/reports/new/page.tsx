"use client";

import { Link } from "@/i18n/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function NewReportPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link href="/reports" className="text-sm text-green-400 hover:underline">
        ← Back to reports
      </Link>
      <Card>
        <CardHeader>
          <CardTitle>Generate report</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-[#a1a1aa]">
          Use the Reports page modal for now. This route is reserved for the full
          generator wizard (period, chama, format).
        </CardContent>
      </Card>
    </div>
  );
}
