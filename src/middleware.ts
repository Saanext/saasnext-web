
import { type NextRequest, NextResponse } from 'next/server'
import { updateSession } from '@/lib/supabase/middleware'

export async function middleware(request: NextRequest) {
  const { supabase, response } = await updateSession(request)

  const {
    data: { session },
  } = await supabase.auth.getSession()

  const { pathname } = request.nextUrl

  // Route definitions
  const adminRoutes = ['/admin', '/admin/dashboard', '/admin/clients', '/admin/projects', '/admin/invoices', '/admin/requests'];
  const clientRoutes = ['/dashboard'];
  const authRoutes = ['/login', '/admin-login'];

  const isAuthRoute = authRoutes.some((r) => pathname.startsWith(r));
  const isAdminRoute = adminRoutes.some((r) => pathname.startsWith(r));
  const isClientRoute = clientRoutes.some((r) => pathname.startsWith(r));

  if (session) {
    let userRole = 'user';
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', session.user.id)
      .single()
    
    if (profile) {
      userRole = profile.role;
    }

    // If a logged-in user tries to access an auth page, redirect them
    if (isAuthRoute) {
      const redirectUrl = userRole === 'admin' ? '/admin/dashboard' : '/dashboard';
      return NextResponse.redirect(new URL(redirectUrl, request.url));
    }
    
    // If a non-admin tries to access an admin route, redirect them
    if (isAdminRoute && userRole !== 'admin') {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }

  } else {
    // If not logged in, redirect protected routes to login pages
    if (isAdminRoute) {
      return NextResponse.redirect(new URL('/admin-login', request.url))
    }
    if (isClientRoute) {
      return NextResponse.redirect(new URL('/login', request.url))
    }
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
