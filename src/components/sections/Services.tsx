import ServiceCard from '../ServiceCard';
import { services } from '../../data/services';
export default function Services() {
 return <section className="page-section" id="services"><div className="container"><div className="section-intro"><h2>Un equipo.<br/>Distintas especialidades.</h2><p>Encontrá el área que se relaciona con tu consulta y conocé cómo podemos acompañarte.</p></div><div className="services-grid">{services.map(service=><ServiceCard key={service.id} service={service}/>)}</div></div></section>;
}
