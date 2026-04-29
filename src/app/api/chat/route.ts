import { NextRequest, NextResponse } from 'next/server';
import { PERSONAS } from '@/lib/personas';
import { getChatResponse } from '@/lib/gemini';

export async function POST(req: NextRequest) {
  try {
    const { personaId, history } = await req.json();

    if (!history || !Array.isArray(history)) {
      return NextResponse.json(
        { error: 'Invalid history format' },
        { status: 400 }
      );
    }

    // Call getChatResponse which handles persona lookup and CoT internally
    const result = await getChatResponse(personaId, history);

    return NextResponse.json({ 
      text: result.text, 
      reasoning: result.reasoning 
    });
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
