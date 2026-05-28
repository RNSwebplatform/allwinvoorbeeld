import { Link, useRouterState, type LinkProps } from "@tanstack/react-router";

export function normalizePathname(path: string): string {
  const pathOnly = path.split("?")[0]?.split("#")[0] ?? path;
  if (!pathOnly || pathOnly === "/") return "/";
  return pathOnly.replace(/\/$/, "") || "/";
}

export function isActiveNavPath(href: string, pathname: string): boolean {
  return normalizePathname(href) === normalizePathname(pathname);
}

export function scrollToTop(): void {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function hrefFromTo(to: LinkProps["to"]): string {
  if (typeof to === "string") return to;
  if (typeof to === "object" && to !== null && "to" in to) {
    return String((to as { to: string }).to);
  }
  return "/";
}

type NavLinkProps = {
  to: LinkProps["to"];
  className?: string;
  children?: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  /** Called after click (e.g. close mobile menu). */
  onAfterClick?: () => void;
};


export function NavLink({ to, onClick, onAfterClick, ...props }: NavLinkProps) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const href = hrefFromTo(to);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isActiveNavPath(href, pathname)) {
      e.preventDefault();
      scrollToTop();
      onAfterClick?.();
      return;
    }
    onClick?.(e);
    onAfterClick?.();
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return <Link to={to as any} onClick={handleClick} {...(props as any)} />;

}
