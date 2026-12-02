const FALLBACK_ORIGIN = "http://localhost:3000";

function parseOrigin(rawUrl: string | undefined): string | null {
  if (!rawUrl) return null;
  try {
    return new URL(rawUrl.trim()).origin;
  } catch {
    return null;
  }
}

/**
 * Resolves the canonical site origin, preferring APP_URL and falling back to Netlify URL env vars.
 */
export function getSiteOrigin(): string {
  return (
    parseOrigin(process.env.APP_URL) ??
    parseOrigin(process.env.URL) ??
    parseOrigin(process.env.DEPLOY_PRIME_URL) ??
    FALLBACK_ORIGIN
  );
}
