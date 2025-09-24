
import { type NextRequest, NextResponse } from 'next/server'
import { updateSession } from '@/lib/supabase/middleware'
import { createServerClient } from '@supabase/ssr'

export async function middleware(request: NextRequest) {
  // This will refresh the session cookie if needed
  const { response, supabase } = await updateSession(request)

  const {
    data: { session },
  } = await supabase.auth.getSession()

  const { pathname } = request.nextUrl

  // Protected route definitions
  const adminRoutes = ['/admin'];
  const clientRoutes = ['/dashboard'];
  const authRoutes = ['/login', '/admin-login'];

  const isAuthRoute = authRoutes.some((r) => pathname.startsWith(r));
  const isAdminRoute = adminRoutes.some((r) => pathname.startsWith(r));
  const isClientRoute = clientRoutes.some((r) => pathname.startsWith(r));

  if (!session) {
    // If not logged in, allow access only to public/auth pages
    if (isAdminRoute || isClientRoute) {
      const redirectUrl = isAdminRoute ? '/admin-login' : '/login';
      return NextResponse.redirect(new URL(redirectUrl, request.url))
    }
    return response;
  }

  // If user is logged in
  let userRole = 'user';
  // Fetch user's role from profiles table
  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', session.user.id)
    .single()
  
  if (profile) {
    userRole = profile.role;
  }
  
  // If logged-in user tries to access auth pages, redirect them
  if (isAuthRoute) {
    const redirectUrl = userRole === 'admin' ? '/admin/dashboard' : '/dashboard';
    return NextResponse.redirect(new URL(redirectUrl, request.url));
  }
  
  // If a non-admin tries to access an admin route, redirect them
  if (isAdminRoute && userRole !== 'admin') {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return response
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * Feel free to modify this pattern to include more paths.
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
