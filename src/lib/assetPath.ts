/**
 * Prepends `NEXT_PUBLIC_BASE_PATH` (e.g. `/igor-castro-portfolio` on GitHub Pages)
 * to public asset paths when configured; returns `path` unchanged locally.
 */
export function withBasePath(path: string): string {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
  if (!basePath) {
    return path;
  }

  const normalizedBase = basePath.endsWith('/')
    ? basePath.slice(0, -1)
    : basePath;
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${normalizedBase}${normalizedPath}`;
}
