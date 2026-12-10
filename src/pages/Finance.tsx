import { Link } from 'react-router-dom';
import { useLang, telHref, phoneDisplay } from '../lang';
import { useVehicles } from '../hooks';
import { PaymentCalculator } from '../components/PaymentCalculator';
import { LeadForm } from '../components/LeadForm';
import { Icon } from '../components/Icon';

export default function Finance() {
  const { t, lang } = useLang();
  const { vehicles } = useVehicles();

  return (
    <>
      <section className="page-head dark-head">
        <div className="container">
          <span className="eyebrow light">{t.financePromo.eyebrow}</span>
          <h1>{t.finance.title}</h1>
          <p>{t.finance.sub}</p>
          <div className="page-head-actions">
            <a className="btn btn-primary" href="#aplicar">{lang === 'es' ? 'Aplicar ahora' : 'Apply now'} <Icon name="arrow" size={17} /></a>
            <a className="btn btn-ghost-light" href={telHref}><Icon name="phone" size={17} /> {phoneDisplay}</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head reveal"><h2>{t.finance.howTitle}</h2></div>
          <div className="steps-grid">
            {t.finance.steps.map((s, i) => (
              <div className="step-card reveal" key={s.t} style={{ transitionDelay: `${i * 70}ms` }}>
                <span className="step-num">{i + 1}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section soft-section" id="requisitos">
        <div className="container req-layout">
          <div className="req-copy reveal">
            <span className="eyebrow">{t.finance.reqTitle}</span>
            <h2>{t.finance.reqSub}</h2>
            <ul className="check-list dark">
              {t.finance.reqs.map((r) => <li key={r}><span className="ci"><Icon name="check" size={13} /></span>{r}</li>)}
            </ul>
            <p className="req-note">{t.finance.reqNote}</p>
            <div className="req-actions">
              <a className="btn btn-primary" href="#aplicar">{lang === 'es' ? 'Empezar mi solicitud' : 'Start my application'} <Icon name="arrow" size={17} /></a>
              <Link className="btn btn-outline" to="/inventario">{t.nav.inventory}</Link>
            </div>
          </div>
          <div className="req-visual reveal">
            <div className="req-card">
              <span className="req-card-icon"><Icon name="key" size={26} /></span>
              <h3>{lang === 'es' ? 'El crédito es difícil. Aquí es más fácil.' : 'Credit is hard. Here it is easier.'}</h3>
              <p>{lang === 'es' ? 'No pedimos SSN para precalificar y evaluamos tu capacidad de pago con personas reales, no solo un puntaje.' : 'We do not ask for an SSN to pre-qualify and we review your ability to pay with real people, not just a score.'}</p>
              <div className="req-stats">
                <div><strong>$1,500</strong><span>{lang === 'es' ? 'inicial desde' : 'down from'}</span></div>
                <div><strong>~$200</strong><span>{lang === 'es' ? 'pago quincenal' : 'biweekly payment'}</span></div>
                <div><strong>24</strong><span>{lang === 'es' ? 'meses o menos' : 'months or less'}</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container calc-page-layout">
          <div className="calc-page-copy reveal">
            <span className="eyebrow">{lang === 'es' ? 'Planifica' : 'Plan ahead'}</span>
            <h2>{t.finance.calcTitle}</h2>
            <p>{t.finance.calcSub}</p>
            <p className="muted">{lang === 'es' ? '¿Prefieres que lo hagamos juntos? Llámanos y te damos el número exacto con tu inicial.' : 'Prefer to do it together? Call us and we will give you the exact number with your down payment.'}</p>
            <a className="btn btn-outline" href={telHref}><Icon name="phone" size={17} /> {phoneDisplay}</a>
          </div>
          <PaymentCalculator vehicles={vehicles} />
        </div>
      </section>

      <section className="section apply-section" id="aplicar">
        <div className="container apply-layout">
          <div className="apply-copy reveal">
            <span className="eyebrow light">{t.finance.formTitle}</span>
            <h2>{lang === 'es' ? 'Cuéntanos lo básico. Nosotros hacemos el resto.' : 'Tell us the basics. We do the rest.'}</h2>
            <p>{t.finance.formSub}</p>
            <ul className="apply-points">
              <li><Icon name="shield" size={17} /> {t.forms.noSsn}</li>
              <li><Icon name="clock" size={17} /> {lang === 'es' ? 'Respuesta en un día hábil' : 'Reply within one business day'}</li>
              <li><Icon name="check" size={17} /> {lang === 'es' ? 'Sin obligación de compra' : 'No obligation to buy'}</li>
            </ul>
          </div>
          <LeadForm type="financing" sourcePage="financiamiento" heading={t.finance.formTitle} intro={t.finance.formSub} cta={lang === 'es' ? 'Enviar precalificación' : 'Send pre-qualification'} />
        </div>
      </section>

      <section className="section soft-section">
        <div className="container faq-layout">
          <div className="faq-copy reveal">
            <h2>{t.finance.faqTitle}</h2>
            <p>{lang === 'es' ? 'Si tu pregunta no está aquí, llámanos. Contestamos con la verdad, aunque no te guste la respuesta.' : 'If your question is not here, call us. We answer honestly, even when the answer is not what you want.'}</p>
            <a className="btn btn-outline" href={telHref}><Icon name="phone" size={17} /> {phoneDisplay}</a>
          </div>
          <div className="faq-list">
            {t.finance.faq.map((f, i) => (
              <details className="faq-item" key={f.q} open={i === 0}>
                <summary>{f.q}<Icon name="chevronDown" size={18} /></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
