"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function HelpPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Help</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 text-sm text-[#a1a1aa]">
        <p>Email: hello@chamaconnect.ke</p>
        <p>Phone: +254-718-540-760</p>
      </CardContent>
    </Card>
  );
}
