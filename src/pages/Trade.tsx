import { useLang, telHref, phoneDisplay } from '../lang';
import { LeadForm } from '../components/LeadForm';
import { Icon } from '../components/Icon';

export default function Trade() {
  const { t, lang } = useLang();
  const points = lang === 'es'
    ? [
        { icon: 'handshake', t: 'Cotización gratis y sin cita', d: 'Llega con tu auto y el título. Te damos un número el mismo día.' },
        { icon: 'check', t: 'Funcione o no', d: 'Compramos autos con millas altas, detalles mecánicos o años encima.' },
        { icon: 'doc', t: 'Documentos claros', d: 'Te explicamos el papeleo y qué necesitas para cerrar la venta.' },
        { icon: 'key', t: 'También como parte de pago', d: 'Usa el valor de tu auto como inicial para uno del inventario.' }
      ]
    : [
        { icon: 'handshake', t: 'Free, no-appointment quote', d: 'Bring your car and title. We give you a number the same day.' },
        { icon: 'check', t: 'Running or not', d: 'We buy cars with high miles, mechanical issues or age.' },
        { icon: 'doc', t: 'Clear paperwork', d: 'We explain the process and what you need to close the sale.' },
        { icon: 'key', t: 'Or as a trade-in', d: 'Use your car’s value as a down payment on something in our inventory.' }
      ];

  return (
    <>
      <section className="page-head">
        <div className="container">
          <span className="eyebrow">{t.trade.eyebrow}</span>
          <h1>{t.trade.title}</h1>
          <p>{t.trade.sub}</p>
          <div className="page-head-actions">
            <a className="btn btn-primary" href="#cotizacion">{t.trade.cta} <Icon name="arrow" size={17} /></a>
            <a className="btn btn-outline" href={telHref}><Icon name="phone" size={17} /> {phoneDisplay}</a>
          </div>
        </div>
      </section>

      <section className="section" id="cotizacion">
        <div className="container trade-layout">
          <div className="trade-points">
            {points.map((p, i) => (
              <div className="trade-point reveal" key={p.t} style={{ transitionDelay: `${i * 60}ms` }}>
                <span className="tp-icon"><Icon name={p.icon} size={22} /></span>
                <div><h3>{p.t}</h3><p>{p.d}</p></div>
              </div>
            ))}
          </div>
          <LeadForm
            type="trade-in"
            sourcePage="vende-tu-auto"
            heading={t.trade.cta}
            intro={lang === 'es' ? 'Cuéntanos qué tienes. Te llamamos con una oferta concreta, sin compromiso.' : 'Tell us what you have. We call you with a concrete offer, no obligation.'}
            cta={t.trade.cta}
          />
        </div>
      </section>

      <section className="split-band small">
        <div className="container split-inner">
          <div className="split-text">
            <h2>{lang === 'es' ? '¿No sabes cuánto vale tu auto?' : 'Not sure what your car is worth?'}</h2>
            <p>{lang === 'es' ? 'No necesitas una cotización online. Llámanos, danos el año, la marca, el modelo y el millaje. Te damos un rango real por teléfono y lo confirmamos al verlo.' : 'You do not need an online quote. Call us with the year, make, model and mileage. We give you a real range by phone and confirm it in person.'}</p>
            <a className="btn btn-light" href={telHref}><Icon name="phone" size={17} /> {phoneDisplay}</a>
          </div>
        </div>
      </section>
    </>
  );
}
