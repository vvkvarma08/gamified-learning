import { NextResponse } from 'next/server';
import { getModuleQuiz } from '@/lib/question-bank';
import { PASS_MARK } from '@/lib/config';
import { serverSupabase } from '@/lib/supabase-server';
import { shouldSkipLogin } from '@/lib/dev-auth';

type Context = { params: Promise<{ module: string }> };

export async function GET(req: Request, { params }: Context) {
  const { module } = await params;
  const url = new URL(req.url);
  const variantParam = (url.searchParams.get('variant') || 'A').toUpperCase() as 'A' | 'B';
  const variant = variantParam === 'B' ? 'B' : 'A';

  const quiz = getModuleQuiz(module, variant);
  if (!quiz) {
    return NextResponse.json({ error: `Quiz not found for module ${module}` }, { status: 404 });
  }

  // Auth check only if skip login is NOT enabled
  if (!shouldSkipLogin()) {
    const supabase = await serverSupabase();
    if (supabase) {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return NextResponse.json({ error: 'Sign in to access this quiz.' }, { status: 401 });
    }
  }

  // Strip answers and explanations for student presentation
  const sanitizedMcq = quiz.mcq.slice(0, 10).map(({ id, concept, difficulty, question, options, type, hint }) => ({
    id,
    concept,
    difficulty,
    question,
    options,
    type: type || 'mcq',
    hint: hint || '',
  }));

  return NextResponse.json({
    module,
    variant: quiz.variant,
    totalQuestions: sanitizedMcq.length,
    mcq: sanitizedMcq,
  });
}

export async function POST(req: Request, { params }: Context) {
  try {
    const { module } = await params;
    const body = await req.json();

    const answers: Record<string, number> = body.answers || {};
    const timePerQuestion: Record<string, number> = body.timePerQuestion || {};
    const variant: 'A' | 'B' = body.variant === 'B' ? 'B' : 'A';

    const quiz = getModuleQuiz(module, variant);
    if (!quiz) {
      return NextResponse.json({ error: `Quiz not found for module ${module}` }, { status: 404 });
    }

    const mcqsToScore = quiz.mcq.slice(0, 10);
    let mcqPoints = 0;
    const mcqResults: Record<
      string,
      {
        correct: boolean;
        studentAnswer: number | null;
        correctAnswer: number;
        explanation: string;
        concept: string;
        difficulty: string;
        whyWrongText?: string;
      }
    > = {};

    const diffStats = {
      mcqEasy: { given: 0, answered: 0, correct: 0, points: 0, maxPoints: 0 },
      mcqIntermediate: { given: 0, answered: 0, correct: 0, points: 0, maxPoints: 0 },
      mcqDifficult: { given: 0, answered: 0, correct: 0, points: 0, maxPoints: 0 },
    };

    const conceptMap: Record<string, { pointsEarned: number; totalPoints: number; questionsCount: number; correctCount: number }> = {};

    for (const q of mcqsToScore) {
      const studentAns = answers[q.id];
      const isAnswered = studentAns !== undefined && studentAns !== null;
      const isCorrect = isAnswered && studentAns === q.answer;
      const earned = isCorrect ? 1 : 0;
      mcqPoints += earned;

      mcqResults[q.id] = {
        correct: isCorrect,
        studentAnswer: isAnswered ? studentAns : null,
        correctAnswer: q.answer,
        explanation: q.explanation,
        concept: q.concept,
        difficulty: q.difficulty,
        whyWrongText: !isCorrect && isAnswered && q.whyWrong ? (q.whyWrong as any)[studentAns] || '' : '',
      };

      const bucket = q.difficulty === 'Easy' ? diffStats.mcqEasy : q.difficulty === 'Intermediate' ? diffStats.mcqIntermediate : diffStats.mcqDifficult;
      bucket.given++;
      bucket.maxPoints += 1;
      if (isAnswered) bucket.answered++;
      if (isCorrect) {
        bucket.correct++;
        bucket.points += 1;
      }

      conceptMap[q.concept] ??= { pointsEarned: 0, totalPoints: 0, questionsCount: 0, correctCount: 0 };
      conceptMap[q.concept].totalPoints += 1;
      conceptMap[q.concept].questionsCount += 1;
      if (isCorrect) {
        conceptMap[q.concept].pointsEarned += 1;
        conceptMap[q.concept].correctCount += 1;
      }
    }

    const totalEarned = mcqPoints;
    const totalMax = mcqsToScore.length || 10;
    const percentage = Math.round((totalEarned / totalMax) * 100);
    const passed = percentage >= PASS_MARK; // 70%

    const breakdown = {
      mcqEasy: { ...diffStats.mcqEasy, scorePercentage: diffStats.mcqEasy.maxPoints > 0 ? Math.round((diffStats.mcqEasy.points / diffStats.mcqEasy.maxPoints) * 100) : 0 },
      mcqIntermediate: { ...diffStats.mcqIntermediate, scorePercentage: diffStats.mcqIntermediate.maxPoints > 0 ? Math.round((diffStats.mcqIntermediate.points / diffStats.mcqIntermediate.maxPoints) * 100) : 0 },
      mcqDifficult: { ...diffStats.mcqDifficult, scorePercentage: diffStats.mcqDifficult.maxPoints > 0 ? Math.round((diffStats.mcqDifficult.points / diffStats.mcqDifficult.maxPoints) * 100) : 0 },
      total: {
        given: totalMax,
        answered: diffStats.mcqEasy.answered + diffStats.mcqIntermediate.answered + diffStats.mcqDifficult.answered,
        correct: diffStats.mcqEasy.correct + diffStats.mcqIntermediate.correct + diffStats.mcqDifficult.correct,
        points: totalEarned,
        maxPoints: totalMax,
        scorePercentage: percentage,
      },
    };

    const concepts = Object.entries(conceptMap).map(([name, data]) => ({
      name,
      mastery: data.totalPoints > 0 ? Math.round((data.pointsEarned / data.totalPoints) * 100) : 0,
      total: data.totalPoints,
      earned: data.pointsEarned,
      questionsCount: data.questionsCount,
      correctCount: data.correctCount,
    }));

    const weak = concepts.filter((c) => c.mastery < PASS_MARK).map((c) => c.name);

    // Optional background Supabase write (does not block client)
    if (!shouldSkipLogin()) {
      try {
        const supabase = await serverSupabase();
        if (supabase) {
          const { data: { user } } = await supabase.auth.getUser();
          if (user) {
            const { data: mod } = await supabase.from('modules').select('id').eq('slug', module).maybeSingle();
            if (mod) {
              await supabase.from('quiz_attempts').insert({
                user_id: user.id,
                module_id: mod.id,
                score: Math.round(totalEarned),
                percentage,
                attempt_number: 1,
              });
            }
          }
        }
      } catch (dbErr) {
        console.warn('Supabase optional quiz sync error caught:', dbErr);
      }
    }

    return NextResponse.json({
      score: percentage,
      pointsEarned: totalEarned,
      totalPossible: totalMax,
      passed,
      passMark: PASS_MARK,
      variant: quiz.variant,
      breakdown,
      mcqResults,
      concepts,
      weak,
      module,
      date: new Date().toISOString(),
      timePerQuestion,
    });
  } catch (err) {
    console.error('Quiz scoring error:', err);
    return NextResponse.json({ error: 'Could not score this assessment.' }, { status: 400 });
  }
}
