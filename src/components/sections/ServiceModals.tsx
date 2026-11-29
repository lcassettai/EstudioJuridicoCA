import {Modal,ModalClose} from '../ui/Interactions';

function PracticeList({ items }: { items: string[] }) {
  return (
    <ul className="practice-detail-list">
      {items.map(item => (
        <li key={item}>
          <i className="fas fa-balance-scale" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ServiceModals(){
return <>
<Modal id="mediaciones" className="portfolio-modal modal fade" welcome={false}>
<div className="modal-dialog">
<div className="modal-content">
<div className="practice-cover" id="service-mediaciones-modal" aria-hidden="true" />
<div className="container">
<div className="row">
<div className="col-lg-8 mx-auto">
<div className="modal-body">
<h2 className="text-uppercase">{"Mediacion Publicas y Privadas"}</h2>
<p >{"La mediación es un método tendiente a la resolución del conflicto a través de la asistencia de un tercero neutral, el mediador . El mediador es un tercero neutral e imparcial, cuya tarea es conducir el proceso de mediación sin interferir en la voluntad de las partes, colaborando para que las mismas logren comunicarse convenientemente y así arribar a la resolución del conflicto. Es un proceso rápido y económico en el cual las partes son escuchadas y respetadas como legítimos dueños del proceso y los protagonistas principales en la búsqueda de una solución al problema que los afecta, todo esto se logra gracias a la conducción del mediador profesional entrenado para ello"}</p>
<ModalClose className="btn btn-primary">
Cerrar</ModalClose>
</div>
</div>
</div>
</div>
</div>
</div>
</Modal>

<Modal id="derecho-laboral" className="portfolio-modal modal fade" welcome={false}>
<div className="modal-dialog">
<div className="modal-content">
<div className="practice-cover" id="service-laboral-modal" aria-hidden="true" />
<div className="container">
<div className="row">
<div className="col-lg-8 mx-auto">
<div className="modal-body">
<h2 className="text-uppercase">{"Derecho Laboral"}</h2>
<PracticeList items={['Despidos', 'Actualización de haberes', 'Accidentes laborales', 'Accidente in itinere']} />
<ModalClose className="btn btn-primary">
Cerrar</ModalClose>
</div>
</div>
</div>
</div>
</div>
</div>
</Modal>

<Modal id="derecho-familia" className="portfolio-modal modal fade" welcome={false}>
<div className="modal-dialog">
<div className="modal-content">
<div className="practice-cover" id="service-familia-modal" aria-hidden="true" />
<div className="container">
<div className="row">
<div className="col-lg-8 mx-auto">
<div className="modal-body">
<h2 className="text-uppercase">{"Derecho de familia"}</h2>
<PracticeList items={['Alimentos', 'Filiaciones', 'Divorcios', 'Adopciones', 'Tenencias']} />
<ModalClose className="btn btn-primary">
Cerrar</ModalClose>
</div>
</div>
</div>
</div>
</div>
</div>
</Modal>

<Modal id="jubilaciones" className="portfolio-modal modal fade" welcome={false}>
<div className="modal-dialog">
<div className="modal-content">
<div className="practice-cover" id="service-jubilados-modal" aria-hidden="true" />
<div className="container">
<div className="row">
<div className="col-lg-8 mx-auto">
<div className="modal-body">
<h2 className="text-uppercase">{"Jubilaciones y Pensiones"}</h2>
<PracticeList items={['Jubilación con y sin aporte', 'Pensión por fallecimiento', 'Retiro por invalidez']} />
<ModalClose className="btn btn-primary">
Cerrar</ModalClose>
</div>
</div>
</div>
</div>
</div>
</div>
</Modal>

<Modal id="empresas" className="portfolio-modal modal fade" welcome={false}>
<div className="modal-dialog">
<div className="modal-content">
<div className="practice-cover" id="service-empresas-modal" aria-hidden="true" />
<div className="container">
<div className="row">
<div className="col-lg-8 mx-auto">
<div className="modal-body">
<h2 className="text-uppercase">{"Asesoramiento de Empresas"}</h2>
<PracticeList items={['Recupero de cartera', 'Asistencia en audiencia de defensa del consumidor de todo tipo', 'Asesoramiento de cualquier índole jurídica']} />
<ModalClose className="btn btn-primary">
Cerrar</ModalClose>
</div>
</div>
</div>
</div>
</div>
</div>
</Modal>

<Modal id="civil" className="portfolio-modal modal fade" welcome={false}>
<div className="modal-dialog">
<div className="modal-content">
<div className="practice-cover" id="service-civil-modal" aria-hidden="true" />
<div className="container">
<div className="row">
<div className="col-lg-8 mx-auto">
<div className="modal-body">
<h2 className="text-uppercase">{"Derecho Civil"}</h2>
<PracticeList items={['Usucapión', 'Sucesiones', 'Redacción de contratos', 'Demandas de daños y perjuicios', 'Juicios ejecutivos']} />
<ModalClose className="btn btn-primary">
Cerrar</ModalClose>
</div>
</div>
</div>
</div>
</div>
</div>
</Modal>

<Modal id="penal" className="portfolio-modal modal fade" welcome={false}>
<div className="modal-dialog">
<div className="modal-content">
<div className="practice-cover" id="service-esposas-modal" aria-hidden="true" />
<div className="container">
<div className="row">
<div className="col-lg-8 mx-auto">
<div className="modal-body">
<h2 className="text-uppercase">{"Derecho Penal"}</h2>
<PracticeList items={['Excarcelación', 'Actuación hasta la clausura de la instrucción', 'Actuación hasta la sentencia']} />
<ModalClose className="btn btn-primary">
Cerrar</ModalClose>
</div>
</div>
</div>
</div>
</div>
</div>
</Modal>

<Modal id="delitos_informaticos" className="portfolio-modal modal fade" welcome={false}>
<div className="modal-dialog">
<div className="modal-content">
<div className="practice-cover" id="service-informatico-modal" aria-hidden="true" />
<div className="container">
<div className="row">
<div className="col-lg-8 mx-auto">
<div className="modal-body">
<h2 className="text-uppercase">{"Delitos Informáticos"}</h2>
<PracticeList items={['Difusión de imágenes y contenido íntimo sin consentimiento', 'Calumnias e injurias', 'Ransomware', 'Estafas informáticas', 'Acceso ilegítimo a sistemas informáticos', 'Violación de comunicaciones electrónicas', 'Extorsión y hostigamiento', 'Difamación']} />
<ModalClose className="btn btn-primary">
Cerrar</ModalClose>
</div>
</div>
</div>
</div>
</div>
</div>
</Modal>

<Modal id="accidentes" className="portfolio-modal modal fade" welcome={false}>
<div className="modal-dialog">
<div className="modal-content">
<div className="practice-cover" id="service-accidente-modal" aria-hidden="true" />
<div className="container">
<div className="row">
<div className="col-lg-8 mx-auto">
<div className="modal-body">
<h2 className="text-uppercase">{"Accidentes de Tránsito"}</h2>
<PracticeList items={['Reclamos extrajudiciales', 'Demandas por daños y perjuicios']} />
<ModalClose className="btn btn-primary">
Cerrar</ModalClose>
</div>
</div>
</div>
</div>
</div>
</div>
</Modal>

<Modal id="multas" className="portfolio-modal modal fade" welcome={false}>
<div className="modal-dialog">
<div className="modal-content">
<div className="practice-cover" id="service-multas-modal" aria-hidden="true" />
<div className="container">
<div className="row">
<div className="col-lg-8 mx-auto">
<div className="modal-body">
<h2 className="text-uppercase">{"Multas y Foto Multas"}</h2>
<PracticeList items={['Actas de tránsito', 'Actas de comercio', 'Foto multas', 'Actas de nocturnidad', 'Clausuras']} />
<ModalClose className="btn btn-primary">
Cerrar</ModalClose>
</div>
</div>
</div>
</div>
</div>
</div>
</Modal>
<Modal id="videoModal" className="modal fade video-modal">
<div className="modal-dialog modal-lg" role="document">
<div className="modal-content">
<div className="modal-header">
<div>
<p className="video-modal-kicker">Cassettai &amp; Acosta</p>
<h2 className="modal-title" id="videoModalLabel">Conocé el estudio</h2>
</div>
</div>
<div className="modal-body">
<video id="customVideo" controls autoPlay muted preload="none">
<source src="/img/clip.mp4" type="video/mp4" />{"\n                Tu navegador no soporta reproducción de video.\n              "}</video>
</div>
<div className="modal-footer">
<ModalClose className="btn btn-primary">Cerrar</ModalClose>
</div>
</div>
</div>
</Modal>


</>;
}
