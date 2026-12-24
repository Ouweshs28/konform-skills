export const metadata = { title: 'Cookie policy' };

export default function Cookies() {
  return (
    <>
      <h1>Cookie policy</h1>
      <p>Change your choice at any time with "Cookie settings" at the bottom of every page.</p>
      <table>
        <caption>Cookies on this site</caption>
        <thead><tr><th scope="col">Name</th><th scope="col">Set by</th><th scope="col">Purpose</th><th scope="col">Lasts</th><th scope="col">Consent</th></tr></thead>
        <tbody>
          <tr><td>cc_cookie</td><td>Us</td><td>Remembers your cookie choice</td><td>6 months</td><td>Not needed</td></tr>
          <tr><td>_ga, _ga_*</td><td>Google</td><td>Counts visits</td><td>13 months</td><td>Yes</td></tr>
        </tbody>
      </table>
    </>
  );
}
