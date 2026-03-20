/**
 * Base URL for assets (from Vite base config).
 * Use assetUrl() so the same build works at domain root (Netlify) and in subdirectories (e.g. Hostinger).
 *
 * Note: When BASE_URL is set to an empty string, Vite will generate relative paths.
 * Relative asset paths break on nested routes (alt text appears when images 404).
 * This helper ensures we always return an absolute URL.
 */
export const baseUrl = import.meta.env.BASE_URL || '/'

export function assetUrl(path) {
  const p = path.startsWith('/') ? path.slice(1) : path

  // domain root case: "/assets/..."
  if (baseUrl === '/' || baseUrl === '') return `/${p}`

  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`
  const baseWithLeadingSlash = normalizedBase.startsWith('/') ? normalizedBase : `/${normalizedBase}`
  return `${baseWithLeadingSlash}${p}`
}
