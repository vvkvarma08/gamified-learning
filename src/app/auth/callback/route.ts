import { NextResponse, type NextRequest } from 'next/server';
import { serverSupabase } from '@/lib/supabase-server';
import { isDevBypass } from '@/lib/dev-auth';

function authRedirect(
  request: NextRequest,
  reason: 'oauth' | 'configuration' | 'callback' | 'confirmation'
) {
  const destination = new URL('/auth', request.url);
  destination.searchParams.set('error', reason);
  return NextResponse.redirect(destination);
}

/** Only allow same-origin relative paths that aren't protocol-relative. */
function safeNext(value: string | null): string | null {
  if (
    value &&
    value.startsWith('/') &&
    !value.startsWith('//') &&
    !value.startsWith('/\\')
  ) {
    return value;
  }
  return null;
}

export async function GET(request: NextRequest) {
  // TEMP-DEV-BYPASS: Redirect straight to onboarding in dev mode
  if (isDevBypass()) {
    return NextResponse.redirect(new URL('/onboarding', request.url));
  }

  const params = request.nextUrl.searchParams;

  // Honour a safe ?next= param passed through from the original page
  const nextParam = safeNext(params.get('next'));

  // Handle provider-level errors
  const providerError = params.get('error') || params.get('error_code');
  if (providerError) {
    const code = `${providerError} ${params.get('error_description') || ''}`.toLowerCase();
    return authRedirect(
      request,
      /email.*not.*confirm|confirm.*email/.test(code) ? 'confirmation' : 'oauth'
    );
  }

  const code = params.get('code');
  if (!code) return authRedirect(request, 'callback');

  try {
    const supabase = await serverSupabase();
    if (!supabase) return authRedirect(request, 'configuration');

    // Exchange the PKCE code for a session
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) {
      const message = `${error.code || ''} ${error.message}`.toLowerCase();
      return authRedirect(
        request,
        /email.*not.*confirm|confirm.*email/.test(message) ? 'confirmation' : 'oauth'
      );
    }

    // Verify the session is valid
    const { data: verified, error: verifyError } = await supabase.auth.getUser();
    if (verifyError || !verified.user || !data.session) {
      return authRedirect(request, 'callback');
    }

    const user = verified.user;

    // ── Fetch role from public.profiles ──────────────────────────────────
    const { data: profile } = await supabase
      .from('profiles')
      .select('role, full_name')
      .eq('id', user.id)
      .maybeSingle();

    const role: string = profile?.role || 'student';

    // ── Log login event (non-blocking) ────────────────────────────────────
    try {
      await supabase.from('activity_log').insert({
        user_id: user.id,
        role,
        event_type: 'login',
        details: { client: 'web', provider: 'google' },
      });
    } catch {
      // Logging failure must never block login
    }

    // ── Decide redirect destination ───────────────────────────────────────
    if (nextParam) {
      return NextResponse.redirect(new URL(nextParam, request.url));
    }

    if (role === 'admin' || role === 'teacher') {
      return NextResponse.redirect(new URL('/profile', request.url));
    }

    // Student: check if onboarding is complete (has a stored full_name)
    const hasOnboarded = Boolean(profile?.full_name && profile.full_name !== 'Student');
    return NextResponse.redirect(
      new URL(hasOnboarded ? '/courses' : '/onboarding', request.url)
    );
  } catch {
    return authRedirect(request, 'callback');
  }
}
