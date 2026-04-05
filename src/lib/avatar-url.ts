import type { User } from "@/lib/types";

const DICEBEAR_BASE =
  "https://api.dicebear.com/7.x/notionists/svg";

/**
 * Deterministic “cool” avatar per user (DiceBear), unless a custom URL is set.
 */
export function avatarUrlForUser(user: {
  id: string;
  email?: string;
  avatarUrl?: string;
}): string {
  if (user.avatarUrl?.startsWith("http")) return user.avatarUrl;
  const seed = encodeURIComponent(`${user.id}:${user.email ?? ""}`);
  return `${DICEBEAR_BASE}?seed=${seed}&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf,e8dcc4`;
}

export function avatarUrlForSeed(seed: string): string {
  const s = encodeURIComponent(seed);
  return `${DICEBEAR_BASE}?seed=${s}&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf,e8dcc4`;
}
