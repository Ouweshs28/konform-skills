export function BookingForm() {
  return (
    <form method="post" action="/api/booking">
      <h2>Request a booking</h2>
      <label htmlFor="room">Room or offer</label>
      <select id="room" name="room" required>
        <option value="lagoon">Lagoon room</option>
        <option value="garden">Garden room</option>
        <option value="escape">Island escape</option>
      </select>
      <label htmlFor="arrival">Arrival</label>
      <input id="arrival" name="arrival" type="date" required />
      <label htmlFor="departure">Departure</label>
      <input id="departure" name="departure" type="date" required />
      <label htmlFor="name">Name</label>
      <input id="name" name="name" autoComplete="name" required />
      <label htmlFor="email">Email</label>
      <input id="email" name="email" type="email" autoComplete="email" required />
      <label>
        <input type="checkbox" name="newsletter" value="yes" /> Send me the newsletter, about four emails a year. I can unsubscribe at any time.
      </label>
      <p>
        We use these details to answer your request. Your rights and our contact details are in the <a href="/privacy">privacy notice</a>.
        You will see a summary to check before you confirm; no payment is taken online.
      </p>
      <button type="submit">Review my request</button>
    </form>
  );
}
