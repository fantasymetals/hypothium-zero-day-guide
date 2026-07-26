/**
 * Base-aware URL helpers.
 *
 * The site is built for a GitHub Pages project path, so no
 * template may hard-code a root-relative link. Everything internal goes
 * through `withBase`, and `isCurrent` compares canonical paths so the nav
 * marks exactly one item, never a prefix match where "/" wins everywhere.
 */

const RAW_BASE: string =
  typeof import.meta.env?.BASE_URL === 'string' ? import.meta.env.BASE_URL : '/';

/** Base with no trailing slash: empty for a root site, a path otherwise. */
const BASE = RAW_BASE.replace(/\/+$/, '');

/** Prefix a site-internal path with the configured base. */
export function withBase(path: string): string {
  const suffix = path.startsWith('/') ? path : `/${path}`;
  return `${BASE}${suffix}`;
}

/** Strip the base and any trailing slash so two paths compare cleanly. */
export function canonicalPath(path: string): string {
  let out = path;
  if (BASE !== '' && out.startsWith(BASE)) out = out.slice(BASE.length);
  out = out.replace(/\/+$/, '');
  return out === '' ? '/' : out;
}

/** True only for an exact page match, never for a prefix. */
export function isCurrent(itemPath: string, currentPath: string): boolean {
  return canonicalPath(itemPath) === canonicalPath(currentPath);
}

/** Absolute canonical URL for `<link rel="canonical">` and metadata. */
export function canonicalUrl(path: string, site: string): string {
  const origin = site.replace(/\/+$/, '');
  return `${origin}${withBase(path)}`;
}
