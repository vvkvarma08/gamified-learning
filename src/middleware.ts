import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { shouldSkipLogin } from '@/lib/dev-auth';
import { getSupabaseUrl } from '@/lib/supabase-url';

const publicPaths = ['/auth', '/auth/callback', '/welcome'];

export async function middleware(request: NextRequest) {
  // If skip login is active (dev only), allow all routes directly
  if (shouldSkipLogin()) {
    return NextResponse.next();
  }

  const { pathname } = request.nextUrl;

  // Allow public paths, next internal files, and public APIs
  if (
    publicPaths.some((path) => pathname === path || pathname.startsWith(`${path}/`)) ||
    pathname.startsWith('/api/tutor') ||
    pathname.startsWith('/api/auth')
  ) {
    return NextResponse.next();
  }

  const url = getSupabaseUrl();
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const destination = request.nextUrl.clone();
  destination.pathname = '/auth';
  destination.searchParams.set('next', `${pathname}${request.nextUrl.search}`);

  if (!url || !key) {
    // If Supabase is not configured and not skipping login
    destination.searchParams.set('error', 'configuration');
    return NextResponse.redirect(destination);
  }

  let response = NextResponse.next({ request });
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(values: { name: string; value: string; options?: Record<string, unknown> }[]) {
        values.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        values.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options as Parameters<typeof response.cookies.set>[2])
        );
      },
    },
  });

  try {
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user) {
      return NextResponse.redirect(destination);
    }

    // Role-based route protection
    const isAdminRoute = pathname.startsWith('/admin');
    const isTeacherRoute = pathname.startsWith('/teacher');

    if (isAdminRoute || isTeacherRoute) {
      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .maybeSingle();

      const role = profile?.role || 'student';

      if (isAdminRoute && role !== 'admin') {
        const forbiddenRedirect = request.nextUrl.clone();
        forbiddenRedirect.pathname = '/profile';
        forbiddenRedirect.searchParams.set('error', 'admin_required');
        return NextResponse.redirect(forbiddenRedirect);
      }

      if (isTeacherRoute && role !== 'teacher' && role !== 'admin') {
        const forbiddenRedirect = request.nextUrl.clone();
        forbiddenRedirect.pathname = '/profile';
        forbiddenRedirect.searchParams.set('error', 'teacher_required');
        return NextResponse.redirect(forbiddenRedirect);
      }
    }

    return response;
  } catch {
    return NextResponse.redirect(destination);
  }
}

export const config = { matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'] };
