import '@fontsource/inter/400.css';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { CookieBanner } from '../components/CookieBanner';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';

export const metadata: Metadata = {
  title: { default: 'Lakaz Lagon, guest house in Mahébourg', template: '%s | Lakaz Lagon' },
  description: 'Six rooms on the lagoon in Mahébourg, Mauritius.',
};

const analyticsInit = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-LAGON00000', { cookie_expires: 34128000 });`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* Inert until the visitor accepts "analytics" in the banner */}
        <script
          type="text/plain"
          data-category="analytics"
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-LAGON00000"
        />
        <script type="text/plain" data-category="analytics" dangerouslySetInnerHTML={{ __html: analyticsInit }} />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}
