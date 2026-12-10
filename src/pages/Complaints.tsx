import { Link } from 'react-router-dom';
import { useLang, telHref, phoneDisplay } from '../lang';
import { LeadForm } from '../components/LeadForm';
import { Icon } from '../components/Icon';
import { REVIEW_SOURCE, REVIEW_SOURCE_URL } from '../data/reviews';

export default function Complaints() {
  const { t } = useLang();
  return (
    <>
      <section className="page-head">
        <div className="container">
          <span className="eyebrow">{t.complaints.eyebrow}</span>
          <h1>{t.complaints.title}</h1>
          <p>{t.complaints.sub}</p>
        </div>
      </section>

      <section className="section">
        <div className="container complaints-layout">
          <div className="complaints-main">
            <h2 className="complaints-subhead">{t.complaints.promisesTitle}</h2>
            <div className="promise-grid">
              {t.complaints.promises.map((p) => (
                <div className="promise-card" key={p.t}>
                  <span className="promise-icon"><Icon name="check" size={15} /></span>
                  <div>
                    <h3>{p.t}</h3>
                    <p>{p.d}</p>
                  </div>
                </div>
              ))}
            </div>

            <h2 className="complaints-subhead">{t.complaints.processTitle}</h2>
            <ol className="complaint-steps">
              {t.complaints.steps.map((s, i) => (
                <li key={s.t}>
                  <span className="step-num">{i + 1}</span>
                  <div>
                    <h3>{s.t}</h3>
                    <p>{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="complaint-call">
              <div>
                <h3>{t.complaints.callTitle}</h3>
                <p>{t.complaints.callSub}</p>
              </div>
              <a href={telHref} className="btn btn-light"><Icon name="phone" size={17} /> {phoneDisplay}</a>
            </div>
          </div>

          <aside className="complaints-form" id="formulario">
            <LeadForm
              type="complaint"
              sourcePage="reclamos"
              heading={t.complaints.formTitle}
              intro={t.complaints.formIntro}
              cta={t.complaints.formCta}
            />
            <p className="fine-print">{t.complaints.finePrint}</p>
          </aside>
        </div>
      </section>

      <section className="section soft-section">
        <div className="container">
          <div className="cta-panel">
            <div>
              <h2>{t.complaints.reviewsTitle}</h2>
              <p>{t.complaints.reviewsSub}</p>
            </div>
            <div className="cta-panel-actions">
              <Link to="/resenas" className="btn btn-outline">{t.complaints.reviewsCta} <Icon name="arrow" size={16} /></Link>
              <a className="inline-link" href={REVIEW_SOURCE_URL} target="_blank" rel="noreferrer">
                {REVIEW_SOURCE} <Icon name="arrow" size={13} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
