"use client";

export const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000").replace(/\/$/, "");

let cachedToken: { token: string; exp: number } | null = null;

function decodeExp(token: string): number {
  try {
    const payload = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
    return typeof payload.exp === "number" ? payload.exp * 1000 : Date.now() + 5 * 60 * 1000;
  } catch {
    return Date.now() + 5 * 60 * 1000;
  }
}

export async function getApiToken(force = false): Promise<string | null> {
  if (!force && cachedToken && cachedToken.exp > Date.now() + 30_000) return cachedToken.token;
  try {
    // NOTE: fetch the JWT endpoint directly. In better-auth 1.7 the
    // jwtClient() plugin exposes no getToken() action (only jwks()), and
    // calling authClient.jwt.getToken() hits a non-existent
    // /api/auth/jwt/get-token route (404). The real server endpoint is
    // GET /api/auth/token, authenticated by the session cookie.
    const res = await fetch("/api/auth/token", { credentials: "include" });
    if (!res.ok) return null;
    const data = await res.json().catch(() => null);
    const token: string | undefined = data?.token;
    if (token) cachedToken = { token, exp: decodeExp(token) };
    return token || null;
  } catch {
    return null;
  }
}

export function clearApiToken() {
  cachedToken = null;
}

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

interface ApiOptions extends Omit<RequestInit, "body"> {
  body?: unknown;
  /** Skip the Authorization header (public endpoints). */
  public?: boolean;
}

export async function apiFetch<T = any>(path: string, opts: ApiOptions = {}): Promise<T> {
  const { body, public: isPublic, headers, ...rest } = opts;
  const finalHeaders: Record<string, string> = { ...(headers as Record<string, string>) };
  if (!isPublic) {
    const token = await getApiToken();
    if (token) finalHeaders.Authorization = `Bearer ${token}`;
  }
  if (body !== undefined) finalHeaders["Content-Type"] = "application/json";

  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      ...rest,
      headers: finalHeaders,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError("Cannot reach the server. Please check your connection and try again.", 0);
  }

  const data = await res.json().catch(() => ({} as any));
  if (!res.ok) {
    if (res.status === 401) clearApiToken();
    throw new ApiError(data?.message || `Request failed (${res.status})`, res.status);
  }
  return data?.data ?? data;
}
