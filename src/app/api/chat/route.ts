import { NextRequest, NextResponse } from 'next/server';
import { PERSONAS } from '@/lib/personas';
import { getGeminiChatResponse } from '@/lib/gemini';

export async function POST(req: NextRequest) {
  try {
    const { personaId, history } = await req.json();

    const persona = PERSONAS[personaId as keyof typeof PERSONAS];

    if (!persona) {
      return NextResponse.json(
        { error: 'Invalid persona ID' },
        { status: 400 }
      );
    }

    if (!history || !Array.isArray(history)) {
      return NextResponse.json(
        { error: 'Invalid history format' },
        { status: 400 }
      );
    }

    // Call getGeminiChatResponse which now handles CoT internally
    const result = await getGeminiChatResponse(persona.systemPrompt, history);

    if (typeof result === 'string') {
      return NextResponse.json({ text: result });
    } else {
      // result is an object { text, reasoning }
      return NextResponse.json({ text: result.text, reasoning: result.reasoning });
    }
  } catch (error: unknown) {
    console.error('Chat API Error:', error);
    const message = error instanceof Error ? error.message : 'Internal Server Error';
    const isRateLimit = message.includes('rate-limited') || message.includes('Rate limit');
    return NextResponse.json(
      { error: message },
      { status: isRateLimit ? 429 : 500 }
    );
  }
}
