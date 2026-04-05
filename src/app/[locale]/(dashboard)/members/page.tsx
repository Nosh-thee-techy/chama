"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function MembersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold md:text-3xl">Members</h1>
        <p className="text-[#a1a1aa]">Cross-chama directory (coming soon).</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Overview</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-[#a1a1aa]">
          Connect your backend to aggregate members across all groups you belong to.
        </CardContent>
      </Card>
    </div>
  );
}
