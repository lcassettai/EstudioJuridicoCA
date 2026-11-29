import { services } from '../data/services';
import { ModalTrigger } from './ui/Interactions';
export default function ServiceCard({service}:{service:(typeof services)[number]}) {
 return <ModalTrigger target={service.id} className="practice-link"><h3>{service.title.join(' ')}</h3><span aria-hidden="true">+</span></ModalTrigger>;
}
