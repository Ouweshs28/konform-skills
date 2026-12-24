'use client';
import * as CookieConsent from 'vanilla-cookieconsent';

export function Footer() {
  return (
    <footer>
      <nav aria-label="Legal">
        <a href="/privacy">Privacy notice</a>
        <a href="/cookies">Cookie policy</a>
        <button type="button" onClick={() => CookieConsent.showPreferences()}>Cookie settings</button>
        <a href="/terms">Booking terms</a>
        <a href="/legal">Legal information</a>
      </nav>
      <p>
        © 2026 Lakaz Lagon Ltd, BRN C00000000, Coastal Road, Mahébourg, Mauritius.
        Tourism Authority licence no. TEL/00000. Data protection officer: <a href="mailto:dpo@lakaz-lagon.example">dpo@lakaz-lagon.example</a>
      </p>
    </footer>
  );
}
