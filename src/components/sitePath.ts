// Pages CMS stores paths including the GitHub Pages base. Avoid adding it twice.
export function sitePath(value?: string | null): string {
  const path = value?.trim() ?? '';
  if (!path) return '';
  if (/^https?:\/\//i.test(path)) return path;
  if (path.startsWith('#')) return path;
  if (path.startsWith('//') || /^[a-z][a-z0-9+.-]*:/i.test(path)) return '';
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const relative = '/' + path.replace(/^\/+/, '');
  if (relative === base || relative.startsWith(`${base}/`)) return relative;
  return `${base}${relative}`;
}
