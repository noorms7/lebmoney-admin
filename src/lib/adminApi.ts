const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:3001";

// In a real build these come from the authenticated admin session, not a
// hardcoded constant — this stands in for that until real SSO is wired up
// (see lebmoney-api's README "Known simplifications").
const ADMIN_KEY = process.env.NEXT_PUBLIC_ADMIN_API_KEY ?? "dev-only-admin-key";
const ADMIN_EMAIL = "sarah@lebmoney.com";

export class AdminApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

export async function adminFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "x-admin-key": ADMIN_KEY,
    "x-admin-email": ADMIN_EMAIL,
    ...(options.headers as Record<string, string>),
  };

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, { ...options, headers, cache: "no-store" });
  } catch {
    throw new AdminApiError(0, "Couldn't reach the server — is lebmoney-api running?");
  }

  const body = await response.json().catch(() => null);
  if (!response.ok) {
    throw new AdminApiError(response.status, body?.message ?? "Something went wrong");
  }
  return body as T;
}
