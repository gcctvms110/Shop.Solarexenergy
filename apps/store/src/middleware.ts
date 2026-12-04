import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const protectedPaths = ["/checkout", "/payment", "/order-confirmation", "/account"];

const isClerkConfigured =
  Boolean(process.env.CLERK_SECRET_KEY) &&
  Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

const clerkMiddlewareHandler = isClerkConfigured
  ? clerkMiddleware(async (auth, request) => {
      const isProtected = protectedPaths.some((path) =>
        request.nextUrl.pathname === path || request.nextUrl.pathname.startsWith(`${path}/`),
      );
      if (!isProtected) return;

      const { userId } = await auth();
      if (userId) return;

      const signInUrl = new URL("/sign-in", request.url);
      signInUrl.searchParams.set("next", `${request.nextUrl.pathname}${request.nextUrl.search}`);
      return NextResponse.redirect(signInUrl);
    })
  : null;

export default clerkMiddlewareHandler ?? (() => NextResponse.next());

export const config = {
  matcher: ["/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)"],
};
