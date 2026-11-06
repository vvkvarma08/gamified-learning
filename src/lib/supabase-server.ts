import { createServerClient } from '@supabase/ssr';
import { createClient } from '@supabase/supabase-js';
import { cookies } from 'next/headers';
import { getSupabaseUrl } from '@/lib/supabase-url';

export async function serverSupabase() {
  const url = getSupabaseUrl();
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  const jar = await cookies();
  return createServerClient(url, key, {
    cookies: {
      getAll: () => jar.getAll(),
      setAll: (values: { name: string; value: string; options?: Record<string, unknown> }[]) => {
        try {
          values.forEach(({ name, value, options }) => jar.set(name, value, options as Parameters<typeof jar.set>[2]));
        } catch {}
      },
    },
  });
}

export function serviceRoleSupabase() {
  const url = getSupabaseUrl();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return null;
  return createClient(url, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
