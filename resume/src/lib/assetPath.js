/**
 * Base URL for assets (from Vite base config).
 * Use assetUrl() so the same build works at domain root (Netlify) and in subdirectories (e.g. Hostinger).
 */
export const baseUrl = import.meta.env.BASE_URL;

export function assetUrl(path) {
  const p = path.startsWith('/') ? path.slice(1) : path;
  return baseUrl + p;
}
