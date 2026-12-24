'use client';
import { useEffect } from 'react';
import * as CookieConsent from 'vanilla-cookieconsent';
import 'vanilla-cookieconsent/dist/cookieconsent.css';

type Choice = { cookie: CookieConsent.CookieValue };

// Proof of consent: random id, choices and policy version. The server adds the date.
function record({ cookie }: Choice) {
  fetch('/api/consent', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: cookie.consentId, categories: cookie.categories, version: '2026-11' }),
  });
}

export function CookieBanner() {
  useEffect(() => {
    CookieConsent.run({
      categories: {
        necessary: { enabled: true, readOnly: true },
        analytics: { autoClear: { cookies: [{ name: /^_ga/ }] } },
      },
      onFirstConsent: record,
      onChange: record,
      language: {
        default: 'en',
        translations: {
          en: {
            consentModal: {
              title: 'Cookies',
              description: 'We use Google Analytics to count visits, only if you agree. You can change your mind at any time from the footer. <a href="/cookies">Cookie policy</a>',
              acceptAllBtn: 'Accept all',
              acceptNecessaryBtn: 'Reject all',
              showPreferencesBtn: 'Choose',
            },
            preferencesModal: {
              title: 'Cookie settings',
              acceptAllBtn: 'Accept all',
              acceptNecessaryBtn: 'Reject all',
              savePreferencesBtn: 'Save my choice',
              sections: [
                { title: 'Necessary', description: 'Remembers your cookie choice.', linkedCategory: 'necessary' },
                { title: 'Analytics', description: 'Google Analytics. Cookies last 13 months, statistics are kept 14 months.', linkedCategory: 'analytics' },
              ],
            },
          },
        },
      },
    });
  }, []);
  return null;
}
