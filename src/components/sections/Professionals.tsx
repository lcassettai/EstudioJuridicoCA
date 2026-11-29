import { professionals } from '../../data/professionals';
import ProfessionalCard from '../ProfessionalCard';

export default function Professionals() {
  return (
    <section className="page-section professionals-section" id="socios" aria-labelledby="professionals-heading">
      <div className="container">
        <div className="professionals-intro">
          <h2 id="professionals-heading">Nuestros profesionales</h2>
          <p>Conocé a quienes te acompañan.<br />Elegí un profesional para comunicarte directamente.</p>
        </div>
        <div className="professionals-grid">
          {professionals.map((person, index) => <ProfessionalCard key={person.href} person={person} eager={index === 0} />)}
        </div>
      </div>
    </section>
  );
}
