"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AnalyticsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Analytics</CardTitle>
      </CardHeader>
      <CardContent className="text-sm text-[#a1a1aa]">
        Deeper analytics modules will land here (cohorts, defaults, forecasts).
      </CardContent>
    </Card>
  );
}
