import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useLang, money, num, titleLabel, titleTone, telHref, smsHref, transmissionLabel, fuelLabel } from '../lang';
import { useVehicle, useVehicles } from '../hooks';
import { VehicleCard, TitleBadge } from '../components/VehicleCard';
import { LeadForm } from '../components/LeadForm';
import { PaymentCalculator } from '../components/PaymentCalculator';
import { Icon } from '../components/Icon';

const thumb = (u: string) => u.replace(/_800\.jpg$/, '_400.jpg');

export default function VehiclePage() {
  const { id } = useParams();
  const { t, lang } = useLang();
  const { vehicle: v, loading, error } = useVehicle(id);
  const { vehicles } = useVehicles();
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => { setIndex(0); setImgError(false); }, [id]);
  useEffect(() => {
    if (v) document.title = `${v.title} — Sauls Motor Company`;
  }, [v]);
  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(false);
      if (e.key === 'ArrowRight') setIndex((i) => Math.min(i + 1, (v?.photos.length || 1) - 1));
      if (e.key === 'ArrowLeft') setIndex((i) => Math.max(i - 1, 0));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox, v]);

  if (loading) {
    return <div className="container page-loading"><div className="sk-media big" /><div className="sk-line w60" /><div className="sk-line w40" /></div>;
  }
  if (error || !v) {
    return (
      <div className="container page-loading">
        <h1>{t.common.errorTitle}</h1>
        <p>{t.common.errorBody}</p>
        <Link to="/inventario" className="btn btn-primary">{t.vehicle.back}</Link>
      </div>
    );
  }

  const photos = v.photos.length ? v.photos : [];
  const mainSrc = index === 0 && v.cover ? v.cover : photos[index];
  const hasPrice = v.price_num != null;
  const similar = vehicles.filter((x) => x.id !== v.id && (x.body === v.body || x.title.split(' ')[1] === v.title.split(' ')[1])).slice(0, 3);
  const estimate = hasPrice ? Math.round((v.price_num! * 0.75) / 48 / 5) * 5 : 0;

  return (
    <div className="vehicle-page">
      <div className="container breadcrumb">
        <Link to="/inventario">{t.nav.inventory}</Link>
        <Icon name="chevron" size={13} />
        <span>{v.title}</span>
      </div>

      <div className="container vehicle-layout">
        <div className="vehicle-main">
          <div className="gallery">
            <button className="gallery-main" onClick={() => photos.length > 1 && setLightbox(true)} aria-label={lang === 'es' ? 'Ver foto en grande' : 'View larger photo'}>
              {!photos.length || imgError ? (
                <div className="vcard-placeholder"><Icon name="car" size={54} /><span>{t.vehicle.noPhotos}</span></div>
              ) : (
                <img src={mainSrc} alt={`${v.title} — ${index + 1}`} onError={() => setImgError(true)} />
              )}
              {photos.length > 0 && <span className="gallery-count">{index + 1} / {photos.length} · {photos.length} {t.vehicle.photos}</span>}
            </button>
            {photos.length > 1 && (
              <div className="gallery-thumbs">
                {photos.slice(0, 8).map((p, i) => (
                  <button key={p} className={i === index ? 'active' : ''} onClick={() => { setIndex(i); setImgError(false); }} aria-label={`${t.vehicle.photoAlt} ${i + 1}`}>
                    <img src={thumb(p)} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="v-section">
            <h2 className="v-h2">{t.vehicle.highlights}</h2>
            {v.highlights.length ? (
              <ul className="highlight-chips">
                {v.highlights.map((h) => <li key={h}><Icon name="check" size={14} /> {h}</li>)}
              </ul>
            ) : <p className="muted">{lang === 'es' ? 'Consulta el equipamiento completo con tu asesor.' : 'Ask your advisor for the full equipment list.'}</p>}
          </div>

          <div className="v-section">
            <h2 className="v-h2">{t.vehicle.specs}</h2>
            <dl className="spec-grid">
              <div><dt>{t.labels.mileage}</dt><dd>{num(v.mileage, lang)} {t.common.miles}</dd></div>
              <div><dt>{t.labels.engine}</dt><dd>{v.engine || '—'}</dd></div>
              <div><dt>{t.labels.transmission}</dt><dd>{transmissionLabel(v.transmission, lang)}</dd></div>
              <div><dt>{t.labels.fuel}</dt><dd>{fuelLabel(v.fuel, lang)}</dd></div>
              <div><dt>{t.labels.body}</dt><dd>{v.body || '—'}</dd></div>
              <div><dt>{t.labels.exterior}</dt><dd>{v.ext || '—'}</dd></div>
              <div><dt>{t.labels.interior}</dt><dd>{v.int || '—'}</dd></div>
              <div><dt>{t.labels.stock}</dt><dd>{v.stock}</dd></div>
            </dl>
          </div>

          <div className={`title-panel tone-${titleTone(v.title_status)}`}>
            <div className="tp-head">
              <span className="tp-icon"><Icon name={v.title_status === 'Clean' ? 'shield' : 'doc'} size={24} /></span>
              <div>
                <span className="tp-label">{t.vehicle.titleSection}</span>
                <h3>{titleLabel(v.title_status, lang)}</h3>
              </div>
              <TitleBadge status={v.title_status} />
            </div>
            <p>
              {v.title_status === 'Clean' && (lang === 'es' ? 'Este vehículo no tiene reporte de pérdida total. Puedes verificar su historial con el VIN antes de comprar.' : 'This vehicle has no total-loss report. You can verify its history with the VIN before buying.')}
              {v.title_status === 'Rebuilt' && (lang === 'es' ? 'Este vehículo fue declarado pérdida total, reparado y reinspeccionado para volver a circular. Te mostramos qué se revisó y lo confirmamos por escrito antes de la venta.' : 'This vehicle was declared a total loss, repaired and re-inspected to return to the road. We show what was checked and confirm it in writing before the sale.')}
              {v.title_status === 'Salvage' && (lang === 'es' ? 'Este vehículo aparece como salvage y no siempre puede registrarse para uso regular. Te explicamos las condiciones antes de cualquier oferta.' : 'This vehicle is listed as salvage and may not be eligible for regular registration. We explain the conditions before any offer.')}
            </p>
            <div className="vin-row">
              <span className="vin-label">VIN</span>
              <code>{v.vin}</code>
            </div>
            <div className="tp-actions">
              <a className="btn btn-outline btn-sm" href="https://www.nmvtis.gov/" target="_blank" rel="noreferrer">{lang === 'es' ? 'Verificar VIN gratis' : 'Verify VIN free'} <Icon name="arrow" size={15} /></a>
              <Link className="inline-link" to="/transparencia">{t.vehicle.titleMore} <Icon name="chevron" size={13} /></Link>
            </div>
          </div>

          <div className="v-section">
            <h2 className="v-h2">{t.vehicle.overview}</h2>
            <p className="v-desc">{(t.vehicle.desc as string).replace('{title}', v.title)}</p>
            <p className="vin-note"><Icon name="shield" size={15} /> {t.vehicle.vinNote}</p>
          </div>

          {hasPrice && (
            <div className="v-section calc-wrap">
              <PaymentCalculator vehicles={vehicles.filter((x) => x.price_num)} initialPrice={v.price_num!} />
            </div>
          )}
        </div>

        <aside className="vehicle-side">
          <div className="buybox card">
            <div className="buybox-top">
              <TitleBadge status={v.title_status} />
              <span className="buybox-stock">{t.labels.stock} #{v.stock}</span>
            </div>
            <h1 className="buybox-title">{v.title}</h1>
            <p className="buybox-meta">{num(v.mileage, lang)} {t.common.miles} · {transmissionLabel(v.transmission, lang)} · {fuelLabel(v.fuel, lang)}</p>

            <div className="buybox-price">
              {hasPrice ? (
                <>
                  <strong>{money(v.price_num, lang)}</strong>
                  <span className="buybox-price-note">{t.vehicle.priceNote}</span>
                  <span className="buybox-estimate">{t.common.from} <b>{money(estimate, lang)}</b> {lang === 'es' ? 'quincenal*' : 'biweekly*'}</span>
                </>
              ) : (
                <>
                  <strong className="ask">{t.common.askPrice}</strong>
                  <span className="buybox-price-note">{t.vehicle.askPriceNote}</span>
                </>
              )}
            </div>

            <div className="buybox-actions">
              <a className="btn btn-primary btn-block btn-lg" href={telHref}><Icon name="phone" size={18} /> {t.vehicle.callSales}</a>
              <a className="btn btn-outline btn-block" href="#preguntar">{hasPrice ? t.vehicle.reserve : t.common.askPrice}</a>
              <a className="btn btn-ghost btn-block" href={smsHref}>{t.common.text} · {v.stock}</a>
            </div>

            <div className="buybox-includes">
              <span className="includes-title">{t.vehicle.shipped}</span>
              <ul>
                {t.vehicle.includes.map((x) => <li key={x}><Icon name="check" size={14} /> {x}</li>)}
              </ul>
            </div>

            <div className="buybox-dealer">
              <div className="dealer-avatar">S</div>
              <div>
                <strong>Sauls Motor Company</strong>
                <small>304 Fareway Dr · Smithfield, NC</small>
              </div>
              <a className="inline-link" href={telHref}>{t.common.call}</a>
            </div>
          </div>
        </aside>
      </div>

      <section className="container vehicle-form" id="preguntar">
        <LeadForm
          type="vehicle-inquiry"
          vehicle={v}
          sourcePage="vehiculo"
          heading={hasPrice ? t.vehicle.reserve : t.common.askPrice}
          intro={hasPrice ? (lang === 'es' ? 'Dinos cuándo te queda bien y te confirmamos por teléfono.' : 'Tell us when works for you and we will confirm by phone.') : t.vehicle.askPriceNote}
          cta={hasPrice ? t.vehicle.reserve : t.common.askPrice}
        />
      </section>

      {similar.length > 0 && (
        <section className="section soft-section">
          <div className="container">
            <div className="section-head reveal"><h2>{t.vehicle.similar}</h2></div>
            <div className="vehicle-grid three">{similar.map((x) => <VehicleCard key={x.id} v={x} />)}</div>
          </div>
        </section>
      )}

      <div className="mobile-buybar">
        <div>
          <strong>{hasPrice ? money(v.price_num, lang) : t.common.askPrice}</strong>
          <span>{num(v.mileage, lang)} mi · {titleLabel(v.title_status, lang)}</span>
        </div>
        <div className="mb-actions">
          <a className="btn btn-primary btn-sm" href={telHref}><Icon name="phone" size={16} /> {t.common.call}</a>
          <a className="btn btn-outline btn-sm" href="#preguntar">{t.common.message}</a>
        </div>
      </div>

      {lightbox && photos.length > 1 && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={v.title}>
          <button className="lb-close" onClick={() => setLightbox(false)} aria-label={t.common.close}><Icon name="x" size={26} /></button>
          <button className="lb-nav prev" onClick={() => { setIndex((i) => Math.max(0, i - 1)); setImgError(false); }} aria-label={t.common.previous}><Icon name="chevron" size={26} /></button>
          <img src={photos[index]} alt={`${v.title} ${index + 1}`} onError={() => setImgError(true)} />
          <button className="lb-nav next" onClick={() => { setIndex((i) => Math.min(photos.length - 1, i + 1)); setImgError(false); }} aria-label={t.common.next}><Icon name="chevron" size={26} /></button>
          <span className="lb-count">{index + 1} / {photos.length}</span>
        </div>
      )}
    </div>
  );
}
