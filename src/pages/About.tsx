import { Link } from 'react-router-dom';
import { useLang, telHref, phoneDisplay } from '../lang';
import { Icon } from '../components/Icon';

export default function About() {
  const { t, lang } = useLang();
  return (
    <>
      <section className="page-head about-head">
        <div className="container about-head-inner">
          <div>
            <span className="eyebrow">{lang === 'es' ? 'Nosotros' : 'About us'}</span>
            <h1>{t.about.title}</h1>
            <p className="lead">{t.about.lead}</p>
          </div>
          <div className="about-badge">
            <strong>25+</strong>
            <span>{lang === 'es' ? 'años en Smithfield' : 'years in Smithfield'}</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container about-story">
          <div className="story-copy reveal">
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
          </div>
          <div className="story-values reveal">
            <h2>{t.about.valuesTitle}</h2>
            <ul className="big-check-list">
              {t.about.values.map((v) => <li key={v}><span className="ci"><Icon name="check" size={14} /></span>{v}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="section dark-section">
        <div className="container">
          <div className="section-head light reveal">
            <h2>{t.about.teamTitle}</h2>
            <p>{t.about.teamSub}</p>
          </div>
          <div className="team-grid">
            {t.about.team.map((m, i) => (
              <div className="team-card reveal" key={m.n} style={{ transitionDelay: `${i * 60}ms` }}>
                <span className="team-avatar">{m.n.charAt(0)}</span>
                <h3>{m.n}</h3>
                <p>{m.r}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container cta-panel reveal">
          <div>
            <h2>{lang === 'es' ? 'Ven a conocer el lote.' : 'Come see the lot.'}</h2>
            <p>{lang === 'es' ? 'Sin cita para ver autos. Con cita para servicio. Y si tienes un problema, preguntas por el dueño: está en el edificio.' : 'No appointment to see cars. Appointment for service. And if you have a problem, ask for the owner: he is in the building.'}</p>
          </div>
          <div className="cta-panel-actions">
            <a className="btn btn-primary" href={telHref}><Icon name="phone" size={17} /> {phoneDisplay}</a>
            <Link className="btn btn-outline" to="/contacto">{t.nav.contact}</Link>
            <Link className="inline-link" to="/transparencia">{t.nav.trust} <Icon name="chevron" size={13} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
