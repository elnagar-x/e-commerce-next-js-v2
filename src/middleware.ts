import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { NextRequest, NextResponse } from "next/server";

const intlMiddleware = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("auth-token");

  // Skip middleware logic for API routes entirely
  if (pathname.startsWith("/api")) {
    return NextResponse.next();
  }

  // Check if current path is an auth page (matches /en/login, /ar/signup, /login, etc.)
  const isAuthPage = pathname.match(/\/(login|signup)$/);

  // Check if current path is the landing page
  const isRoot = pathname === "/" || pathname === "/en" || pathname === "/ar";

  // Extract locale for redirects
  const locale = pathname.split("/")[1] || "en";

  // 1. Redirect logged-in users away from Login/Signup
  if (token && isAuthPage) {
    return NextResponse.redirect(new URL(`/${locale}/products`, request.url));
  }

  // 2. Redirect unauthenticated users to Signup (if not on a public page)
  if (!token && !isRoot && !isAuthPage) {
    // Avoid redirecting static files (images, etc)
    if (!pathname.includes(".")) {
      return NextResponse.redirect(new URL(`/${locale}/signup`, request.url));
    }
  }

  return intlMiddleware(request);
}

export const config = {
  // This matcher tells Next.js where to run the middleware
  matcher: [
    // Match the root
    "/",
    // Match localized paths
    "/(ar|en)/:path*",
    // Exclude API, static files, and internal Next.js paths
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)",
  ],
};
