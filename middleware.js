import { NextResponse } from "next/server";
import { verifySessionToken } from "@/lib/auth/session";

export async function middleware(request) {
  const pathname = request.nextUrl.pathname;
  const token = request.cookies.get("occ_demo_session")?.value;
  const session = await verifySessionToken(token);

  if (!session) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  const employeePaths = ["/dashboards/employee"];
  const managerPaths = ["/dashboards/line-manager", "/line-manager"];

  if (session.role === "employee" && managerPaths.some((path) => pathname === path || pathname.startsWith(`${path}/`))) {
    return NextResponse.redirect(new URL("/dashboards/employee", request.url));
  }

  if (session.role === "manager" && employeePaths.some((path) => pathname === path || pathname.startsWith(`${path}/`))) {
    return NextResponse.redirect(new URL("/dashboards/line-manager", request.url));
  }

  if (session.role === "employee") {
    const forbidden = ["/dashboards/pmo", "/dashboards/hr", "/dashboards/management", "/dashboards/technical-lead", "/pmo", "/technical-lead", "/line-manager", "/dashboards/line-manager"];
    if (forbidden.some((path) => pathname === path || pathname.startsWith(`${path}/`))) {
      return NextResponse.redirect(new URL("/dashboards/employee", request.url));
    }
  }

  if (session.role === "manager") {
    const forbidden = ["/dashboards/pmo", "/dashboards/hr", "/dashboards/management", "/dashboards/employee", "/dashboards/technical-lead", "/pmo", "/technical-lead"];
    if (forbidden.some((path) => pathname === path || pathname.startsWith(`${path}/`))) {
      return NextResponse.redirect(new URL("/dashboards/line-manager", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboards/employee/:path*",
    "/dashboards/line-manager/:path*",
    "/dashboards/pmo/:path*",
    "/dashboards/hr/:path*",
    "/dashboards/management/:path*",
    "/dashboards/technical-lead/:path*",
    "/pmo/:path*",
    "/technical-lead/:path*",
    "/line-manager/:path*",
    "/api/ai/:path*",
  ],
};
