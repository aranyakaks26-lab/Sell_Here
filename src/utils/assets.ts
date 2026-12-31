/**
 * Resolves relative asset paths cleanly with Vite's configured `base` path
 * so images work both locally and when hosted on GitHub Pages (/siara-store/).
 */
export function resolveAssetUrl(path: string): string {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
    return path;
  }
  const clean = path.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${clean}`;
}
