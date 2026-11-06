import { NextResponse } from 'next/server';
import { serverSupabase, serviceRoleSupabase } from '@/lib/supabase-server';
import { shouldSkipLogin, DEFAULT_DEV_USER } from '@/lib/dev-auth';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      gameId,
      moduleId,
      mode = 'challenge',
      difficulty = 'medium',
      stageReached = 1,
      maxStages = 3,
      score = 0,
      correctAnswers = 0,
      incorrectAnswers = 0,
      accuracyPercentage = 0,
      timeSpentSeconds = 0,
      completed = false,
      starsEarned = 1,
    } = body;

    let userId = shouldSkipLogin() ? DEFAULT_DEV_USER.id : null;

    const sb = await serverSupabase();
    if (sb) {
      const { data: { user } } = await sb.auth.getUser();
      if (user) {
        userId = user.id;
      }
    }

    if (!userId) {
      // In offline or non-logged-in demo mode, return success with mock attempt
      return NextResponse.json({
        success: true,
        savedLocallyOnly: true,
        attempt: {
          id: 'local-' + Date.now(),
          score,
          accuracyPercentage,
          starsEarned,
          completed,
        },
      });
    }

    // Map gameId to known seed games if needed
    const validGameIds: Record<string, string> = {
      'projectile-trajectory': 'maths-projectile',
      'maths-projectile': 'maths-projectile',
      'number-escape': 'maths-number-escape',
      'maths-number-escape': 'maths-number-escape',
      'human-body-explorer': 'science-body-explorer',
      'science-body-explorer': 'science-body-explorer',
      'space-mission': 'science-space-mission',
      'science-space-mission': 'science-space-mission',
      'word-detective': 'english-word-detective',
      'english-word-detective': 'english-word-detective',
      'story-adventure': 'english-story-adventure',
      'english-story-adventure': 'english-story-adventure',
      'civilization-builder': 'social-civ-builder',
      'social-civ-builder': 'social-civ-builder',
      'world-explorer': 'social-world-explorer',
      'social-world-explorer': 'social-world-explorer',
      'coding-robot': 'cs-coding-robot',
      'cs-coding-robot': 'cs-coding-robot',
      'circuit-master': 'cs-circuit-master',
      'cs-circuit-master': 'cs-circuit-master',
    };

    const resolvedGameId = validGameIds[gameId] || 'maths-projectile';

    const service = serviceRoleSupabase();
    if (service) {
      const { data, error } = await service
        .from('game_attempts')
        .insert({
          user_id: userId,
          game_id: resolvedGameId,
          module_id: moduleId || 'mod-default',
          mode: mode === 'learning' ? 'learning' : 'challenge',
          difficulty: ['easy', 'medium', 'hard'].includes(difficulty) ? difficulty : 'medium',
          stage_reached: Number(stageReached) || 1,
          max_stages: Number(maxStages) || 3,
          score: Number(score) || 0,
          correct_answers: Number(correctAnswers) || 0,
          incorrect_answers: Number(incorrectAnswers) || 0,
          accuracy_percentage: Number(accuracyPercentage) || 0,
          time_spent_seconds: Number(timeSpentSeconds) || 0,
          completed: Boolean(completed),
          stars_earned: Math.max(0, Math.min(3, Number(starsEarned) || 0)),
        })
        .select()
        .single();

      if (!error && data) {
        return NextResponse.json({ success: true, attempt: data });
      }
    }

    return NextResponse.json({
      success: true,
      savedLocallyOnly: true,
      attempt: {
        id: 'local-' + Date.now(),
        score,
        accuracyPercentage,
        starsEarned,
        completed,
      },
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to record attempt' }, { status: 500 });
  }
}

