/**
 * TEMPORARY ADAPTER STUB
 * Replace this file with the real backend implementation from your backend repository.
 * See docs/ui-handoff.md and docs/openapi.json for the production contract.
 *
 * Dev-only mock sign-in is strictly gated behind:
 *   NODE_ENV !== "production" && DEV_MOCK_AUTH === "true"
 * Test credentials (local UI preview only): testing@gmail.com / 12345678
 */
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  role?: "owner" | "admin" | "instructor" | "support" | "student";
  emailVerified?: boolean;
  twoFactorEnabled?: boolean;
  isPlatformAdmin?: boolean;
}

export const DEV_SESSION_COOKIE = "scholaroak_dev_session";
const DEV_TEST_EMAIL = "testing@gmail.com";
const DEV_TEST_PASSWORD = "12345678";

const DEV_MOCK_USER: AuthUser = {
  id: "dev-user-1",
  name: "Test User",
  email: DEV_TEST_EMAIL,
  image: null,
  role: "owner",
  emailVerified: true,
  twoFactorEnabled: true,
  isPlatformAdmin: true,
};

export function isDevMockAuthEnabled(): boolean {
  return (
    process.env.NODE_ENV !== "production" &&
    process.env.DEV_MOCK_AUTH === "true"
  );
}

function getDevAcademy() {
  return {
    id: "demo",
    slug: "demo",
    name: "ScholarOak Academy",
    status: "active",
    currency: "USD",
    signupsOpen: true,
    primaryColor: "#09090B",
    shellColor: "#09090B",
    font: "geist",
    corners: "soft" as const,
    role: "owner" as const,
  };
}

function jsonResponse(body: unknown, status = 200, extraHeaders?: HeadersInit) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

function hasDevCookieHeader(cookieHeader: string | null): boolean {
  if (!cookieHeader) return false;
  return cookieHeader
    .split(";")
    .some((part) => part.trim() === `${DEV_SESSION_COOKIE}=1`);
}

export const auth = {
  handler: async (request: Request): Promise<Response> => {
    if (!isDevMockAuthEnabled()) {
      return jsonResponse({ error: "Auth backend not configured." }, 503);
    }

    const url = new URL(request.url);
    const pathname = url.pathname;

    if (request.method === "GET" && pathname.endsWith("/get-session")) {
      if (!hasDevCookieHeader(request.headers.get("cookie"))) {
        return jsonResponse(null, 200);
      }

      return jsonResponse({
        user: DEV_MOCK_USER,
        session: {
          id: "dev-session-1",
          userId: DEV_MOCK_USER.id,
          expiresAt: new Date(Date.now() + 86_400_000).toISOString(),
        },
      });
    }

    if (request.method === "POST" && pathname.endsWith("/sign-in/email")) {
      let payload: { email?: string; password?: string } = {};
      try {
        payload = await request.json();
      } catch {
        return jsonResponse({ message: "Invalid request body." }, 400);
      }

      const email = String(payload.email ?? "").trim().toLowerCase();
      const password = String(payload.password ?? "");

      if (email !== DEV_TEST_EMAIL || password !== DEV_TEST_PASSWORD) {
        return jsonResponse(
          { message: "Invalid email or password. (Dev mode: use testing@gmail.com / 12345678)" },
          401
        );
      }

      return jsonResponse(
        {
          user: DEV_MOCK_USER,
          session: {
            id: "dev-session-1",
            userId: DEV_MOCK_USER.id,
            expiresAt: new Date(Date.now() + 86_400_000).toISOString(),
          },
        },
        200,
        {
          "Set-Cookie": `${DEV_SESSION_COOKIE}=1; Path=/; HttpOnly; SameSite=Lax; Max-Age=86400`,
        }
      );
    }

    if (request.method === "POST" && pathname.endsWith("/sign-out")) {
      return jsonResponse(
        { success: true },
        200,
        {
          "Set-Cookie": `${DEV_SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`,
        }
      );
    }

    return jsonResponse(
      { message: "Endpoint unavailable in dev mock auth mode." },
      503
    );
  },
  api: {
    getSession: async () => {
      const user = await getCurrentUser();
      if (!user) return null;
      return { user, session: { id: "dev-session-1", userId: user.id } };
    },
  },
};

export async function getCurrentUser(): Promise<AuthUser | null> {
  if (!isDevMockAuthEnabled()) {
    return null;
  }

  const cookieStore = await cookies();
  if (cookieStore.get(DEV_SESSION_COOKIE)?.value !== "1") {
    return null;
  }

  return DEV_MOCK_USER;
}

export async function requireUser(_options?: any): Promise<any> {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }
  return user;
}

export async function requireStudent(_options?: any): Promise<any> {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }
  return { user, academy: getDevAcademy(), role: "student" as const };
}

export async function requireAcademy(..._args: any[]): Promise<any> {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }
  return { user, academy: getDevAcademy(), role: "owner" as const };
}

export async function requirePlatformAdmin(..._args: any[]): Promise<any> {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }
  return user;
}
