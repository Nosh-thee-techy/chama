"use client";

import { Link } from "@/i18n/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function NewContributionPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Button variant="ghost" asChild>
        <Link href="/contributions">← Back</Link>
      </Button>
      <Card>
        <CardHeader>
          <CardTitle>Record contribution</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-[#a1a1aa]">
          Connect your backend to enable contribution recording. This panel will host
          the slide-over form for treasurers.
        </CardContent>
      </Card>
    </div>
  );
}
