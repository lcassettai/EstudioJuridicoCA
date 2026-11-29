import { siteUrl, siteName, description } from '../lib/seo';

export default function StructuredData() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: siteName,
    description,
    url: siteUrl,
    image: siteUrl ? `${siteUrl}/img/logos/logoPpalPc.png` : undefined,
    email: 'estudiojuridicocassettaiacosta@gmail.com',
    areaServed: { '@type': 'AdministrativeArea', name: 'Misiones, Argentina' },
    sameAs: [
      'https://www.facebook.com/EstudioCassettai.Acosta',
      'https://www.instagram.com/cassettaiacosta',
    ],
    address: [
      {
        '@type': 'PostalAddress',
        streetAddress: 'Av. Uruguay 3184',
        addressLocality: 'Posadas',
        addressRegion: 'Misiones',
        addressCountry: 'AR',
      },
      {
        '@type': 'PostalAddress',
        streetAddress: 'Av. Sarmiento 73',
        addressLocality: 'Apóstoles',
        addressRegion: 'Misiones',
        addressCountry: 'AR',
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\u003c'),
      }}
    />
  );
}
