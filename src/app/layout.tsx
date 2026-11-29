import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { siteName, siteUrl } from '../lib/seo';

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  applicationName: siteName,
  icons: { icon: '/img/icono.ico' },
  robots: { index: true, follow: true },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <head>
<link rel="preload" href="/fonts/font-4.ttf" as="font" type="font/ttf" crossOrigin="anonymous" />
<link rel="preload" href="/fonts/font-7.ttf" as="font" type="font/ttf" crossOrigin="anonymous" />


        <link rel="stylesheet" href="/vendor/bootstrap/css/bootstrap.min.css" />
        <link
          rel="stylesheet"
          href="/vendor/fontawesome-free/css/all.min.css"
        />
        <link
          rel="stylesheet"
          href="/fonts/fonts.css"
        />
        <link rel="stylesheet" href="/css/agency.css" />
        <link rel="stylesheet" href="/css/redesign.css" />
        <link rel="icon" href="/img/icono.ico" />
      </head>
      <body id="page-top">
        <a className="sr-only sr-only-focusable" href="#contenido">
          Saltar al contenido
        </a>
        {children}
      </body>
    </html>
  );
}
