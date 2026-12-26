/**
 * Resolves static files in public/ relative to Vite's configured base URL,
 * ensuring assets load properly on both root domains (Vercel/Netlify) and
 * subpath deployments (GitHub Pages).
 */
export function publicAsset(relativePath: string): string {
  const normalized = relativePath.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${normalized}`;
}
