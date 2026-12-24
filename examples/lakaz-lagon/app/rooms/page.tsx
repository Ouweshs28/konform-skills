import { BookingForm } from '../../components/BookingForm';

const rooms = [
  { id: 'lagoon', name: 'Lagoon room', mur: 5200, eur: 98 },
  { id: 'garden', name: 'Garden room', mur: 4100, eur: 77 },
];

export const metadata = { title: 'Rooms and prices' };

export default function Rooms() {
  return (
    <>
      <h1>Rooms and prices</h1>
      <p>Prices per night for two people, VAT INCLUSIVE, breakfast included. The tourist fee of EUR 3 per person per night is collected at check-in from non-resident guests aged 12 and over.</p>
      <ul>
        {rooms.map((r) => (
          <li key={r.id}>
            <h2>{r.name}</h2>
            <p>Rs {r.mur.toLocaleString('en-MU')} (about EUR {r.eur}; you are charged in rupees)</p>
          </li>
        ))}
      </ul>
      <section aria-labelledby="offer">
        <h2 id="offer">Island escape</h2>
        <p>5 nights in the Lagoon room, airport transfer, a 4-day car hire and a day trip to Île aux Aigrettes: Rs 48,900 VAT INCLUSIVE, booked and paid together.</p>
      </section>
      <BookingForm />
    </>
  );
}
