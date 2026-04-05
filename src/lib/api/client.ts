const TOKEN_KEY = "chamaconnect_token";

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public body?: unknown
  ) {
    super(message);
    this.name = "ApiError";
  }
}

function getBaseUrl(): string {
  const url = process.env.NEXT_PUBLIC_API_URL;
  if (!url) return "";
  return url.replace(/\/$/, "");
}

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setStoredToken(token: string | null): void {
  if (typeof window === "undefined") return;
  try {
    if (token) {
      localStorage.setItem(TOKEN_KEY, token);
      document.cookie = `auth-token=${encodeURIComponent(token)}; path=/; max-age=31536000; SameSite=Lax`;
    } else {
      localStorage.removeItem(TOKEN_KEY);
      document.cookie = "auth-token=; path=/; max-age=0";
    }
  } catch {
    /* ignore */
  }
}

function redirectToLogin(): void {
  if (typeof window === "undefined") return;
  const path = window.location.pathname;
  if (path.includes("/login")) return;
  window.location.href = "/login";
}

export async function apiFetch<T>(
  path: string,
  init: RequestInit & { parseJson?: boolean } = {}
): Promise<T> {
  const base = getBaseUrl();
  const url = `${base}${path.startsWith("/") ? path : `/${path}`}`;
  const headers = new Headers(init.headers);
  const token = getStoredToken();
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }
  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  let res: Response;
  try {
    res = await fetch(url, { ...init, headers });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Network error";
    throw new ApiError(message, 0, e);
  }

  if (res.status === 401) {
    setStoredToken(null);
    redirectToLogin();
    throw new ApiError("Unauthorized", 401);
  }

  if (init.parseJson === false) {
    if (!res.ok) {
      throw new ApiError(res.statusText || "Request failed", res.status);
    }
    return undefined as T;
  }

  const contentType = res.headers.get("content-type") || "";
  const isJson = contentType.includes("application/json");

  if (!res.ok) {
    let body: unknown;
    try {
      body = isJson ? await res.json() : await res.text();
    } catch {
      body = undefined;
    }
    const msg =
      typeof body === "object" && body !== null && "message" in body
        ? String((body as { message?: string }).message)
        : res.statusText;
    throw new ApiError(msg || "Request failed", res.status, body);
  }

  if (res.status === 204) {
    return undefined as T;
  }

  if (!isJson) {
    return (await res.blob()) as T;
  }

  return (await res.json()) as T;
}
