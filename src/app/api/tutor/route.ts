import { NextResponse } from 'next/server';

// Basic safety blocklist for middle-school safety
const BLOCKED_PATTERNS = [
  /password/i,
  /credit card/i,
  /phone number/i,
  /address/i,
  /kill/i,
  /suicide/i,
  /die/i,
  /weapon/i,
  /bomb/i,
  /porn/i,
  /sex/i,
  /drug/i,
  /alcohol/i,
  /beer/i,
];

export async function POST(req: Request) {
  try {
    const { question, subject, isQuizInProgress = false } = await req.json();

    if (typeof question !== 'string' || question.trim().length === 0) {
      return NextResponse.json(
        { error: 'Please enter a question.' },
        { status: 400 }
      );
    }

    const trimmed = question.trim();

    if (trimmed.length > 500) {
      return NextResponse.json(
        { error: 'Question is too long. Please ask in 1-2 simple sentences.' },
        { status: 400 }
      );
    }

    // Safety check on user input
    for (const pattern of BLOCKED_PATTERNS) {
      if (pattern.test(trimmed)) {
        return NextResponse.json({
          reply:
            "I am your friendly school study buddy! I can only help with school lessons like Maths, Science, English, Social Studies and Computers. Let's talk about our fun lessons! 🌸",
        });
      }
    }

    // Check if asking for direct quiz answers
    const isAskingForAnswers = /give me answer|tell me answer|what is answer|answer for question|quiz answer/i.test(trimmed);
    if (isAskingForAnswers || isQuizInProgress) {
      return NextResponse.json({
        reply:
          "I can't give the direct quiz answer, but here is a kind clue: think about the story or lesson rule we practiced! Take a gentle breath and try—you can do it! 🌟",
      });
    }

    const key = process.env.GROQ_API_KEY || process.env.OPENAI_API_KEY;

    // Encouraging offline fallback if no API key is set
    if (!key) {
      const fallbackReply = `That is a wonderful question about ${subject || 'our lesson'}! Remember that every topic is like a little plant in your garden. Read the short notes or explore the 3D learning game to see how it works! 🌿`;

      return NextResponse.json({ reply: fallbackReply });
    }

    const isGroq = key.startsWith('gsk_') || Boolean(process.env.GROQ_API_KEY);
    const endpoint =
      process.env.AI_BASE_URL ||
      (isGroq ? 'https://api.groq.com/openai/v1/chat/completions' : 'https://api.openai.com/v1/chat/completions');
    const model = process.env.AI_MODEL || (isGroq ? 'llama-3.3-70b-versatile' : 'gpt-4o-mini');

    const systemPrompt = `You are Helper, a kind, cheerful and patient AI study buddy for children in Classes 5, 6, and 7 (age 10-13) on a 3D educational gaming platform.
Rules:
1. Explain simply in short, friendly sentences in English (reading level: Class 5).
2. Answer length: maximum 100 words.
3. Use real-life analogies like sports, animals, space, school buses, kites, and science toys.
4. Always reply in clear, child-friendly English.
5. NEVER ask for or accept personal data (phone numbers, full names, addresses, passwords).
6. NEVER give full direct answers to a quiz in progress; provide a friendly guiding hint instead.
7. Politely refuse off-topic, unsafe, or adult questions and redirect to school subjects.
8. Tone: warm, encouraging, positive ('great curiosity', 'superpower', 'growing your garden').`;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: systemPrompt },
          {
            role: 'user',
            content: `Subject: ${subject || 'General School Studies'}\nStudent's Question: ${trimmed}`,
          },
        ],
        temperature: 0.6,
        max_tokens: 220,
      }),
    });

    if (!response.ok) {
      return NextResponse.json({
        reply: `That is a thoughtful question about ${subject || 'our lesson'}! Think of how it works step-by-step, or inspect the interactive 3D scene to discover the answer! 🌿`,
      });
    }

    const data = await response.json();
    const replyText =
      data.choices?.[0]?.message?.content?.trim() ||
      'Keep your curiosity shining! You are growing smarter every single day! 🌸';

    return NextResponse.json({ reply: replyText });
  } catch {
    return NextResponse.json(
      { error: 'Connection was interrupted. Please try asking again!' },
      { status: 500 }
    );
  }
}
