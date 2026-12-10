import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";

export type RouteMatch =
  | { page: "home" }
  | { page: "services-index" }
  | { page: "service"; slug: string }
  | { page: "about" }
  | { page: "blog-index" }
  | { page: "blog-post"; slug: string }
  | { page: "contact" };

interface RouterContextValue {
  pathname: string;
  searchParams: URLSearchParams;
  route: RouteMatch;
  routeKey: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

const BASE_PREFIX = (import.meta.env.BASE_URL || "/").replace(/\/+$/, "");

function stripBasePath(rawPath: string): string {
  const clean = rawPath.split("?")[0]?.split("#")[0] || "/";
  if (BASE_PREFIX && (clean === BASE_PREFIX || clean.startsWith(`${BASE_PREFIX}/`))) {
    return clean.slice(BASE_PREFIX.length) || "/";
  }
  return clean;
}

function withBasePath(appPath: string): string {
  const normalized = normalizePathname(appPath);
  if (!BASE_PREFIX) return normalized;
  return normalized === "/" ? `${BASE_PREFIX}/` : `${BASE_PREFIX}${normalized}`;
}

function normalizePathname(rawPath: string): string {
  const clean = rawPath.split("?")[0]?.split("#")[0] || "/";
  if (clean === "/") return "/";
  return clean.replace(/\/+$/, "") || "/";
}

export function matchRoute(pathname: string): RouteMatch {
  const normalized = normalizePathname(pathname);

  if (normalized === "/") {
    return { page: "home" };
  }
  if (normalized === "/services") {
    return { page: "services-index" };
  }
  if (normalized.startsWith("/services/")) {
    const slug = decodeURIComponent(normalized.slice("/services/".length));
    if (slug) return { page: "service", slug };
    return { page: "services-index" };
  }
  if (normalized === "/about") {
    return { page: "about" };
  }
  if (normalized === "/blog") {
    return { page: "blog-index" };
  }
  if (normalized.startsWith("/blog/")) {
    const slug = decodeURIComponent(normalized.slice("/blog/".length));
    if (slug) return { page: "blog-post", slug };
    return { page: "blog-index" };
  }
  if (normalized === "/contact") {
    return { page: "contact" };
  }

  return { page: "home" };
}

function readLocation() {
  if (typeof window === "undefined") {
    return { pathname: "/", search: "" };
  }
  return {
    pathname: normalizePathname(stripBasePath(window.location.pathname)),
    search: window.location.search || "",
  };
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [location, setLocation] = useState(readLocation);

  useEffect(() => {
    const onPopState = () => {
      setLocation(readLocation());
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    const [rawPath, rawSearch] = to.split("?");
    const [cleanPath, hashPart] = (rawPath || "/").split("#");
    const nextPath = normalizePathname(cleanPath || "/");
    const nextSearch = rawSearch ? `?${rawSearch.split("#")[0]}` : "";
    const nextUrl = `${withBasePath(nextPath)}${nextSearch}${hashPart ? `#${hashPart}` : ""}`;

    try {
      window.history.pushState({}, "", nextUrl);
    } catch {
      // Fallback for restricted iframe origins
    }

    setLocation({ pathname: nextPath, search: nextSearch });

    if (hashPart) {
      requestAnimationFrame(() => {
        const el = document.getElementById(hashPart);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        } else {
          window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, []);

  const value = useMemo<RouterContextValue>(() => {
    const route = matchRoute(location.pathname);
    const searchParams = new URLSearchParams(location.search);
    const routeKey =
      route.page === "service"
        ? `service:${route.slug}`
        : route.page === "blog-post"
          ? `blog:${route.slug}`
          : route.page;

    return {
      pathname: location.pathname,
      searchParams,
      route,
      routeKey,
      navigate,
    };
  }, [location, navigate]);

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error("useRouter must be used within a RouterProvider");
  }
  return ctx;
}

interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

export function Link({ to, onClick, target, children, ...rest }: LinkProps) {
  const { navigate } = useRouter();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      target === "_blank" ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      to.startsWith("http") ||
      to.startsWith("mailto:") ||
      to.startsWith("tel:")
    ) {
      return;
    }
    event.preventDefault();
    navigate(to);
  };

  return (
    <a href={to.startsWith("/") ? withBasePath(to) : to} onClick={handleClick} target={target} {...rest}>
      {children}
    </a>
  );
}

export default RouterProvider;
