import type { Metadata } from 'next';

// Set the production origin before deployment; never emit localhost canonicals.
export const siteUrl = process.env.SITE_URL
  ? new URL(process.env.SITE_URL).origin
  : undefined;
export const siteName = 'Cassettai & Acosta Asociados';
export const description =
  'Estudio jurídico en Posadas y Apóstoles, Misiones. Asesoramiento en derecho laboral, familia, penal, civil, jubilaciones y mediaciones. Consultanos.';

export function pageMetadata(
  title: string,
  summary: string,
  path: string,
): Metadata {
  const url = siteUrl ? new URL(path, siteUrl).href : undefined;
  return {
    title,
    description: summary,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      type: 'website',
      locale: 'es_AR',
      siteName,
      title,
      description: summary,
      url,
      images: siteUrl
        ? [{ url: `${siteUrl}/img/logos/logoPpalPc.png`, alt: siteName }]
        : undefined,
    },
    twitter: {
      card: 'summary',
      title,
      description: summary,
      images: siteUrl ? [`${siteUrl}/img/logos/logoPpalPc.png`] : undefined,
    },
  };
}
