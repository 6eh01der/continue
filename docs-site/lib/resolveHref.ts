const RTD_ORIGIN = "https://continue.readthedocs.io";
const BLOG_URL = "https://github.com/6eh01der/continue/discussions";

/**
 * Resolve internal paths for Next.js <Link> components.
 * Next.js automatically prepends `basePath` (/en/latest on Read the Docs),
 * so relative paths returned here MUST start from `/` without `/en/latest`.
 */
export function resolveHref(path: string): string {
  // Внешние ссылки: заменяем старый домен на continue.readthedocs.io
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path.replace(/^https?:\/\/(www\.)?continue\.dev/, RTD_ORIGIN);
  }

  // Блог перенаправляем в GitHub Discussions
  if (path.startsWith("/blog")) {
    return BLOG_URL;
  }

  // /login и старый /docs ведут на корень документации (Next.js добавит /en/latest)
  if (path === "/" || path === "/login" || path === "/docs") {
    return "/";
  }

  // Убираем префикс /docs/ (например, из SidebarItem: resolve(`/docs/${item}`))
  let normalized = path;
  if (normalized.startsWith("/docs/")) {
    normalized = normalized.slice(5);
  }

  // Убираем захардкоженный /en/latest (например, из /en/latest/about-us в docs.json),
  // чтобы Next.js <Link> не продублировал basePath
  if (normalized === "/en/latest") {
    return "/";
  }
  if (normalized.startsWith("/en/latest/")) {
    normalized = normalized.slice("/en/latest".length);
  }

  return normalized.startsWith("/") ? normalized : `/${normalized}`;
}
