import type { Metadata, Viewport } from 'next';
import './globals.css';
import PwaRegister from './PwaRegister';

export const metadata: Metadata = {
  metadataBase: new URL('https://historia.mibaso.de'),
  title: 'Historia – klassische Weltgeschichte',
  description:
    'Eine schnelle, chronologische Reise durch die klassische Weltgeschichte.',
  applicationName: 'Historia',
  manifest: '/manifest.webmanifest',
  appleWebApp: { capable: true, statusBarStyle: 'default', title: 'Historia' },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/favicon.svg',
    apple: '/icon-192.png',
  },
  openGraph: {
    title: 'Historia – klassische Weltgeschichte',
    description:
      'Von Narmer bis zur Gegenwart – kompakte Schlüsselszenen der Weltgeschichte.',
    type: 'website',
    locale: 'de_DE',
    images: ['/og.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Historia – klassische Weltgeschichte',
    description:
      'Von Narmer bis zur Gegenwart – kompakte Schlüsselszenen der Weltgeschichte.',
    images: ['/og.png'],
  },
};

export const viewport: Viewport = {
  themeColor: '#f8ecd4',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de">
      <head>
        {/* Besucherzählung (GoatCounter, ohne Cookies): zählt den Pfad mit Adresse.
            Einstellung zuerst setzen, dann count.js nachladen. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(!window.__mibasoZaehler){window.__mibasoZaehler=true;window.goatcounter={path:function(p){return location.host+p}};var s=document.createElement('script');s.async=true;s.src='//gc.zgo.at/count.js';s.setAttribute('data-goatcounter','https://mibaso.goatcounter.com/count');document.head.appendChild(s);}",
          }}
        />
      </head>
      <body>
        {children}
        <PwaRegister />
      </body>
    </html>
  );
}
