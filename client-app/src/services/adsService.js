// Base URL is empty in dev (Vite proxy handles /api/* → localhost:8080).
// Set VITE_API_BASE_URL in .env.local for a non-proxied target.
const API_BASE = import.meta.env.VITE_API_BASE_URL ?? '';

/**
 * Resolve ad placements for a given page context.
 *
 * @param {{ pageType: string, section: string, placements: string[] }} params
 * @returns {Promise<Record<string, object>>} ads indexed by placementKey
 */
export async function resolveAds({ pageType, section, placements }) {
  const response = await fetch(`${API_BASE}/api/ads/resolve`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ pageType, section, placements }),
  });

  if (!response.ok) {
    throw new Error(`Ad resolution failed (HTTP ${response.status})`);
  }

  const data = await response.json();

  // Index by placementKey so consumers do adsByKey['home_top_banner'] instead of array.find()
  return Object.fromEntries(data.ads.map((ad) => [ad.placementKey, ad]));
}
