import Image from 'next/image';
import { professionals } from '../data/professionals';

type Professional = (typeof professionals)[number];

export default function ProfessionalCard({ person, eager = false }: { person: Professional; eager?: boolean }) {
  const name = person.name.map(part => part.trim()).join(' ');
  const telephone = person.href.replace('https://wa.me/', '+');

  return (
    <article className="professional-profile">
      <div className="professional-portrait">
        <Image
          width={400}
          height={400}
          sizes="(max-width: 600px) 90vw, (max-width: 950px) 44vw, 360px"
          src={person.image}
          quality={90}
          loading={eager ? 'eager' : 'lazy'}
          className={`professional-photo${person.image.includes('matias-caballero') ? ' professional-photo--matias' : ''}`}
          alt={name}
        />
      </div>
      <div className="professional-info">
        <h3 className="professional-name">{person.name.map((part, index) => (
          <span key={index}>{part.trim().toLocaleLowerCase('es')}</span>
        ))}</h3>
        <p className="professional-phone">{person.phone}</p>
        <div className="professional-contact">
          <span>Contactar</span>
          <div className="professional-actions">
            <a href={person.href} target="_blank" rel="noopener noreferrer" aria-label={`Escribir por WhatsApp a ${name}`} title="WhatsApp">
              <i className="fab fa-whatsapp" aria-hidden="true" />
            </a>
            <a href={`tel:${telephone}`} aria-label={`Llamar a ${name} al ${person.phone}`} title="Llamar">
              <i className="fas fa-phone" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
