import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { NextRequest, NextResponse } from "next/server";

const intlMiddleware = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("auth-token");

  if (pathname.startsWith("/api")) {
    return NextResponse.next();
  }

  const isAuthPage = pathname.match(/\/(login|signup)$/);

  const isRoot = pathname === "/" || pathname === "/en" || pathname === "/ar";

  const locale = pathname.split("/")[1] || "en";

  if (token && isAuthPage) {
    return NextResponse.redirect(new URL(`/${locale}/products`, request.url));
  }

  if (!token && !isRoot && !isAuthPage) {
    if (!pathname.includes(".")) {
      return NextResponse.redirect(new URL(`/${locale}/signup`, request.url));
    }
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: [
    "/",

    "/(ar|en)/:path*",

    "/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)",
  ],
};
