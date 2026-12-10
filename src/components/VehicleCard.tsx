import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Vehicle } from '../types';
import { useLang, money, num, titleLabel, titleTone, transmissionLabel, fuelLabel } from '../lang';
import { Icon } from './Icon';

export function TitleBadge({ status, className = '' }: { status: string; className?: string }) {
  const { lang } = useLang();
  return (
    <span className={`title-badge tone-${titleTone(status)} ${className}`}>
      <span className="dot" /> {titleLabel(status, lang)}
    </span>
  );
}

export const biweekly = (price: number) => Math.round((price * 0.75) / 48 / 5) * 5;

export function VehicleCard({ v, priority = false }: { v: Vehicle; priority?: boolean }) {
  const { t, lang } = useLang();
  const [src, setSrc] = useState(v.cover || v.photo);
  const [broken, setBroken] = useState(!(v.cover || v.photo));
  const hasPrice = v.price_num != null;

  return (
    <article className="vcard">
      <Link to={`/vehiculo/${v.id}`} className="vcard-media" aria-label={`${v.title} — ${t.common.detail}`}>
        {broken ? (
          <div className="vcard-placeholder"><Icon name="car" size={44} /><span>{t.vehicle.noPhotos}</span></div>
        ) : (
          <img
            src={src}
            alt={`${v.title} — ${v.ext}`}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => {
              if (src !== v.photo) setSrc(v.photo); else setBroken(true);
            }}
          />
        )}
        <div className="vcard-badges">
          <TitleBadge status={v.title_status} />
        </div>
        <span className="vcard-photos"><Icon name="car" size={13} /> {v.photoCount || v.photo_count || 0}</span>
      </Link>
      <div className="vcard-body">
        <h3 className="vcard-title"><Link to={`/vehiculo/${v.id}`}>{v.title}</Link></h3>
        <p className="vcard-meta">
          {num(v.mileage, lang)} {t.common.milesShort}
          <span className="dot-sep">·</span>{transmissionLabel(v.transmission, lang)}
          <span className="dot-sep">·</span>{fuelLabel(v.fuel, lang)}
        </p>
        <div className="vcard-price-row">
          {hasPrice ? (
            <div>
              <strong className="vcard-price">{money(v.price_num, lang)}</strong>
              <span className="vcard-biweekly">{t.common.from} {money(biweekly(v.price_num!), lang)} {lang === 'es' ? 'quincenal' : 'biweekly'}*</span>
            </div>
          ) : (
            <div>
              <strong className="vcard-price ask">{t.common.askPrice}</strong>
              <span className="vcard-biweekly">{lang === 'es' ? 'Respuesta el mismo día hábil' : 'Reply the same business day'}</span>
            </div>
          )}
          <span className="vcard-arrow" aria-hidden="true"><Icon name="arrow" size={18} /></span>
        </div>
      </div>
    </article>
  );
}
