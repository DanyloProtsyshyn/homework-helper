import { auth } from "@/lib/auth";

const protectedRoutes = ["/dashboard", "/homework", "/essay", "/quiz", "/flashcards", "/profile", "/admin"];

export default auth((req) => {
  const isProtected = protectedRoutes.some((route) => req.nextUrl.pathname.startsWith(route));
  if (!req.auth && isProtected) {
    const loginUrl = new URL("/login", req.nextUrl.origin);
    loginUrl.searchParams.set("callbackUrl", req.nextUrl.pathname);
    return Response.redirect(loginUrl);
  }

  if (req.nextUrl.pathname.startsWith("/admin") && req.auth?.user.role !== "ADMIN") {
    return Response.redirect(new URL("/dashboard", req.nextUrl.origin));
  }
});

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"]
};
