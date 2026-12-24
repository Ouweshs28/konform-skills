import { NextResponse } from 'next/server';
import { db } from '../../../lib/db';
import { sendMail } from '../../../lib/mail';
import { limitByIp } from '../../../lib/rate-limit';

export async function POST(request: Request) {
  if (!(await limitByIp(request, 10))) return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
  const form = await request.formData();
  const booking = await db.booking.create({
    room: String(form.get('room')),
    arrival: String(form.get('arrival')),
    departure: String(form.get('departure')),
    name: String(form.get('name')),
    email: String(form.get('email')),
    newsletter: form.get('newsletter') === 'yes',
    newsletter_wording: form.get('newsletter') === 'yes' ? 'booking-form-2026-11' : null,
  });
  console.log('booking request', booking.id);
  const reviewUrl = new URL(`/booking/${booking.public_token}/review`, request.url);
  await sendMail(booking.email, 'booking-review', { publicUrl: reviewUrl.href, brn: 'C00000000', legalName: 'Lakaz Lagon Ltd' });
  return NextResponse.redirect(reviewUrl, 303);
}
