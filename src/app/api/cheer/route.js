import { NextResponse } from 'next/server';
import { Groq } from 'groq-sdk';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY || 'placeholder',
});

export async function POST(req) {
  try {
    const body = await req.json();
    const { content } = body;

    if (!content) {
      return NextResponse.json({ error: 'Content is required' }, { status: 400 });
    }

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are a warm, empathetic friend. Read the user\'s gratitude journal and write a short, extremely encouraging and sweet response in Korean (1~3 sentences). Validate their feelings and cheer them on. Do not use markdown like bold, and do not put quotes around the response. Just pure text.',
        },
        {
          role: 'user',
          content: content,
        },
      ],
      model: 'llama3-8b-8192',
      temperature: 0.7,
      max_tokens: 150,
    });

    const aiMessage = completion.choices[0]?.message?.content || '항상 응원합니다! 오늘도 고생 많으셨어요.';

    return NextResponse.json({ ai_response: aiMessage });
  } catch (error) {
    console.error('Groq API Error:', error);
    return NextResponse.json({ error: 'Failed to generate AI response' }, { status: 500 });
  }
}
