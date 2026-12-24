export const metadata = { title: 'Privacy notice' };

export default function Privacy() {
  return (
    <>
      <h1>Privacy notice</h1>
      <p>Version of 1 November 2026. Lakaz Lagon Ltd, Coastal Road, Mahébourg, Mauritius, is the controller, registered with the Data Protection Office. Data protection officer: dpo@lakaz-lagon.example, +230 5000 0000. Representative in the EU: Example Rep SAS, 1 rue Exemple, 75001 Paris, France. Representative in the UK: Example Rep Ltd, 1 Example Street, London.</p>

      <h2>What we use and why</h2>
      <ul>
        <li>Booking requests (room, dates, name, email): to answer you and prepare the contract. Without them we cannot book your room.</li>
        <li>Newsletter (email): only with your consent. Unsubscribe in every message.</li>
        <li>Google Analytics (online identifiers, pages seen): only with your consent.</li>
        <li>Invoices: to meet our tax obligations.</li>
      </ul>

      <h2 id="candidates">Job applicants</h2>
      <p>We use your CV to assess your application (steps before a contract) and delete it after six months.</p>

      <h2>Who receives it</h2>
      <p>Our host (Example Cloud, Germany), our email provider (Example Mail, Ireland), Sentry (United States) for error reports without personal data, and Google (United States) for analytics. We do not sell data.</p>

      <h2>Transfers outside Mauritius</h2>
      <p>These providers are outside Mauritius. We rely on contractual safeguards filed with the Data Protection Commissioner. Ask our data protection officer for a copy.</p>

      <h2>How long we keep it</h2>
      <p>Declined requests: 6 months. Stays and invoices: 5 years. Newsletter: until you unsubscribe. Analytics: 14 months.</p>

      <h2>Your rights</h2>
      <p>You can ask for access to your data, a correction, erasure or restriction, object to its use, and withdraw consent at any time. If EU or UK law applies to you, you can also ask for a portable copy. Write to our data protection officer: it is free and we answer within one month. We make no automated decisions about you.</p>
      <p>You can complain to the Data Protection Commissioner in Mauritius (https://dataprotection.govmu.org), or to your own authority, such as the CNIL in France or the Information Commission in the UK.</p>
    </>
  );
}
