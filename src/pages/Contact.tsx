import { Link } from 'react-router-dom';
import { useLang, telHref, smsHref, mapsHref, phoneDisplay } from '../lang';
import { LeadForm } from '../components/LeadForm';
import { Icon } from '../components/Icon';

export default function Contact() {
  const { t, lang } = useLang();
  return (
    <>
      <section className="page-head">
        <div className="container">
          <span className="eyebrow">{lang === 'es' ? 'Contacto' : 'Contact'}</span>
          <h1>{t.contact.title}</h1>
          <p>{t.contact.sub}</p>
        </div>
      </section>

      <section className="contact-cards-wrap">
        <div className="container contact-cards">
          <a className="contact-card" href={telHref}>
            <span className="cc-icon"><Icon name="phone" size={22} /></span>
            <span className="cc-label">{t.contact.callTitle}</span>
            <strong>{phoneDisplay}</strong>
            <span className="cc-note">{t.visit.salesHours}: {t.top.hours}</span>
          </a>
          <a className="contact-card" href={smsHref}>
            <span className="cc-icon"><Icon name="chat" size={22} /></span>
            <span className="cc-label">{t.contact.textTitle}</span>
            <strong>{phoneDisplay}</strong>
            <span className="cc-note">{lang === 'es' ? 'Incluye el stock del auto que te interesa' : 'Include the stock number of the car you like'}</span>
          </a>
          <a className="contact-card" href={mapsHref} target="_blank" rel="noreferrer">
            <span className="cc-icon"><Icon name="map" size={22} /></span>
            <span className="cc-label">{t.contact.visitTitle}</span>
            <strong>304 Fareway Dr</strong>
            <span className="cc-note">Smithfield, NC 27577</span>
          </a>
          <div className="contact-card static">
            <span className="cc-icon"><Icon name="clock" size={22} /></span>
            <span className="cc-label">{t.contact.hoursTitle}</span>
            <strong>{lang === 'es' ? 'Lun–Vie 9–7' : 'Mon–Fri 9–7'}</strong>
            <span className="cc-note">{lang === 'es' ? 'Sáb cita previa · Dom cerrado' : 'Sat by appointment · Sun closed'}</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container contact-layout">
          <div className="contact-form-wrap">
            <div className="section-head reveal">
              <h2>{t.contact.formTitle}</h2>
              <p>{lang === 'es' ? 'Cuéntanos qué buscas o qué necesitas. Te respondemos hoy en horario de atención.' : 'Tell us what you are looking for or what you need. We reply today during business hours.'}</p>
            </div>
            <LeadForm type="contact" sourcePage="contacto" />
          </div>
          <div className="contact-side">
            <div className="map-card">
              <iframe
                title="Mapa de Sauls Motor Company"
                src="https://www.google.com/maps?q=Sauls+Motor+Co+304+Fareway+Dr+Smithfield+NC+27577&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="info-card">
              <h3>{t.contact.directionsTitle}</h3>
              <p>{t.contact.directionsBody}</p>
              <a className="inline-link" href={mapsHref} target="_blank" rel="noreferrer">{t.visit.directions} <Icon name="arrow" size={14} /></a>
            </div>
            <div className="info-card">
              <h3>{t.visit.serviceHours}</h3>
              <p className="pre">{t.visit.serviceHoursVal}</p>
              <p className="muted">{t.service.manager}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section case-section" id="caso">
        <div className="container case-layout">
          <div className="case-copy">
            <span className="eyebrow light">{lang === 'es' ? 'Atención al cliente' : 'Customer care'}</span>
            <h2>{t.contact.complaintTitle}</h2>
            <p>{t.contact.complaintSub}</p>
            <ul className="apply-points light">
              <li><Icon name="doc" size={17} /> {lang === 'es' ? 'Número de caso y responsable asignado' : 'Case number and assigned owner'}</li>
              <li><Icon name="clock" size={17} /> {lang === 'es' ? 'Respuesta en un día hábil' : 'Reply within one business day'}</li>
              <li><Icon name="shield" size={17} /> {lang === 'es' ? 'Si no estás de acuerdo, puedes hablar con el dueño' : 'If you disagree, you can speak with the owner'}</li>
            </ul>
            <p className="case-note">{lang === 'es' ? '¿Prefieres llamar? Marca y di “quiero abrir un caso”. Te pasamos con una persona, no con un buzón.' : 'Prefer to call? Dial and say “I want to open a case.” We connect you with a person, not a voicemail.'}</p>
            <a className="btn btn-ghost-light" href={telHref}><Icon name="phone" size={17} /> {phoneDisplay}</a>
          </div>
          <div className="case-panel">
            <span className="eyebrow light">{t.complaints.eyebrow}</span>
            <h3>{t.complaints.formTitle}</h3>
            <p>{t.complaints.formIntro}</p>
            <Link to="/reclamos" className="btn btn-light btn-block">{t.reviews.cta} <Icon name="arrow" size={17} /></Link>
            <Link to="/resenas" className="case-reviews-link">{t.complaints.reviewsCta} <Icon name="arrow" size={14} /></Link>
            <p className="case-note">{t.complaints.finePrint}</p>
          </div>
        </div>
      </section>
    </>
  );
}
