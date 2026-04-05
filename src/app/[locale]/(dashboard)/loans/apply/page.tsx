"use client";

import { Link } from "@/i18n/navigation";
import { Card, CardContent } from "@/components/ui/card";

export default function ApplyLoanPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <Link href="/loans" className="text-sm text-green-400 hover:underline">
        ← Back to loans
      </Link>
      <Card>
        <CardContent className="py-10 text-sm text-[#a1a1aa]">
          Apply from the Loans page using the modal. This dedicated route can host the
          full application flow when your API is ready.
        </CardContent>
      </Card>
    </div>
  );
}
