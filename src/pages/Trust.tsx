import { Link } from 'react-router-dom';
import { useLang, telHref, phoneDisplay } from '../lang';
import { useVehicles } from '../hooks';
import { Icon } from '../components/Icon';

export default function Trust() {
  const { t, lang } = useLang();
  const { vehicles } = useVehicles();
  const clean = vehicles.filter((v) => v.title_status === 'Clean').length;
  const rebuilt = vehicles.filter((v) => v.title_status === 'Rebuilt').length;
  const salvage = vehicles.filter((v) => v.title_status === 'Salvage').length;

  return (
    <>
      <section className="page-head dark-head">
        <div className="container">
          <span className="eyebrow light">{lang === 'es' ? 'Compromiso' : 'Commitment'}</span>
          <h1>{t.trust.title}</h1>
          <p>{t.trust.sub}</p>
          <div className="trust-stats">
            <div><strong>{clean}</strong><span>{t.titles.statClean}</span></div>
            <div><strong>{rebuilt}</strong><span>{t.titles.statRebuilt}</span></div>
            <div><strong>{salvage}</strong><span>{t.titles.statSalvage}</span></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container trust-layout">
          <nav className="trust-nav" aria-label={lang === 'es' ? 'En esta página' : 'On this page'}>
            <a href="#titulo">1. {t.trust.sec1}</a>
            <a href="#contrato">2. {t.trust.sec2}</a>
            <a href="#compromisos">3. {t.trust.sec3}</a>
            <a href="#casos">4. {t.trust.sec4}</a>
            <a href="#limites">5. {t.trust.sec5}</a>
            <a href="#privacidad">6. {t.footer.privacy}</a>
            <a href="#terminos">7. {t.footer.terms}</a>
            <a href="#accesibilidad">8. {t.footer.accessibility}</a>
          </nav>

          <div className="trust-content">
            <section id="titulo" className="trust-block">
              <span className="eyebrow">01</span>
              <h2>{t.trust.sec1}</h2>
              <p>{t.trust.sec1Body}</p>
              <div className="trust-title-grid">
                <div className="tt-card ok"><h3>{t.labels.clean}</h3><p>{t.trust.clean}</p></div>
                <div className="tt-card warn"><h3>{t.labels.rebuilt}</h3><p>{t.trust.rebuilt}</p></div>
                <div className="tt-card danger"><h3>{t.labels.salvage}</h3><p>{t.trust.salvage}</p></div>
              </div>
              <a className="btn btn-outline" href="https://www.nmvtis.gov/" target="_blank" rel="noreferrer">{t.trust.sec1Cta} <Icon name="arrow" size={16} /></a>
            </section>

            <section id="contrato" className="trust-block">
              <span className="eyebrow">02</span>
              <h2>{t.trust.sec2}</h2>
              <p>{t.trust.sec2Body}</p>
              <div className="contract-card">
                <div className="contract-row head"><span>{lang === 'es' ? 'Concepto' : 'Item'}</span><span>{lang === 'es' ? 'Dónde aparece' : 'Where it appears'}</span></div>
                <div className="contract-row"><span>{lang === 'es' ? 'Precio del vehículo' : 'Vehicle price'}</span><span>{lang === 'es' ? 'Hoja de precio y contrato' : 'Price sheet and contract'}</span></div>
                <div className="contract-row"><span>{t.finance.down}</span><span>{lang === 'es' ? 'Contrato' : 'Contract'}</span></div>
                <div className="contract-row"><span>{lang === 'es' ? 'Impuestos, placas y documentación' : 'Taxes, tags and doc fees'}</span><span>{lang === 'es' ? 'Desglose por escrito' : 'Itemized in writing'}</span></div>
                <div className="contract-row"><span>{lang === 'es' ? 'Plazo y frecuencia de pago' : 'Term and payment frequency'}</span><span>{lang === 'es' ? 'Contrato' : 'Contract'}</span></div>
                <div className="contract-row"><span>{lang === 'es' ? 'Estado del título' : 'Title status'}</span><span>{lang === 'es' ? 'Ficha, contrato y reporte' : 'Listing, contract and report'}</span></div>
              </div>
            </section>

            <section id="compromisos" className="trust-block">
              <span className="eyebrow">03</span>
              <h2>{t.trust.sec3}</h2>
              <ul className="commit-list">
                {t.trust.commitments.map((c) => <li key={c}><span className="ci"><Icon name="check" size={14} /></span>{c}</li>)}
              </ul>
            </section>

            <section id="casos" className="trust-block">
              <span className="eyebrow">04</span>
              <h2>{t.trust.sec4}</h2>
              <p>{t.trust.sec4Body}</p>
              <div className="case-actions">
                <Link to="/reclamos" className="btn btn-primary">{t.trust.sec4Cta} <Icon name="arrow" size={16} /></Link>
                <a className="btn btn-outline" href={telHref}><Icon name="phone" size={17} /> {phoneDisplay}</a>
              </div>
            </section>

            <section id="limites" className="trust-block">
              <span className="eyebrow">05</span>
              <h2>{t.trust.sec5}</h2>
              <ul className="not-list">
                {t.trust.nots.map((c) => <li key={c}><Icon name="x" size={16} /> {c}</li>)}
              </ul>
            </section>

            <section id="privacidad" className="trust-block small-block">
              <h2>{t.footer.privacy}</h2>
              <p>{lang === 'es'
                ? 'Usamos los datos que nos das (nombre, teléfono, correo y vehículo de interés) solo para responder tu solicitud y dar seguimiento a tu caso. No vendemos ni compartimos tu información con terceros para mercadeo. No pedimos número de seguro social en el sitio. Puedes pedir que borremos tus datos llamando al (919) 934-8800.'
                : 'We use the data you give us (name, phone, email and vehicle of interest) only to answer your request and follow up on your case. We do not sell or share your information with third parties for marketing. We do not ask for a Social Security number on this site. You can ask us to delete your data by calling (919) 934-8800.'}</p>
            </section>

            <section id="terminos" className="trust-block small-block">
              <h2>{t.footer.terms}</h2>
              <p>{lang === 'es'
                ? 'Los precios publicados no incluyen impuestos, placas ni cargos de documentación. La disponibilidad y el precio pueden cambiar sin aviso. Las estimaciones de pago son ilustrativas, no una oferta de crédito. Los términos finales están en el contrato firmado. Las garantías aplican solo a unidades participantes y según el contrato.'
                : 'Published prices do not include taxes, tags or documentation fees. Availability and price may change without notice. Payment estimates are illustrative, not a credit offer. Final terms are in the signed contract. Warranties apply only to participating vehicles and per the contract.'}</p>
            </section>

            <section id="accesibilidad" className="trust-block small-block">
              <h2>{t.footer.accessibility}</h2>
              <p>{lang === 'es'
                ? 'Este sitio está disponible en español e inglés, funciona con teclado, respeta la preferencia de movimiento reducido y usa contraste alto en textos y botones. Si encuentras una barrera, llámanos y te ayudamos por teléfono.'
                : 'This site is available in Spanish and English, works with a keyboard, respects reduced-motion preferences and uses high contrast for text and buttons. If you find a barrier, call us and we will help you by phone.'}</p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
