import { NextResponse } from 'next/server';
import { serverSupabase, serviceRoleSupabase } from '@/lib/supabase-server';
import { shouldSkipLogin, DEFAULT_DEV_USER } from '@/lib/dev-auth';
import { computeAdaptiveRecommendations } from '@/lib/ml/recommendations';

export async function GET() {
  try {
    let userId = shouldSkipLogin() ? DEFAULT_DEV_USER.id : null;

    const sb = await serverSupabase();
    if (sb) {
      const { data: { user } } = await sb.auth.getUser();
      if (user) userId = user.id;
    }

    if (!userId) {
      // Demo / fallback recommendations
      const profile = computeAdaptiveRecommendations([], []);
      return NextResponse.json({ success: true, profile });
    }

    const service = serviceRoleSupabase();
    let recentAttempts: any[] = [];

    if (service) {
      const { data } = await service
        .from('game_attempts')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(10);

      if (data) recentAttempts = data;
    }

    const profile = computeAdaptiveRecommendations(
      recentAttempts.map((a) => ({
        moduleId: a.module_id,
        gameId: a.game_id,
        accuracyPercentage: Number(a.accuracy_percentage) || 80,
        score: a.score,
        completed: a.completed,
      })),
      []
    );

    return NextResponse.json({ success: true, profile });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to fetch recommendations' }, { status: 500 });
  }
}

