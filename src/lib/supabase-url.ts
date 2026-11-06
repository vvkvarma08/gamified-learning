/**
 * Returns the bare Supabase project origin (https://<ref>.supabase.co).
 *
 * Defensively strips any trailing path segments like /rest/v1 or /auth/v1
 * that are sometimes accidentally pasted into .env.local, which would break
 * every /auth/v1/... request with "url path not found".
 */
export function getSupabaseUrl(): string | null {
  const raw = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!raw) return null;

  try {
    // Trim whitespace + strip trailing slash first
    let cleaned = raw.trim().replace(/\/+$/, '');

    // Strip common accidental path suffixes
    cleaned = cleaned
      .replace(/\/rest\/v1.*$/, '')
      .replace(/\/auth\/v1.*$/, '')
      .replace(/\/storage\/v1.*$/, '');

    // Validate it looks like a URL
    const parsed = new URL(cleaned);
    // Return only the origin (scheme + host + port), nothing else
    return parsed.origin;
  } catch {
    // If URL parsing fails fall back to raw trimmed value
    return raw.trim().replace(/\/+$/, '');
  }
}
