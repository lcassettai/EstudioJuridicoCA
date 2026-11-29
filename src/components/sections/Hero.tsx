import Image from 'next/image';
import { ModalTrigger } from '../ui/Interactions';

export default function Hero() {
  return (
    <header className="home-hero">
      <div className="hero-copy">
        <p className="hero-location">Abogados en Posadas y Apóstoles</p>
        <h1>La tranquilidad de estar bien asesorado.</h1>
        <p className="hero-description">
          Escuchamos tu situación. Estudiamos cada detalle. Te acompañamos en las decisiones que importan.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#contact">Contanos tu consulta</a>
          <ModalTrigger target="videoModal" className="presentation-link">
            <span aria-hidden="true">▷</span> Conocé el estudio
          </ModalTrigger>
        </div>
        <div className="hero-signature">
          Cassettai &amp; Acosta Asociados <span>Un equipo. Tu respaldo.</span>
        </div>
      </div>
      <figure className="hero-photo">
        <Image
          src="/img/about/oficina3.jpeg"
          alt="Un espacio para conversar: oficina de Cassettai y Acosta"
          fill
          sizes="(max-width: 800px) 100vw, 48vw"
          loading="eager"
          fetchPriority="high"
        />
      </figure>
      <div className="hero-bottom">
        <span>Asesoramiento a personas y empresas</span>
        <a href="#contact">Urgencias penales · Atención las 24 horas</a>
      </div>
    </header>
  );
}
