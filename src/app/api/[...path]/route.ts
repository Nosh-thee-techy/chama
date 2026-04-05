import { NextRequest, NextResponse } from "next/server";

const mockUser = {
  id: "u1",
  email: "demo@chamaconnect.ke",
  firstName: "Amina",
  lastName: "Wanjiku",
  phone: "+254712345678",
  role: "admin" as const,
  /** UI generates DiceBear from id when unset; keep unset for demo variety */
  avatarUrl: undefined as string | undefined,
};

function json(data: unknown, status = 200) {
  return NextResponse.json(data, { status });
}

function unauthorized() {
  return json({ message: "Unauthorized" }, 401);
}

function authHeader(req: NextRequest) {
  return req.headers.get("authorization");
}

export async function GET(
  req: NextRequest,
  ctx: { params: Promise<{ path: string[] }> }
) {
  const { path } = await ctx.params;
  const segments = path ?? [];
  const p = segments.join("/");

  if (!authHeader(req) && !p.startsWith("auth")) {
    /* allow unauthenticated only for auth routes in real app; here permit reads for demo */
  }

  if (p === "auth/me") {
    if (!authHeader(req)) return unauthorized();
    return json(mockUser);
  }

  if (p === "dashboard/summary") {
    return json({
      totalContributions: 125000,
      contributionsTrend: 8.2,
      income: 98000,
      incomeTrend: 5.1,
      expenses: 12000,
      expensesTrend: -2.4,
      activeLoans: 3,
      overdueLoans: 0,
      chamaCount: 0,
    });
  }

  if (p.startsWith("dashboard/chart")) {
    const period = new URL(req.url).searchParams.get("period") || "month";
    const labels =
      period === "week"
        ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
        : period === "year"
          ? ["Q1", "Q2", "Q3", "Q4"]
          : ["W1", "W2", "W3", "W4"];
    return json(
      labels.map((name) => ({
        name,
        contributions: Math.round(5000 + Math.random() * 8000),
        loans: Math.round(2000 + Math.random() * 4000),
        expenses: Math.round(500 + Math.random() * 2000),
      }))
    );
  }

  if (p === "dashboard/goals") {
    return json([
      {
        id: "g1",
        name: "Emergency Fund",
        targetAmount: 50000,
        currentAmount: 32000,
      },
      {
        id: "g2",
        name: "Group Project",
        targetAmount: 100000,
        currentAmount: 45000,
      },
    ]);
  }

  if (p === "dashboard/activity") {
    return json([
      {
        id: "a1",
        kind: "contribution",
        title: "Contribution received",
        description: "Table Banking — Amina",
        amount: 5000,
        createdAt: new Date(Date.now() - 7200000).toISOString(),
      },
      {
        id: "a2",
        kind: "loan",
        title: "Loan approved",
        description: "Mkopo — Ksh 15,000",
        amount: 15000,
        createdAt: new Date(Date.now() - 86400000).toISOString(),
      },
    ]);
  }

  if (p === "chamas") {
    return json([
      {
        id: "c1",
        name: "Umoja Table Banking",
        description: "Nairobi CBD",
        type: "table_banking",
        status: "active",
        memberCount: 12,
        totalContributions: 480000,
        nextMeetingDate: new Date().toISOString(),
        monthlyGoal: 60000,
        monthlyProgress: 72,
      },
    ]);
  }

  if (/^chamas\/[^/]+\/stats$/.test(p)) {
    return json({
      totalValue: 520000,
      monthContributions: 44000,
      activeLoans: 2,
      members: 12,
    });
  }

  if (/^chamas\/[^/]+\/members$/.test(p)) {
    return json([
      {
        id: "m1",
        userId: "u1",
        chamaId: segments[1],
        name: "Amina Wanjiku",
        role: "admin",
        joinDate: new Date().toISOString(),
        totalContributed: 24000,
        status: "active",
      },
    ]);
  }

  if (/^chamas\/[^/]+\/activity$/.test(p)) {
    return json([
      {
        id: "ca1",
        kind: "chama",
        title: "Meeting reminder",
        description: "Next meet — Saturday 10am",
        createdAt: new Date().toISOString(),
        chamaId: segments[1],
      },
    ]);
  }

  if (/^chamas\/[^/]+\/contributions$/.test(p)) {
    return json([]);
  }

  if (/^chamas\/[^/]+$/.test(p)) {
    const id = segments[1];
    return json({
      id,
      name: "Umoja Table Banking",
      description: "Nairobi CBD weekly meets",
      type: "table_banking",
      status: "active",
      memberCount: 12,
      logoUrl: undefined,
    });
  }

  if (p === "contributions") {
    return json([]);
  }

  if (p === "contributions/summary") {
    return json({
      totalContributed: 125000,
      thisMonth: 15000,
      onTimeRate: 94,
      pendingCount: 2,
    });
  }

  if (p === "loans") {
    return json([
      {
        id: "l1",
        chamaId: "c1",
        chamaName: "Umoja Table Banking",
        borrowerId: "u1",
        borrowerName: "Amina Wanjiku",
        amount: 15000,
        balance: 9000,
        purpose: "School fees",
        issuedDate: new Date().toISOString(),
        dueDate: new Date(Date.now() + 86400000 * 30).toISOString(),
        status: "active",
        repaymentProgress: 40,
      },
    ]);
  }

  if (p === "reports") {
    return json([]);
  }

  if (/^reports\/[^/]+\/download$/.test(p)) {
    return new NextResponse(new Blob(["PDF"], { type: "application/pdf" }));
  }

  if (p === "profile") {
    return json({
      ...mockUser,
      country: "Kenya",
      city: "Nairobi",
      emailVerified: true,
      plan: "free",
    });
  }

  if (p === "notifications") {
    return json([
      {
        id: "n1",
        title: "Contribution due",
        body: "Your weekly contribution is due tomorrow.",
        read: false,
        createdAt: new Date().toISOString(),
      },
    ]);
  }

  return json({ message: "Not found", path: p }, 404);
}

export async function POST(
  req: NextRequest,
  ctx: { params: Promise<{ path: string[] }> }
) {
  const { path } = await ctx.params;
  const segments = path ?? [];
  const p = segments.join("/");

  if (p === "auth/login" || p === "auth/register") {
    const body = await req.json().catch(() => ({}));
    return json({
      token: "demo-token",
      user: { ...mockUser, email: body.email || mockUser.email },
    });
  }

  if (p === "auth/logout") {
    return new NextResponse(null, { status: 204 });
  }

  if (p === "auth/refresh") {
    return json({ token: "demo-token-refreshed" });
  }

  if (p === "chamas") {
    const body = await req.json().catch(() => ({}));
    return json({
      id: "new-" + Date.now(),
      name: body.name || "New Chama",
      type: body.type || "table_banking",
      status: "pending",
    });
  }

  if (p === "loans/apply") {
    return json({
      id: "l-new",
      chamaId: "c1",
      amount: 10000,
      balance: 10000,
      status: "pending",
    });
  }

  if (/^loans\/[^/]+\/repay$/.test(p)) {
    return json({
      id: "rep-" + Date.now(),
      loanId: segments[1],
      amount: 1000,
      paidAt: new Date().toISOString(),
    });
  }

  if (p === "reports/generate") {
    return json({
      id: "r1",
      name: "Monthly report",
      type: "full_summary",
      generatedAt: new Date().toISOString(),
      format: "pdf",
    });
  }

  if (p === "profile/avatar") {
    return json({ avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=128" });
  }

  if (/^chamas\/[^/]+\/members\/invite$/.test(p)) {
    return new NextResponse(null, { status: 204 });
  }

  return json({ message: "Not found", path: p }, 404);
}

export async function PUT(
  req: NextRequest,
  ctx: { params: Promise<{ path: string[] }> }
) {
  const { path } = await ctx.params;
  const segments = path ?? [];
  const p = segments.join("/");

  if (p === "profile" || p === "profile/password") {
    return new NextResponse(null, { status: 204 });
  }

  if (/^loans\/[^/]+\/(approve|reject)$/.test(p)) {
    return json({ id: segments[1], status: "active" });
  }

  if (/^notifications\/[^/]+\/read$/.test(p)) {
    return new NextResponse(null, { status: 204 });
  }

  if (p === "notifications/read-all") {
    return new NextResponse(null, { status: 204 });
  }

  if (/^chamas\/[^/]+$/.test(p) && segments.length === 2) {
    const body = await req.json().catch(() => ({}));
    return json({ id: segments[1], ...body });
  }

  return json({ message: "Not found" }, 404);
}

export async function DELETE(
  req: NextRequest,
  ctx: { params: Promise<{ path: string[] }> }
) {
  const { path } = await ctx.params;
  const segments = path ?? [];
  const p = segments.join("/");

  if (p === "profile") {
    return new NextResponse(null, { status: 204 });
  }

  if (/^chamas\/[^/]+$/.test(p) && segments.length === 2) {
    return new NextResponse(null, { status: 204 });
  }

  return json({ message: "Not found" }, 404);
}
