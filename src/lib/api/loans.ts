import { apiFetch } from "./client";
import type { Loan, RepaymentRecord } from "@/lib/types";

export async function listLoans(): Promise<Loan[]> {
  return apiFetch<Loan[]>("/api/loans");
}

export async function applyLoan(body: Record<string, unknown>): Promise<Loan> {
  return apiFetch<Loan>("/api/loans/apply", {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export async function getLoan(id: string): Promise<Loan> {
  return apiFetch<Loan>(`/api/loans/${id}`);
}

export async function approveLoan(id: string): Promise<Loan> {
  return apiFetch<Loan>(`/api/loans/${id}/approve`, { method: "PUT" });
}

export async function rejectLoan(id: string): Promise<Loan> {
  return apiFetch<Loan>(`/api/loans/${id}/reject`, { method: "PUT" });
}

export async function repayLoan(
  id: string,
  body: { amount: number }
): Promise<RepaymentRecord> {
  return apiFetch<RepaymentRecord>(`/api/loans/${id}/repay`, {
    method: "POST",
    body: JSON.stringify(body),
  });
}
