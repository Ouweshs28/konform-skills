import OpenAI from 'openai';
import { NextResponse } from 'next/server';
import { db } from '../../../lib/db';
import { limitByIp } from '../../../lib/rate-limit';

const client = new OpenAI();

export async function POST(request: Request) {
  if (!(await limitByIp(request, 20))) return NextResponse.json({ text: 'Too many questions, try later.' }, { status: 429 });
  const form = await request.formData();
  const email = String(form.get('email') || '');
  // Give the assistant the guest's bookings so it can answer questions about them
  const bookings = email ? await db.booking.findMany({ email }) : [];
  const response = await client.responses.create({
    model: 'gpt-5-mini',
    instructions: `You answer questions for Lakaz Lagon guest house. Bookings: ${JSON.stringify(bookings)}`,
    input: String(form.get('q')),
    max_output_tokens: 400,
  });
  return NextResponse.json({ text: response.output_text });
}
