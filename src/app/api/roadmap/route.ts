import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getFallbackRoadmapPool } from '@/lib/roadmap-pool';

const RequestSchema = z.object({
  moduleId: z.string(),
  weakConcepts: z.array(z.string()).optional().default([]),
  usedRoadmapIds: z.array(z.string()).optional().default([]),
});

const RoadmapOutputSchema = z.object({
  id: z.string(),
  version: z.number().optional().default(1),
  days: z.array(
    z.object({
      day: z.number(),
      focusConcepts: z.array(z.string()),
      studyTaskMinutes: z.number(),
      studyTaskDescription: z.string(),
      assignments: z.array(
        z.object({
          level: z.enum(['Easy', 'Intermediate', 'Difficult']),
          title: z.string(),
          problem: z.string(),
          hint: z.string().optional(),
          answer: z.string(),
        })
      ),
    })
  ).length(3),
});

export async function POST(req: Request) {
  try {
    const rawBody = await req.json();
    const { moduleId, weakConcepts, usedRoadmapIds } = RequestSchema.parse(rawBody);

    const apiKey = process.env.GROQ_API_KEY || process.env.OPENAI_API_KEY;
    const model = process.env.AI_MODEL || 'llama-3.3-70b-versatile';

    // 1. If AI is configured, try generating fresh 3-day roadmap with retry
    if (apiKey) {
      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          const prompt = `You are a senior computer science curriculum tutor. Generate a high-yield 3-day recovery roadmap for a student who failed their assessment on module "${moduleId}".
Weak concepts to focus on: ${weakConcepts.length > 0 ? weakConcepts.join(', ') : 'core mechanics, control flow, boundary conditions'}.

Generate strictly valid JSON matching this schema:
{
  "id": "${moduleId}-rm-ai-${Date.now()}",
  "version": 1,
  "days": [
    {
      "day": 1,
      "focusConcepts": ["string", "string"],
      "studyTaskMinutes": 25,
      "studyTaskDescription": "string",
      "assignments": [
        { "level": "Easy", "title": "string", "problem": "string", "hint": "string", "answer": "string" },
        { "level": "Intermediate", "title": "string", "problem": "string", "hint": "string", "answer": "string" },
        { "level": "Difficult", "title": "string", "problem": "string", "hint": "string", "answer": "string" }
      ]
    },
    ... Day 2 and Day 3 with exactly 3 assignments each (Easy, Intermediate, Difficult).
  ]
}
Return ONLY pure JSON.`;

          const aiRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${apiKey}`,
            },
            body: JSON.stringify({
              model,
              messages: [{ role: 'user', content: prompt }],
              temperature: 0.6,
              response_format: { type: 'json_object' },
            }),
          });

          if (aiRes.ok) {
            const data = await aiRes.json();
            const content = data.choices?.[0]?.message?.content;
            if (content) {
              const parsed = JSON.parse(content);
              const validated = RoadmapOutputSchema.parse(parsed);
              return NextResponse.json(validated);
            }
          }
        } catch (aiErr) {
          console.warn(`AI roadmap generation attempt ${attempt + 1} failed:`, aiErr);
        }
      }
    }

    // 2. Bundled fallback pool rotation: pick an unused set
    const pool = getFallbackRoadmapPool(moduleId, weakConcepts);
    const unused = pool.find((set) => !usedRoadmapIds.includes(set.id));
    const selected = unused || pool[Math.floor(Math.random() * pool.length)];

    return NextResponse.json({
      ...selected,
      id: `${moduleId}-rm-set-${Date.now()}`,
    });
  } catch (err: any) {
    console.error('Roadmap generation error:', err);
    return NextResponse.json({ error: err.message || 'Failed to generate roadmap' }, { status: 400 });
  }
}
