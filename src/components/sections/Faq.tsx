import { Collapse, CollapseTrigger } from '../ui/Interactions';

export default function Faq() {
  return (
    <section className="page-section" id="faq" aria-labelledby="faq-heading">
      <div className="container">
        <div className="faq-heading">
          <h2 id="faq-heading">Preguntas frecuentes</h2>
        </div>

        <div className="accordion" id="accordion">
          <div className="card">
            <div className="card-header" id="headingOne">
              <h3>
                <CollapseTrigger target="collapseOne" className="btn btn-link btn-faq">
                  ¿Dónde puedo consultar mis infracciones de tránsito?
                </CollapseTrigger>
              </h3>
            </div>
            <Collapse id="collapseOne" className="collapse">
              <div className="card-body">
                <p>
                  En la web de{' '}
                  <a href="https://monitoreovialmisiones.info/infracciones/consulta" target="_blank" rel="noopener noreferrer">
                    Monitoreo Vial Misiones
                  </a>{' '}
                  podés consultar las multas con tu patente o CUIT.
                </p>
              </div>
            </Collapse>
          </div>

          <div className="card">
            <div className="card-header" id="headingTwo">
              <h3>
                <CollapseTrigger target="collapseTwo" className="btn btn-link btn-faq">
                  Me despidieron, ¿cuánto me corresponde de indemnización?
                </CollapseTrigger>
              </h3>
            </div>
            <Collapse id="collapseTwo" className="collapse">
              <div className="card-body">
                <p>
                  Podés calcular un monto estimado con la{' '}
                  <a href="https://segurosyriesgos.com.ar/calculadora-indemnizacion-despido/" target="_blank" rel="noopener noreferrer">
                    calculadora de indemnizaciones y despidos
                  </a>.
                </p>
              </div>
            </Collapse>
          </div>
        </div>
      </div>
    </section>
  );
}
