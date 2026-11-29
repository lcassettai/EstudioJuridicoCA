import {Collapse,CollapseTrigger} from '../ui/Interactions';

export default function Faq(){
return <>
<section className="page-section socios-section" id="faq">
<div className="container">
<div className="row">
<div className="col-lg-12 text-center">
<h2 className=" text-uppercase">{"Preguntas Frecuentes"}</h2>
<br  />
</div>
</div>
<div className="row">
<div className="col-md-12">
<div className="accordion" id="accordion">
<div className="card">
<div className="card-header" id="headingOne">
<h5 className="mb-0">
<CollapseTrigger target="collapseOne" className="btn btn-link btn-faq">{" Donde puedo consultar mis infracciones de tránsito? "}</CollapseTrigger>
</h5>
</div>
<Collapse id="collapseOne" className="collapse">
<div className="card-body">
<p >{"\n                      Ingresando a la web de \n                    "}<a target="_blank" href="https://monitoreovialmisiones.info/infracciones/consulta">{"Monitoreo Vial Misiones"}</a>{" podes ver las multas que tengas ingresando tu patente o tu CUIT.\n                    "}</p>
</div>
</Collapse>
</div>
<div className="card">
<div className="card-header" id="headingTwo">
<h5 className="mb-0">
<CollapseTrigger target="collapseTwo" className="btn btn-link collapsed btn-faq">{" Me despidieron, cuanto me corresponde de indemnización? "}</CollapseTrigger>
</h5>
</div>
<Collapse id="collapseTwo" className="collapse">
<div className="card-body">{" Podes calcular un estimativo de tu indemnización ingresando a este sitio\n                    "}<a href="https://segurosyriesgos.com.ar/calculadora-indemnizacion-despido/">{"\n                      Calculadora de indemnizaciones y despidos\n                    "}</a>
</div>
</Collapse>
</div>
</div>
</div>
</div>
</div>
</section>
</>;
}
