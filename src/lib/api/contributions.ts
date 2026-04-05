import { apiFetch } from "./client";
import type { Contribution, ContributionSummary } from "@/lib/types";

export async function listContributions(): Promise<Contribution[]> {
  return apiFetch<Contribution[]>("/api/contributions");
}

export async function createContribution(
  body: Partial<Contribution>
): Promise<Contribution> {
  return apiFetch<Contribution>("/api/contributions", {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export async function contributionsSummary(): Promise<ContributionSummary> {
  return apiFetch<ContributionSummary>("/api/contributions/summary");
}

export async function contributionsByChama(
  chamaId: string
): Promise<Contribution[]> {
  return apiFetch<Contribution[]>(`/api/chamas/${chamaId}/contributions`);
}
