import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getModuleQuiz } from '@/lib/question-bank';
import { courses } from '@/lib/curriculum';

const QuizRequestSchema = z.object({
  moduleId: z.string(),
  variant: z.string().optional().default('A'),
});

const McqSchema = z.object({
  id: z.string(),
  concept: z.string(),
  difficulty: z.enum(['Easy', 'Intermediate', 'Difficult']),
  question: z.string(),
  options: z.tuple([z.string(), z.string(), z.string(), z.string()]),
  answer: z.number().min(0).max(3),
  explanation: z.string(),
});

const GeneratedQuizSchema = z.object({
  variant: z.string(),
  mcq: z.array(McqSchema).length(10),
});

export async function POST(req: Request) {
  try {
    const rawBody = await req.json();
    const { moduleId, variant } = QuizRequestSchema.parse(rawBody);

    const apiKey = process.env.GROQ_API_KEY || process.env.OPENAI_API_KEY;
    const model = process.env.AI_MODEL || 'llama-3.3-70b-versatile';

    const [courseId] = moduleId.split('-');
    const course = courses.find((c) => c.id === courseId);
    const modDef = course?.modules.find((m) => m.id === moduleId);

    // 1. If AI is available, attempt AI generation with retry
    if (apiKey && modDef) {
      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          const prompt = `You are a school teacher creating a friendly quiz for students in grades 5-7 on "${modDef.title.en}".
Concepts: ${modDef.concepts.join(', ')}.
Requirements:
Generate 10 child-friendly MCQs: 4 Easy, 3 Intermediate, 3 Difficult. 4 options each, one correct 0-indexed answer, short kind explanation.

Output strictly valid JSON matching the schema:
{
  "variant": "${variant}",
  "mcq": [ ... 10 MCQs ... ]
}`;

          const aiRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${apiKey}`,
            },
            body: JSON.stringify({
              model,
              messages: [{ role: 'user', content: prompt }],
              temperature: 0.5,
              response_format: { type: 'json_object' },
            }),
          });

          if (aiRes.ok) {
            const data = await aiRes.json();
            const content = data.choices?.[0]?.message?.content;
            if (content) {
              const parsed = JSON.parse(content);
              const validated = GeneratedQuizSchema.parse(parsed);
              return NextResponse.json(validated);
            }
          }
        } catch (aiErr) {
          console.warn(`AI Quiz generation attempt ${attempt + 1} failed:`, aiErr);
        }
      }
    }

    // 2. Fall back to bundled question bank
    const bundled = getModuleQuiz(moduleId, variant === 'B' ? 'B' : 'A') || getModuleQuiz(moduleId, 'A');
    if (!bundled) {
      return NextResponse.json({ error: `Could not retrieve quiz for ${moduleId}` }, { status: 404 });
    }

    return NextResponse.json({
      variant: bundled.variant,
      mcq: bundled.mcq.slice(0, 10),
    });
  } catch (err: any) {
    console.error('Quiz generation error:', err);
    return NextResponse.json({ error: err.message || 'Quiz generation failed' }, { status: 400 });
  }
}
