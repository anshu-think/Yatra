/** Shown when Medusa is not configured or cannot be reached. Ordering stays off. */
export const DEMO_BANNER =
  "Preview: the shop is in demo mode, so ordering is turned off";

export function medusaConfig(): { url: string; key: string } | null {
  const url = process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL?.trim();
  const key = process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY?.trim();
  if (!url || !key) return null;
  return { url: url.replace(/\/$/, ""), key };
}

export type MedusaResult =
  | { ok: true; body: unknown }
  | { ok: false; demo: true }
  | { ok: false; demo: false; status: number };

/** No URL or key, or the host cannot be reached, is demo mode. An HTTP error is not. */
export async function medusaFetch(path: string, init?: RequestInit): Promise<MedusaResult> {
  const config = medusaConfig();
  if (!config) return { ok: false, demo: true };
  try {
    const response = await fetch(`${config.url}${path}`, {
      ...init,
      headers: {
        "content-type": "application/json",
        "x-publishable-api-key": config.key,
        ...(init?.headers ?? {}),
      },
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return { ok: false, demo: false, status: response.status };
    return { ok: true, body: await response.json() };
  } catch {
    return { ok: false, demo: true };
  }
}
