import { NextResponse } from 'next/server';
import { runTypeScriptMLInference } from '@/lib/ml';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const mlUrl = process.env.ML_SERVICE_URL || 'http://localhost:8000';

    // 1. Try Python microservice with 2-second timeout
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2000);

      const pyRes = await fetch(`${mlUrl}/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (pyRes.ok) {
        const pyData = await pyRes.json();
        return NextResponse.json({
          ...pyData,
          source: 'python-service',
        });
      }
    } catch {
      // Python microservice offline or timed out; seamlessly fallback to TS
    }

    // 2. TypeScript ML Fallback
    const latest = body.latestAttempt || body;
    const b = latest.breakdown || {};
    const times: number[] = latest.timePerQuestion || [];
    const avgSec = times.length > 0 ? times.reduce((a: number, c: number) => a + c, 0) / times.length : 25;

    const result = runTypeScriptMLInference({
      score: latest.score || 0,
      totalPoints: latest.totalPoints || 0,
      passed: !!latest.passed,
      mcqEasyPct: b.mcqEasy?.scorePercentage,
      mcqInterPct: b.mcqIntermediate?.scorePercentage,
      mcqDiffPct: b.mcqDifficult?.scorePercentage,
      codingPassRate:
        b.codingEasy?.scorePercentage !== undefined
          ? (b.codingEasy.scorePercentage + b.codingIntermediate.scorePercentage) / 2
          : undefined,
      avgSecondsPerQuestion: avgSec,
      attemptsCount: latest.attemptsCount || 1,
      lectureWatched: !!latest.lectureWatched,
      assignmentDone: !!latest.assignmentDone,
      conceptMastery: latest.conceptMastery || [],
    });

    return NextResponse.json(result);
  } catch (err) {
    console.error('API /analyze error:', err);
    return NextResponse.json({ error: 'Failed to process ML analytics.' }, { status: 500 });
  }
}
