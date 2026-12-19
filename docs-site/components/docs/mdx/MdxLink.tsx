import { withBasePath } from "@/lib/basePath";
import { resolveHref } from "@/lib/resolveHref";

export function MdxLink({
  href,
  children,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  if (href?.startsWith("/")) {
    const resolved = resolveHref(href);
    href = resolved.startsWith("/") ? withBasePath(resolved) : resolved;
  }

  return (
    <a href={href} {...props}>
      {children}
    </a>
  );
}
