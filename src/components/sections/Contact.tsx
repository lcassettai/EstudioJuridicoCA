import Image from 'next/image';
import ContactForm from '../ContactForm';
import CopyEmail from '../ui/CopyEmail';

function getContactUrl() {
  const value = process.env.NEXT_PUBLIC_CONTACT_URL?.trim();
  if (!value) return undefined;

  const isRailwayHost = /^[a-z0-9-]+\.up\.railway\.app(?:\/|$)/i.test(value);
  const url = new URL(isRailwayHost ? `https://${value}` : value);
  if (url.pathname === '/') url.pathname = '/api/contact';
  return url.href;
}

export default function Contact() {
  return (
    <section className="page-section" id="contact">
      <div className="container">
        <div className="contact-heading">
          <div className="contact-heading-copy">
            <h2 className="section-heading">El primer paso es conversar.</h2>
            <p>Contanos qué necesitás. Nuestro equipo se pondrá en contacto con vos.</p>
          </div>
          <Image
            className="contact-watermark"
            src="/img/logos/logoPpalPc.png"
            alt=""
            aria-hidden="true"
            width={240}
            height={279}
            sizes="(max-width: 600px) 150px, 240px"
          />
        </div>

        <div className="row section-contac-info">
          <div className="col-md-7">
            <h4>
              Posadas · Av. Uruguay 3184{' '}
              <a
                className="location-link"
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.google.com/maps/search/?api=1&query=-27.379324%2C-55.899302"
                aria-label="Ver ubicación de la oficina de Posadas en Google Maps"
              >
                Ver ubicación
              </a>
            </h4>
            <h4>
              Apóstoles · Av. Sarmiento 73{' '}
              <a
                className="location-link"
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.google.com/maps/search/?api=1&query=-27.9167403%2C-55.7521311"
                aria-label="Ver ubicación de la oficina de Apóstoles en Google Maps"
              >
                Ver ubicación
              </a>
            </h4>
            <p>
              Lunes a viernes<br />
              <CopyEmail email="cassettaiacostaasociados@gmail.com" />
            </p>
          </div>
          <div className="col-md-5">
            <div className="urgent-contact">
              <h4>Urgencias penales</h4>
              <p>Atención las 24 horas</p>
              <a href="#socios">Contactá a nuestros profesionales</a>
            </div>
          </div>
        </div>

        <ContactForm contactUrl={getContactUrl()} />
      </div>
    </section>
  );
}
