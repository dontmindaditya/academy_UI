import {
  NextRequest,
  NextResponse,
} from "next/server";

const IS_PRODUCTION =
  process.env.NODE_ENV === "production";

const STAFF_HOST =
  process.env.STAFF_HOST?.trim().toLowerCase() ||
  (IS_PRODUCTION ? "" : "localhost:3400");

const SITE_HOST =
  process.env.SITE_HOST?.trim().toLowerCase() || "";

const SINGLE_ACADEMY = Boolean(SITE_HOST);

const ACADEMY_HOSTS = (
  process.env.ACADEMY_HOSTS ??
  (IS_PRODUCTION ? "" : "demo.localhost:3400")
)
  .split(",")
  .map((host) => host.trim().toLowerCase())
  .filter(Boolean);

type HostType =
  | "staff"
  | "academy"
  | "unknown";

const STUDENT_PATHS = [
  "/",
  "/courses",
  "/learn",
  "/news",
  "/account",
  "/certificate",
  "/brand",
  "/cover",
  "/video",
  "/files",
  "/no-access",
];

const STAFF_PATHS = [
  "/a",
  "/academies",
  "/platform",
  "/security",
  "/invite",
  "/setup",
];

const WRITE_METHODS = new Set([
  "POST",
  "PUT",
  "PATCH",
  "DELETE",
]);

function matchesPath(
  pathname: string,
  path: string
): boolean {
  if (path === "/") {
    return pathname === "/";
  }

  return (
    pathname === path ||
    pathname.startsWith(`${path}/`)
  );
}

function matchesAnyPath(
  pathname: string,
  paths: string[]
): boolean {
  return paths.some((path) =>
    matchesPath(pathname, path)
  );
}

function normalizeHost(
  value: string | null
): string | null {
  if (!value) return null;

  const host = value.trim().toLowerCase();

  if (
    !host ||
    /[\s,/@\\?#]/.test(host)
  ) {
    return null;
  }

  try {
    const protocol = IS_PRODUCTION
      ? "https:"
      : "http:";

    const url = new URL(
      `${protocol}//${host}`
    );

    if (
      url.username ||
      url.password ||
      url.pathname !== "/" ||
      url.search ||
      url.hash
    ) {
      return null;
    }

    return url.host;
  } catch {
    return null;
  }
}

function resolveHost(
  host: string
): HostType {
  if (
    STAFF_HOST &&
    host === normalizeHost(STAFF_HOST)
  ) {
    return "staff";
  }

  if (SINGLE_ACADEMY) {
    return host === normalizeHost(SITE_HOST)
      ? "academy"
      : "unknown";
  }

  const knownAcademy = ACADEMY_HOSTS.some(
    (academyHost) =>
      normalizeHost(academyHost) === host
  );

  if (knownAcademy) {
    return "academy";
  }

  return "unknown";
}

function isPublicAsset(
  pathname: string
): boolean {
  return (
    matchesPath(pathname, "/_next/static") ||
    matchesPath(pathname, "/_next/image") ||
    matchesPath(pathname, "/_next/webpack-hmr") ||
    matchesPath(pathname, "/images") ||
    matchesPath(pathname, "/icons") ||
    matchesPath(pathname, "/fonts") ||
    (!IS_PRODUCTION && pathname === "/demo.mp4") ||
    pathname === "/favicon.ico" ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml"
  );
}

function isInfrastructureRoute(
  pathname: string
): boolean {
  return (
    pathname === "/api/health" ||
    pathname === "/api/domain-check"
  );
}

function isStripeWebhook(
  pathname: string
): boolean {
  return (
    pathname === "/api/stripe/platform" ||
    pathname === "/api/stripe/connect"
  );
}

function isProtectedMedia(
  pathname: string
): boolean {
  return (
    matchesPath(pathname, "/video") ||
    matchesPath(pathname, "/files") ||
    pathname === "/account/export" ||
    /^\/a\/[^/]+\/files\/[^/]+$/.test(pathname)
  );
}

function hasValidOrigin(
  request: NextRequest,
  host: string
): boolean {
  const origin = request.headers.get("origin");

  if (!origin || origin === "null") {
    return false;
  }

  try {
    const originUrl = new URL(origin);

    const expectedProtocol = IS_PRODUCTION
      ? "https:"
      : request.nextUrl.protocol;

    return (
      originUrl.host === host &&
      originUrl.protocol === expectedProtocol &&
      originUrl.origin === origin
    );
  } catch {
    return false;
  }
}

function applyResponseHeaders(
  response: NextResponse,
  pathname: string
): NextResponse {
  response.headers.set(
    "X-Content-Type-Options",
    "nosniff"
  );

  response.headers.set(
    "Referrer-Policy",
    "strict-origin-when-cross-origin"
  );

  if (
    isProtectedMedia(pathname) ||
    matchesPath(pathname, "/api/auth") ||
    matchesPath(pathname, "/account") ||
    matchesPath(pathname, "/learn") ||
    matchesPath(pathname, "/a") ||
    matchesPath(pathname, "/platform") ||
    matchesPath(pathname, "/security")
  ) {
    response.headers.set(
      "Cache-Control",
      "private, no-store, max-age=0"
    );
  }

  return response;
}

function notFound(): NextResponse {
  return new NextResponse("Not found", {
    status: 404,

    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

function forbidden(
  pathname: string
): NextResponse {
  const isUpload =
    /^\/a\/[^/]+\/(?:files|videos\/[^/]+)$/.test(
      pathname
    );

  return NextResponse.json(
    isUpload
      ? { error: "Upload origin refused." }
      : { message: "Request origin refused." },

    {
      status: 403,

      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  const host = normalizeHost(
    request.headers.get("host")
  );

  if (!host) {
    return notFound();
  }

  const hostType = resolveHost(host);

  if (hostType === "unknown") {
    return notFound();
  }

  /*
   * Internal academy routes are reached through
   * the host rewrite below.
   */

  if (
    matchesPath(pathname, "/site") ||
    /%2f|%5c/i.test(pathname)
  ) {
    return notFound();
  }

  /*
   * Next.js assets and locally hosted public files.
   */

  if (isPublicAsset(pathname)) {
    return NextResponse.next();
  }

  /*
   * Infrastructure endpoints.
   */

  if (isInfrastructureRoute(pathname)) {
    return NextResponse.next();
  }

  /*
   * Stripe sends server-to-server requests.
   * Its route handler verifies the Stripe signature.
   */

  if (isStripeWebhook(pathname)) {
    if (hostType !== "staff") {
      return notFound();
    }

    return NextResponse.next();
  }

  /*
   * Browser-origin validation for mutations,
   * including authentication and uploads.
   */

  if (
    WRITE_METHODS.has(request.method) &&
    !hasValidOrigin(request, host)
  ) {
    return forbidden(pathname);
  }

  /*
   * Authentication endpoints work on both hosts.
   * Session validation belongs to the auth backend.
   */

  if (matchesPath(pathname, "/api/auth")) {
    return applyResponseHeaders(
      NextResponse.next(),
      pathname
    );
  }

  /*
   * Staff host.
   */

  if (hostType === "staff") {
    if (pathname === "/") {
      const destination = request.nextUrl.clone();

      destination.pathname = "/academies";
      destination.search = "";

      return NextResponse.redirect(destination);
    }

    if (
      matchesAnyPath(pathname, STUDENT_PATHS)
    ) {
      return notFound();
    }

    if (
      SINGLE_ACADEMY &&
      (
        matchesPath(pathname, "/platform") ||
        matchesPath(pathname, "/academies/new")
      )
    ) {
      return notFound();
    }

    if (
      SINGLE_ACADEMY &&
      matchesPath(pathname, "/a") &&
      !matchesPath(pathname, "/a/academy")
    ) {
      return notFound();
    }

    return applyResponseHeaders(
      NextResponse.next(),
      pathname
    );
  }

  /*
   * Academy host.
   */

  if (hostType === "academy") {
    if (
      matchesAnyPath(pathname, STAFF_PATHS)
    ) {
      return notFound();
    }

    if (matchesPath(pathname, "/api")) {
      return notFound();
    }

    const destination = request.nextUrl.clone();

    destination.pathname =
      pathname === "/"
        ? "/site"
        : `/site${pathname}`;

    const response = NextResponse.rewrite(
      destination
    );

    return applyResponseHeaders(
      response,
      pathname
    );
  }

  return notFound();
}

export const config = {
  matcher: [
    "/:path*",
  ],
};