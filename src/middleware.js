import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

export async function middleware(request) {
  const path = request.nextUrl.pathname;
  
  // List of public paths that don't require authentication
  const publicPaths = ["/", "/auth/signin"];
  const isPublicPath = publicPaths.includes(path);
  
  // Check if this is a protected path that requires authentication (api-keys, protected)
  const isProtectedPath = path.startsWith('/api-keys') || path.startsWith('/protected');
  
  // If not a public path and doesn't require authentication, allow access
  if (!isPublicPath && !isProtectedPath) {
    return NextResponse.next();
  }

  // Check user token
  let token;
  try {
    token = await getToken({ 
      req: request,
      secret: process.env.NEXTAUTH_SECRET,
    });
    
    console.log(`Middleware checking path: ${path}, valid token: ${!!token}`);
  } catch (error) {
    console.error(`Token authentication error for path ${path}:`, error);
    // In case of error, allow access to public pages
    if (isPublicPath) {
      return NextResponse.next();
    }
  }

  // Redirect unauthenticated users to sign-in page
  if (!token && isProtectedPath) {
    console.log(`Redirecting from ${path} to sign-in page due to unauthenticated access`);
    const url = new URL("/auth/signin", request.url);
    url.searchParams.set("callbackUrl", path);
    return NextResponse.redirect(url);
  }

  // Redirect authenticated users away from sign-in page
  if (token && path === "/auth/signin") {
    console.log('User already authenticated, redirecting away from sign-in page');
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

// Only apply middleware to these paths
export const config = {
  matcher: [
    /*
     * Paths that require authentication check
     * - Sign-in page
     * - API key management page
     * - Protected pages
     */
    "/",
    "/auth/signin",
    "/api-keys/:path*",
    "/protected/:path*",
  ],
}; 