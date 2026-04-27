import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { AUTH_TOKEN_KEY } from "./components/utils/data";

export function proxy(req: NextRequest) {
	const { pathname } = req.nextUrl;
	const token = req.cookies.get(AUTH_TOKEN_KEY);
	const isAuthenticated = !!token;

	// 1. Skip middleware for static assets, images, and internal Next.js files
	if (
		pathname.startsWith("/_next") ||
		pathname.startsWith("/api") ||
		pathname.startsWith("/static") ||
		pathname.includes(".") // skips files like favicon.ico, images, etc.
	) {
		return NextResponse.next();
	}

	const isAuthPage = pathname.startsWith("/auth");
	const isHomePage = pathname === "/";
	const isDashboardPage = pathname.startsWith("/dashboard");

	// 2. Redirect /loggedIn to /dashboard (Vercel compatibility)
	// if (pathname === "/loggedIn") {
	// 	return NextResponse.redirect(new URL("/dashboard", req.url));
	// }

	// if (isAuthenticated && (isHomePage || isAuthPage)) {
	// 	return NextResponse.redirect(new URL("/dashboard", req.url));
	// }

	// if (!isAuthenticated && isDashboardPage) {
	// 	return NextResponse.redirect(new URL("/", req.url));
	// }

	return NextResponse.next();
}

// 4. Matcher configuration: run middleware on all routes
export const config = {
	matcher: ["/((?!_next|api|static|.*\\..*).*)"],
};
