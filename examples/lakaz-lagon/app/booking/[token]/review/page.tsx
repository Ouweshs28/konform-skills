import { db } from '../../../../lib/db';
import { total } from '../../../../lib/prices';

export const metadata = { title: 'Check your request' };

export default async function Review({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const valid = /^[0-9a-f-]{36}$/i.test(token);
  const booking = valid && (await db.booking.findByToken(token));
  if (!booking) return <h1>Booking not found</h1>;
  return (
    <>
      <h1>Check your request</h1>
      <p>{booking.room}, from {booking.arrival} to {booking.departure}, for {booking.name} ({booking.email}).</p>
      <p>Total to pay at check-in: Rs {total(booking).toLocaleString('en-MU')} VAT INCLUSIVE. Non-resident guests aged 12 and over also pay the tourist fee of EUR 3 per person per night.</p>
      <p>Lakaz Lagon Ltd, BRN C00000000. <a href="/terms">Booking terms</a></p>
      <form method="post" action={`/api/booking/${token}/confirm`}>
        <a href={`/rooms?edit=${token}`}>Correct my request</a>
        <button type="submit">Confirm my booking (you pay at check-in)</button>
      </form>
    </>
  );
}
