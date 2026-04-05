export type UserRole = "admin" | "member";

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatarUrl?: string;
  role: UserRole;
  createdAt?: string;
}

export type ChamaType = "table_banking" | "sacco" | "merry_go_round";
export type ChamaStatus = "active" | "pending" | "inactive";

export interface Chama {
  id: string;
  name: string;
  description?: string;
  type: ChamaType;
  status: ChamaStatus;
  logoUrl?: string;
  memberCount?: number;
  totalContributions?: number;
  nextMeetingDate?: string;
  monthlyGoal?: number;
  monthlyProgress?: number;
  createdAt?: string;
}

export interface Member {
  id: string;
  userId: string;
  chamaId: string;
  name: string;
  email?: string;
  phone?: string;
  avatarUrl?: string;
  role: UserRole;
  joinDate: string;
  totalContributed: number;
  status: "active" | "inactive";
}

export type ContributionStatus = "paid" | "pending" | "late" | "overdue";

export interface Contribution {
  id: string;
  chamaId: string;
  chamaName?: string;
  memberId?: string;
  memberName?: string;
  amount: number;
  date: string;
  status: ContributionStatus;
  paymentMethod?: string;
  receiptUrl?: string;
}

export interface ContributionSummary {
  totalContributed: number;
  thisMonth: number;
  onTimeRate: number;
  pendingCount: number;
}

export type LoanStatus =
  | "pending"
  | "active"
  | "overdue"
  | "paid"
  | "rejected";

export interface Loan {
  id: string;
  chamaId: string;
  chamaName?: string;
  borrowerId: string;
  borrowerName?: string;
  amount: number;
  balance: number;
  purpose?: string;
  issuedDate?: string;
  dueDate?: string;
  status: LoanStatus;
  repaymentProgress?: number;
  repaymentSchedule?: RepaymentScheduleItem[];
}

export interface RepaymentScheduleItem {
  dueDate: string;
  amount: number;
  paid: boolean;
}

export interface RepaymentRecord {
  id: string;
  loanId: string;
  amount: number;
  paidAt: string;
}

export interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  chamaId?: string;
}

export type ActivityKind =
  | "contribution"
  | "loan"
  | "expense"
  | "system"
  | "chama";

export interface ActivityItem {
  id: string;
  kind: ActivityKind;
  title: string;
  description?: string;
  amount?: number;
  createdAt: string;
  chamaId?: string;
}

export interface DashboardSummary {
  totalContributions: number;
  contributionsTrend: number;
  income: number;
  incomeTrend: number;
  expenses: number;
  expensesTrend: number;
  activeLoans: number;
  overdueLoans: number;
  chamaCount: number;
}

export interface ChartDataPoint {
  name: string;
  contributions: number;
  loans: number;
  expenses: number;
}

export interface ChamaStats {
  totalValue: number;
  monthContributions: number;
  activeLoans: number;
  members: number;
  chart?: ChartDataPoint[];
}

export interface Notification {
  id: string;
  title: string;
  body?: string;
  read: boolean;
  createdAt: string;
}

export type ReportType =
  | "contributions"
  | "loans"
  | "full_summary"
  | "member_activity";

export interface Report {
  id: string;
  name: string;
  chamaId?: string;
  chamaName?: string;
  type: ReportType;
  dateFrom?: string;
  dateTo?: string;
  generatedAt: string;
  fileSize?: string;
  format?: "pdf" | "csv";
}

export interface UserProfile extends User {
  country?: string;
  city?: string;
  nationalId?: string;
  emailVerified?: boolean;
  plan?: "free" | "pro" | "enterprise";
}

export interface ApiErrorBody {
  message?: string;
  code?: string;
  status?: number;
}
