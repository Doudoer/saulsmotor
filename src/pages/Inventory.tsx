import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useLang, money } from '../lang';
import { useVehicles } from '../hooks';
import { VehicleCard } from '../components/VehicleCard';
import { Icon } from '../components/Icon';

export default function Inventory() {
  const { t, lang } = useLang();
  const { vehicles, loading, error, reload, updatedAt } = useVehicles();
  const [params, setParams] = useSearchParams();
  const [drawer, setDrawer] = useState(false);
  const [visible, setVisible] = useState(18);

  const q = params.get('q') || '';
  const make = params.get('make') || '';
  const body = params.get('body') || '';
  const title = params.get('title') || '';
  const maxPrice = params.get('maxPrice') || '';
  const maxMiles = params.get('maxMiles') || '';
  const sort = params.get('sort') || 'new';

  function set(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    setParams(next, { replace: true });
    setVisible(18);
  }

  useEffect(() => { setVisible(18); }, [q, make, body, title, maxPrice, maxMiles]);
  useEffect(() => {
    document.body.classList.toggle('drawer-open', drawer);
    return () => document.body.classList.remove('drawer-open');
  }, [drawer]);

  const makes = useMemo(() => [...new Set(vehicles.map((v) => v.title.split(' ')[1]).filter(Boolean))].sort(), [vehicles]);
  const bodies = ['Sedan', 'SUV', 'Truck', 'Coupe', 'Hatchback', 'Convertible', 'Wagon'];

  const filtered = useMemo(() => {
    const list = vehicles.filter((v) => {
      if (q) {
        const hay = `${v.title} ${v.vin} ${v.stock}`.toLowerCase();
        if (!hay.includes(q.toLowerCase())) return false;
      }
      if (make && !v.title.toLowerCase().includes(make.toLowerCase())) return false;
      if (body && v.body !== body) return false;
      if (title && v.title_status.toLowerCase() !== title.toLowerCase()) return false;
      if (maxPrice) {
        if (v.price_num == null) return false;
        if (v.price_num > Number(maxPrice)) return false;
      }
      if (maxMiles && v.mileage > Number(maxMiles)) return false;
      return true;
    });
    const year = (x: typeof list[number]) => Number(x.title.slice(0, 4)) || 0;
    return list.sort((a, b) => {
      if (sort === 'priceAsc') return (a.price_num ?? 1e9) - (b.price_num ?? 1e9);
      if (sort === 'priceDesc') return (b.price_num ?? -1) - (a.price_num ?? -1);
      if (sort === 'milesAsc') return a.mileage - b.mileage;
      return year(b) - year(a);
    });
  }, [vehicles, q, make, body, title, maxPrice, maxMiles, sort]);

  const active = [
    q && { k: 'q', label: `“${q}”` },
    make && { k: 'make', label: make },
    body && { k: 'body', label: body },
    title && { k: 'title', label: t.labels[title.toLowerCase() as 'clean' | 'rebuilt' | 'salvage'] || title },
    maxPrice && { k: 'maxPrice', label: `≤ ${money(Number(maxPrice), lang)}` },
    maxMiles && { k: 'maxMiles', label: `≤ ${Number(maxMiles).toLocaleString('en-US')} mi` }
  ].filter(Boolean) as { k: string; label: string }[];

  function clearAll() {
    setParams(new URLSearchParams(), { replace: true });
    setVisible(18);
  }

  const filters = (
    <>
      <div className="filter-group">
        <label className="filter-label" htmlFor="f-q">{lang === 'es' ? 'Buscar' : 'Search'}</label>
        <div className="input-search">
          <Icon name="search" size={16} />
          <input id="f-q" value={q} onChange={(e) => set('q', e.target.value)} placeholder={t.inventory.search} />
        </div>
      </div>
      <div className="filter-group">
        <span className="filter-label">{t.labels.title}</span>
        <div className="pill-row">
          {['', 'clean', 'rebuilt', 'salvage'].map((x) => (
            <button key={x || 'all'} className={`pill ${title === x ? 'active' : ''}`} onClick={() => set('title', x)}>
              {x === '' ? t.labels.all : t.labels[x as 'clean' | 'rebuilt' | 'salvage']}
            </button>
          ))}
        </div>
      </div>
      <div className="filter-group">
        <label className="filter-label" htmlFor="f-make">{t.search.make}</label>
        <select id="f-make" className="field-input" value={make} onChange={(e) => set('make', e.target.value)}>
          <option value="">{t.inventory.allMakes}</option>
          {makes.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
      </div>
      <div className="filter-group">
        <span className="filter-label">{t.search.body}</span>
        <div className="pill-row wrap">
          {bodies.map((b) => (
            <button key={b} className={`pill ${body === b ? 'active' : ''}`} onClick={() => set('body', body === b ? '' : b)}>{b}</button>
          ))}
        </div>
      </div>
      <div className="filter-group">
        <label className="filter-label" htmlFor="f-price">{t.inventory.maxPrice}</label>
        <select id="f-price" className="field-input" value={maxPrice} onChange={(e) => set('maxPrice', e.target.value)}>
          <option value="">{t.inventory.anyPrice}</option>
          {[6000, 8000, 10000, 12000, 15000, 20000, 30000].map((p) => <option key={p} value={p}>{money(p, lang)}</option>)}
        </select>
      </div>
      <div className="filter-group">
        <label className="filter-label" htmlFor="f-miles">{t.inventory.maxMiles}</label>
        <select id="f-miles" className="field-input" value={maxMiles} onChange={(e) => set('maxMiles', e.target.value)}>
          <option value="">{t.inventory.anyMiles}</option>
          {[50000, 75000, 100000, 125000, 150000, 200000].map((m) => <option key={m} value={m}>{m.toLocaleString('en-US')} mi</option>)}
        </select>
      </div>
      <button className="btn btn-outline btn-block filter-clear" onClick={clearAll}>{t.inventory.clear}</button>
    </>
  );

  return (
    <>
      <section className="page-head">
        <div className="container">
          <span className="eyebrow">{lang === 'es' ? 'Smithfield, NC' : 'Smithfield, NC'}</span>
          <h1>{t.inventory.title}</h1>
          <p>{t.inventory.sub}</p>
          <div className="page-head-meta">
            <span className="count-badge">{loading ? '…' : filtered.length} {t.inventory.count}</span>
            {updatedAt && <span className="muted">{lang === 'es' ? 'Actualizado' : 'Updated'}: {updatedAt}</span>}
          </div>
        </div>
      </section>

      <div className="container inventory-layout">
        <aside className="filter-sidebar" aria-label={t.inventory.filters}>
          {filters}
        </aside>

        <div className="inventory-main">
          <div className="inventory-toolbar">
            <button className="btn btn-outline btn-sm mobile-filter-btn" onClick={() => setDrawer(true)}>
              <Icon name="filter" size={17} /> {t.inventory.filters}
              {active.length > 0 && <span className="filter-count">{active.length}</span>}
            </button>
            <div className="active-chips">
              {active.map((a) => (
                <button key={a.k} className="chip" onClick={() => set(a.k, '')}>{a.label} <Icon name="x" size={12} /></button>
              ))}
              {active.length > 1 && <button className="chip-clear" onClick={clearAll}>{t.inventory.clear}</button>}
            </div>
            <label className="sort-select">
              <span>{t.inventory.sort}</span>
              <select value={sort} onChange={(e) => set('sort', e.target.value)}>
                <option value="new">{t.inventory.sortNew}</option>
                <option value="priceAsc">{t.inventory.sortPriceAsc}</option>
                <option value="priceDesc">{t.inventory.sortPriceDesc}</option>
                <option value="milesAsc">{t.inventory.sortMilesAsc}</option>
              </select>
            </label>
          </div>

          {error && (
            <div className="error-banner" role="alert">
              <div><strong>{t.common.errorTitle}</strong><p>{t.common.errorBody}</p></div>
              <button className="btn btn-outline btn-sm" onClick={reload}>{t.common.retry}</button>
            </div>
          )}

          {loading ? (
            <div className="vehicle-grid three">
              {Array.from({ length: 9 }).map((_, i) => <div className="vcard skeleton" key={i}><div className="sk-media" /><div className="sk-body"><div className="sk-line w70" /><div className="sk-line w40" /><div className="sk-line w50" /></div></div>)}
            </div>
          ) : filtered.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon"><Icon name="search" size={30} /></span>
              <h3>{t.inventory.none}</h3>
              <p>{t.inventory.noneSub}</p>
              <div className="empty-actions">
                <button className="btn btn-primary" onClick={clearAll}>{t.inventory.reset}</button>
                <Link to="/contacto" className="btn btn-outline">{t.common.message}</Link>
              </div>
            </div>
          ) : (
            <>
              <div className="vehicle-grid three">
                {filtered.slice(0, visible).map((v) => <VehicleCard key={v.id} v={v} />)}
              </div>
              {visible < filtered.length && (
                <div className="load-more-wrap">
                  <button className="btn btn-outline btn-lg" onClick={() => setVisible((v) => v + 18)}>
                    {t.inventory.loadMore} ({filtered.length - visible}) <Icon name="chevronDown" size={18} />
                  </button>
                </div>
              )}
              <p className="footnote">* {lang === 'es' ? 'Pago quincenal estimado con 25% de inicial a 24 meses y 0% de interés. No es una oferta de crédito.' : 'Estimated biweekly payment with 25% down over 24 months at 0% interest. Not a credit offer.'}</p>
            </>
          )}
        </div>
      </div>

      <div className={`filter-drawer${drawer ? ' open' : ''}`} aria-hidden={!drawer}>
        <div className="filter-drawer-head">
          <strong>{t.inventory.filters}</strong>
          <button className="icon-btn" onClick={() => setDrawer(false)} aria-label={t.common.close}><Icon name="x" size={24} /></button>
        </div>
        <div className="filter-drawer-body">{filters}</div>
        <div className="filter-drawer-foot">
          <button className="btn btn-primary btn-block btn-lg" onClick={() => setDrawer(false)}>
            {t.inventory.apply} ({filtered.length})
          </button>
        </div>
      </div>
      {drawer && <button className="drawer-backdrop" aria-label={t.common.close} onClick={() => setDrawer(false)} />}
    </>
  );
}
