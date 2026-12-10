import { useLang, telHref, phoneDisplay, mapsHref } from '../lang';
import { LeadForm } from '../components/LeadForm';
import { Icon } from '../components/Icon';

export default function Service() {
  const { t, lang } = useLang();
  const services = lang === 'es'
    ? ['Aceite y filtros', 'Frenos y suspensión', 'Diagnóstico de check engine', 'Aire acondicionado', 'Revisión antes de compra', 'Mantenimiento general']
    : ['Oil and filters', 'Brakes and suspension', 'Check engine diagnostics', 'Air conditioning', 'Pre-purchase inspection', 'General maintenance'];

  return (
    <>
      <section className="page-head">
        <div className="container">
          <span className="eyebrow">{t.service.eyebrow}</span>
          <h1>{t.service.title}</h1>
          <p>{t.service.sub}</p>
          <div className="page-head-actions">
            <a className="btn btn-primary" href="#cita">{t.service.cta} <Icon name="arrow" size={17} /></a>
            <a className="btn btn-outline" href={telHref}><Icon name="phone" size={17} /> {phoneDisplay}</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container service-layout">
          <div className="service-info">
            <div className="info-card">
              <span className="info-icon"><Icon name="clock" size={22} /></span>
              <h3>{t.visit.serviceHours}</h3>
              <p className="pre">{t.visit.serviceHoursVal}</p>
              <p className="muted">{t.service.manager}</p>
            </div>
            <div className="info-card">
              <span className="info-icon"><Icon name="wrench" size={22} /></span>
              <h3>{lang === 'es' ? 'Qué hacemos' : 'What we do'}</h3>
              <ul className="plain-list">{services.map((s) => <li key={s}><Icon name="check" size={14} /> {s}</li>)}</ul>
            </div>
            <div className="info-card accent">
              <span className="info-icon light"><Icon name="map" size={22} /></span>
              <h3>{lang === 'es' ? 'En el mismo lote donde compraste' : 'At the same lot where you bought'}</h3>
              <p>304 Fareway Dr, Smithfield, NC 27577</p>
              <a className="inline-link" href={mapsHref} target="_blank" rel="noreferrer">{t.visit.directions} <Icon name="arrow" size={14} /></a>
            </div>
          </div>
          <div id="cita">
            <LeadForm
              type="service"
              sourcePage="servicio"
              heading={t.service.cta}
              intro={lang === 'es' ? 'Dinos qué necesita tu auto y cuándo te queda bien. Te confirmamos la cita por teléfono.' : 'Tell us what your car needs and when works for you. We confirm the appointment by phone.'}
              cta={t.service.cta}
            />
          </div>
        </div>
      </section>
    </>
  );
}
