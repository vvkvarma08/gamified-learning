import { NextResponse } from 'next/server';
import { courses } from '@/lib/curriculum';

export async function POST(req: Request) {
  try {
    const { moduleId, explanation } = await req.json();

    if (!explanation || typeof explanation !== 'string' || explanation.trim().length < 8) {
      return NextResponse.json(
        {
          error: 'Please share your explanation in 2-3 simple sentences.',
        },
        { status: 400 }
      );
    }

    const trimmed = explanation.trim();

    // Find module info
    const course = courses.find((c) => c.modules.some((m) => m.id === moduleId));
    const mod = course?.modules.find((m) => m.id === moduleId);
    const modTitle = mod ? mod.title.en : 'this topic';

    // Calculate stars based on explanation richness
    const wordCount = trimmed.split(/\s+/).length;
    let stars: 1 | 2 | 3 = 2;
    if (wordCount >= 20) stars = 3;
    else if (wordCount >= 10) stars = 2;
    else stars = 1;

    const key = process.env.GROQ_API_KEY || process.env.OPENAI_API_KEY;

    if (key && mod) {
      try {
        const isGroq = key.startsWith('gsk_') || Boolean(process.env.GROQ_API_KEY);
        const endpoint =
          process.env.AI_BASE_URL ||
          (isGroq ? 'https://api.groq.com/openai/v1/chat/completions' : 'https://api.openai.com/v1/chat/completions');
        const model = process.env.AI_MODEL || (isGroq ? 'llama-3.3-70b-versatile' : 'gpt-4o-mini');

        const prompt = `A school student in grade 5-7 explained their understanding of "${modTitle}" in English:
"${trimmed}"

Respond in English with strictly valid JSON:
{
  "goodPoint": "One specific encouraging thing they explained well (under 25 words)",
  "gentleQuestion": "One gentle curious question to think further (under 20 words)",
  "stars": ${stars}
}`;

        const aiRes = await fetch(endpoint, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${key}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model,
            temperature: 0.4,
            response_format: { type: 'json_object' },
            messages: [{ role: 'user', content: prompt }],
          }),
        });

        if (aiRes.ok) {
          const data = await aiRes.json();
          const parsed = JSON.parse(data.choices?.[0]?.message?.content || '{}');
          if (parsed.goodPoint && parsed.gentleQuestion) {
            return NextResponse.json({
              goodPoint: parsed.goodPoint,
              gentleQuestion: parsed.gentleQuestion,
              stars: parsed.stars || stars,
              evidenceWeight: 0.25,
            });
          }
        }
      } catch (aiErr) {
        console.warn('AI Teach-Back error, using fallback:', aiErr);
      }
    }

    // Kind, child-encouraging fallback
    const fallbackGoodPoint = `You explained "${modTitle}" clearly and creatively in your own wonderful words! 🌟`;
    const fallbackQuestion = 'One curious thought: Can you think of one real-life example of this at home or school? 🤔';

    return NextResponse.json({
      goodPoint: fallbackGoodPoint,
      gentleQuestion: fallbackQuestion,
      stars,
      evidenceWeight: 0.25,
    });
  } catch {
    return NextResponse.json(
      { error: 'Could not evaluate explanation at this moment.' },
      { status: 500 }
    );
  }
}
