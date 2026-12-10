import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLang, money, telHref, mapsHref, phoneDisplay } from '../lang';
import { useVehicles } from '../hooks';
import { VehicleCard } from '../components/VehicleCard';
import { Icon } from '../components/Icon';
import { Stars } from '../components/Stars';
import { reviews, REVIEW_SOURCE, REVIEW_THEMES, reviewDate } from '../data/reviews';

function SectionHead({ eyebrow, title, sub, center = false, light = false }: { eyebrow?: string; title: string; sub?: string; center?: boolean; light?: boolean }) {
  return (
    <div className={`section-head reveal${center ? ' center' : ''}${light ? ' light' : ''}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {sub && <p>{sub}</p>}
    </div>
  );
}

export default function Home() {
  const { t, lang } = useLang();
  const nav = useNavigate();
  const { vehicles, loading } = useVehicles();
  const [make, setMake] = useState('');
  const [body, setBody] = useState('');
  const [budget, setBudget] = useState('');

  const makes = useMemo(() => {
    const c = new Map<string, number>();
    vehicles.forEach((v) => { const m = v.title.split(' ')[1]; if (m) c.set(m, (c.get(m) || 0) + 1); });
    return [...c.entries()].sort((a, b) => b[1] - a[1]).map(([m]) => m);
  }, [vehicles]);

  const bodies = ['Sedan', 'SUV', 'Truck', 'Coupe', 'Hatchback', 'Convertible', 'Wagon'];
  const featured = vehicles.slice(0, 6);
  const clean = vehicles.filter((v) => v.title_status === 'Clean').length;
  const rebuilt = vehicles.filter((v) => v.title_status === 'Rebuilt').length;
  const salvage = vehicles.filter((v) => v.title_status === 'Salvage').length;
  const examplePrice = 9995;
  const exampleDown = 2500;
  const exampleBiweekly = Math.round((examplePrice - exampleDown) / 48);
  const featuredReviews = [reviews[0], reviews[1], reviews[5]];

  function search(e: React.FormEvent) {
    e.preventDefault();
    const p = new URLSearchParams();
    if (make) p.set('make', make);
    if (body) p.set('body', body);
    if (budget) p.set('maxPrice', budget);
    nav(`/inventario${p.toString() ? `?${p}` : ''}`);
  }

  return (
    <>
      <section className="hero">
        <div className="hero-bg" role="img" aria-label="Chevrolet Camaro SS convertible rojo en el lote de Sauls Motor" />
        <div className="hero-shade" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="hero-eyebrow"><span className="pulse-dot" />{t.hero.eyebrow}</span>
            <h1>
              {t.hero.line1}<br />
              <span className="accent">{t.hero.line2}</span>
            </h1>
            <p className="hero-sub">{t.hero.sub}</p>
            <div className="hero-actions">
              <Link to="/inventario" className="btn btn-primary btn-lg">{t.hero.cta1} <Icon name="arrow" size={18} /></Link>
              <Link to="/financiamiento#aplicar" className="btn btn-ghost-light btn-lg">{t.hero.cta2}</Link>
            </div>
            <ul className="hero-trust">
              {[t.hero.trust1, t.hero.trust2, t.hero.trust3].map((x) => (
                <li key={x}><Icon name="check" size={15} /> {x}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="container search-wrap">
          <form className="search-panel" onSubmit={search} aria-label={t.search.title}>
            <div className="search-panel-head">
              <Icon name="search" size={18} />
              <strong>{t.search.title}</strong>
              <span className="search-count">{loading ? '…' : `${vehicles.length} ${t.search.results}`}</span>
            </div>
            <div className="search-fields">
              <label className="sfield">
                <span>{t.search.make}</span>
                <select value={make} onChange={(e) => setMake(e.target.value)}>
                  <option value="">{t.search.any}</option>
                  {makes.map((m) => <option key={m} value={m}>{m}</option>)}
                </select>
              </label>
              <label className="sfield">
                <span>{t.search.body}</span>
                <select value={body} onChange={(e) => setBody(e.target.value)}>
                  <option value="">{t.search.any}</option>
                  {bodies.map((b) => <option key={b} value={b}>{b}</option>)}
                </select>
              </label>
              <label className="sfield">
                <span>{t.search.budget}</span>
                <select value={budget} onChange={(e) => setBudget(e.target.value)}>
                  <option value="">{t.search.any}</option>
                  {[6000, 10000, 15000, 20000, 30000].map((p) => <option key={p} value={p}>{money(p, lang)}</option>)}
                </select>
              </label>
              <button className="btn btn-primary search-submit">{t.search.submit} <Icon name="arrow" size={18} /></button>
            </div>
          </form>
        </div>
      </section>

      <section className="stats-strip">
        <div className="container stats-grid">
          {t.stats.map((s, i) => (
            <div className="stat" key={s.label}>
              <strong>{i === 0 && !loading ? vehicles.length : s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-row">
            <SectionHead eyebrow={t.featured.eyebrow} title={t.featured.title} sub={t.featured.sub} />
            <Link to="/inventario" className="link-arrow">{t.common.viewAll} <Icon name="arrow" size={17} /></Link>
          </div>
          <div className="vehicle-grid">
            {loading
              ? Array.from({ length: 6 }).map((_, i) => <div className="vcard skeleton" key={i}><div className="sk-media" /><div className="sk-body"><div className="sk-line w70" /><div className="sk-line w40" /></div></div>)
              : featured.map((v, i) => <VehicleCard key={v.id} v={v} priority={i < 3} />)}
          </div>
          <p className="footnote">* {lang === 'es' ? 'Pago quincenal estimado con 25% de inicial a 24 meses y 0% de interés. No es una oferta de crédito.' : 'Estimated biweekly payment with 25% down over 24 months at 0% interest. Not a credit offer.'}</p>
        </div>
      </section>

      <section className="section dark-section">
        <div className="container">
          <SectionHead eyebrow={t.standard.eyebrow} title={t.standard.title} sub={t.standard.sub} light />
          <div className="standards-grid">
            {t.standard.items.map((item, i) => (
              <div className="standard-card reveal" key={item.t} style={{ transitionDelay: `${i * 60}ms` }}>
                <span className="standard-num">0{i + 1}</span>
                <div>
                  <h3>{item.t}</h3>
                  <p>{item.d}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="footnote light">{t.standard.note}</p>
        </div>
      </section>

      <section className="section">
        <div className="container titles-layout">
          <div className="titles-copy reveal">
            <span className="eyebrow">{t.titles.eyebrow}</span>
            <h2>{t.titles.title}</h2>
            <p>{t.titles.sub}</p>
            <div className="titles-stats">
              <div className="tstat ok"><strong>{clean}</strong><span>{t.titles.statClean}</span></div>
              <div className="tstat warn"><strong>{rebuilt}</strong><span>{t.titles.statRebuilt}</span></div>
              <div className="tstat danger"><strong>{salvage}</strong><span>{t.titles.statSalvage}</span></div>
            </div>
            <Link to="/transparencia" className="btn btn-outline">{t.titles.cta} <Icon name="arrow" size={17} /></Link>
          </div>
          <div className="title-cards">
            <div className="title-card ok reveal">
              <span className="tc-dot" />
              <h3>{t.titles.clean}</h3>
              <p>{t.titles.cleanDesc}</p>
            </div>
            <div className="title-card warn reveal">
              <span className="tc-dot" />
              <h3>{t.titles.rebuilt}</h3>
              <p>{t.titles.rebuiltDesc}</p>
            </div>
            <div className="title-card danger reveal">
              <span className="tc-dot" />
              <h3>{t.titles.salvage}</h3>
              <p>{t.titles.salvageDesc}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section finance-section">
        <div className="container finance-band">
          <div className="finance-copy reveal">
            <span className="eyebrow light">{t.financePromo.eyebrow}</span>
            <h2>{t.financePromo.title}</h2>
            <p>{t.financePromo.sub}</p>
            <ul className="check-list">
              {t.financePromo.bullets.map((b) => <li key={b}><span className="ci"><Icon name="check" size={13} /></span>{b}</li>)}
            </ul>
            <div className="finance-actions">
              <Link to="/financiamiento" className="btn btn-light">{t.financePromo.cta} <Icon name="arrow" size={17} /></Link>
              <Link to="/financiamiento#requisitos" className="btn btn-ghost-light">{t.financePromo.cta2}</Link>
            </div>
            <p className="finance-disclaimer">{t.financePromo.disclaimer}</p>
          </div>
          <div className="finance-example reveal">
            <div className="example-card">
              <span className="example-label">{lang === 'es' ? 'Ejemplo real del programa' : 'Real program example'}</span>
              <div className="example-row"><span>{lang === 'es' ? 'Auto' : 'Car'}</span><strong>{money(examplePrice, lang)}</strong></div>
              <div className="example-row"><span>{t.finance.down} (25%)</span><strong>{money(exampleDown, lang)}</strong></div>
              <div className="example-row"><span>{t.finance.term}</span><strong>24 {lang === 'es' ? 'meses' : 'months'}</strong></div>
              <div className="example-divider" />
              <div className="example-total">
                <span>{lang === 'es' ? 'Pago quincenal base' : 'Base biweekly payment'}</span>
                <strong>{money(exampleBiweekly, lang)}</strong>
              </div>
              <span className="example-note">{lang === 'es' ? '48 pagos · 0% interés en el ejemplo' : '48 payments · 0% interest in this example'}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container reputation-layout">
          <div className="reputation-copy reveal">
            <span className="eyebrow">{t.reputation.eyebrow}</span>
            <h2>{t.reputation.title}</h2>
            <p>{t.reputation.sub}</p>
            <Link to="/reclamos" className="btn btn-primary">{t.reputation.cta} <Icon name="arrow" size={17} /></Link>
            <Link to="/transparencia" className="inline-link">{t.reputation.cta2} <Icon name="chevron" size={14} /></Link>
            <p className="reputation-note">{t.reputation.note}</p>
          </div>
          <div className="reputation-steps">
            {t.reputation.steps.map((s, i) => (
              <div className="rep-step reveal" key={s.t} style={{ transitionDelay: `${i * 80}ms` }}>
                <span className="rep-num">{i + 1}</span>
                <div><h3>{s.t}</h3><p>{s.d}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section soft-section">
        <div className="container">
          <SectionHead eyebrow={t.reviewsSection.eyebrow} title={t.reviewsSection.title} sub={t.reviewsSection.sub} />
          <div className="reviews-grid">
            {featuredReviews.map((r, i) => {
              const theme = REVIEW_THEMES[r.theme];
              return (
                <figure className="review-card reveal" key={r.id} style={{ transitionDelay: `${i * 70}ms` }}>
                  <div className="review-top">
                    <Stars rating={r.rating} label={r.rating == null ? (lang === 'es' ? 'Sin calificación' : 'No rating') : `${r.rating} / 5`} emptyLabel={lang === 'es' ? 'Sin calificación' : 'No rating'} />
                    <span className={`review-tag tag-${r.theme}`}>{lang === 'es' ? theme.es : theme.en}</span>
                  </div>
                  <blockquote>{lang === 'es' ? r.bodyEs : r.body}</blockquote>
                  <figcaption>
                    <span className="review-avatar">{r.author === 'Anonymous' ? 'A' : r.author.charAt(0)}</span>
                    <span>
                      <strong>{r.author === 'Anonymous' ? (lang === 'es' ? 'Cliente anónimo' : 'Anonymous customer') : r.author}</strong>
                      <small>{REVIEW_SOURCE} · {reviewDate(r.date, lang)}</small>
                    </span>
                  </figcaption>
                  <p className="review-fix"><strong>{lang === 'es' ? 'Hoy:' : 'Today:'}</strong> {lang === 'es' ? theme.fixEs : theme.fixEn}</p>
                </figure>
              );
            })}
          </div>
          <div className="reviews-foot">
            <p className="footnote">{t.reviewsSection.note}</p>
            <Link to="/resenas" className="btn btn-outline">{t.reviewsSection.all} <Icon name="arrow" size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="split-band">
        <div className="container split-inner">
          <div className="split-text">
            <span className="eyebrow light">{t.trade.eyebrow}</span>
            <h2>{t.trade.title}</h2>
            <p>{t.trade.sub}</p>
            <Link to="/vende-tu-auto" className="btn btn-light">{t.trade.cta} <Icon name="arrow" size={17} /></Link>
          </div>
          <div className="split-visual" aria-hidden="true">
            <Icon name="handshake" size={120} strokeWidth={1} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container visit-layout">
          <div className="map-box">
            <iframe
              title="Mapa de Sauls Motor Company"
              src="https://www.google.com/maps?q=Sauls+Motor+Co+304+Fareway+Dr+Smithfield+NC+27577&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="visit-copy reveal">
            <span className="eyebrow">{t.visit.eyebrow}</span>
            <h2>{t.visit.title}</h2>
            <p className="visit-address"><Icon name="map" size={18} /> {t.visit.address}</p>
            <div className="hours-grid">
              <div>
                <h4>{t.visit.salesHours}</h4>
                <p className="pre">{t.visit.salesHoursVal}</p>
              </div>
              <div>
                <h4>{t.visit.serviceHours}</h4>
                <p className="pre">{t.visit.serviceHoursVal}</p>
              </div>
            </div>
            <div className="visit-actions">
              <a href={telHref} className="btn btn-primary"><Icon name="phone" size={17} /> {t.visit.call} · {phoneDisplay}</a>
              <a href={mapsHref} target="_blank" rel="noreferrer" className="btn btn-outline">{t.visit.directions} <Icon name="arrow" size={16} /></a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
