import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useLang } from '../lang';
import { Icon } from './Icon';
import { telHref, smsHref, mapsHref, address, phoneDisplay } from '../lang';

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className={`logo${light ? ' logo-on-dark' : ''}`} aria-label="Sauls Motor Company — inicio">
      <img src="/brand/logo-real.png" alt="Sauls Motor Company" className="logo-img" width={286} height={117} />
    </Link>
  );
}

function TopBar() {
  const { lang, setLang, t } = useLang();
  return (
    <div className="topbar">
      <div className="container topbar-inner">
        <div className="topbar-left">
          <span className="topbar-item"><Icon name="map" size={14} /> {address}</span>
          <span className="topbar-sep" />
          <span className="topbar-item"><Icon name="clock" size={14} /> {t.top.hours}</span>
        </div>
        <div className="topbar-right">
          <a className="topbar-phone" href={telHref}><Icon name="phone" size={14} /> {phoneDisplay}</a>
          <button className="lang-btn" onClick={() => setLang(lang === 'es' ? 'en' : 'es')} aria-label="Switch language">
            {lang === 'es' ? 'EN' : 'ES'}
          </button>
        </div>
      </div>
    </div>
  );
}

function Header() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const loc = useLocation();

  useEffect(() => { setOpen(false); }, [loc.pathname]);
  useEffect(() => {
    document.body.classList.toggle('nav-open', open);
    return () => document.body.classList.remove('nav-open');
  }, [open]);

  const links = [
    ['/inventario', t.nav.inventory],
    ['/financiamiento', t.nav.finance],
    ['/vende-tu-auto', t.nav.trade],
    ['/servicio', t.nav.service],
    ['/nosotros', t.nav.about],
    ['/resenas', t.nav.reviews],
    ['/reclamos', t.nav.complaints],
    ['/contacto', t.nav.contact]
  ] as const;
  const drawerLinks = [['/', t.nav.home] as const, ...links];

  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <Logo />
          <nav className="nav-desktop" aria-label="Principal">
            {links.map(([to, label]) => (
              <NavLink key={to} to={to} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="header-actions">
            <a className="icon-btn" href={telHref} aria-label={t.common.call}><Icon name="phone" size={19} /></a>
            <Link to="/financiamiento#aplicar" className="btn btn-primary btn-sm header-cta">{t.nav.cta}</Link>
            <button className="icon-btn menu-btn" onClick={() => setOpen(true)} aria-label={t.nav.menu} aria-expanded={open}>
              <Icon name="menu" size={24} />
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-drawer${open ? ' open' : ''}`} aria-hidden={!open}>
        <div className="drawer-head">
          <Logo light />
          <button className="icon-btn drawer-close" onClick={() => setOpen(false)} aria-label={t.common.close}>
            <Icon name="x" size={26} />
          </button>
        </div>
        <nav className="drawer-nav" aria-label="Móvil">
          {drawerLinks.map(([to, label], i) => (
            <NavLink key={to} to={to} end={to === '/'} className="drawer-link" style={{ animationDelay: `${i * 40}ms` }}>
              {label} <Icon name="arrow" size={18} />
            </NavLink>
          ))}
          <NavLink to="/transparencia" className="drawer-link small">{t.nav.trust} <Icon name="arrow" size={16} /></NavLink>
        </nav>
        <div className="drawer-foot">
          <Link to="/financiamiento#aplicar" className="btn btn-primary btn-block">{t.nav.cta}</Link>
          <a href={telHref} className="btn btn-ghost-light btn-block"><Icon name="phone" size={18} /> {phoneDisplay}</a>
          <a href={smsHref} className="drawer-text-link">{t.common.text}</a>
        </div>
      </div>
      {open && <button className="drawer-backdrop" aria-label={t.common.close} onClick={() => setOpen(false)} />}
    </>
  );
}

function Footer() {
  const { t, lang } = useLang();
  return (
    <footer className="footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Logo light />
          <p className="footer-tag">{t.footer.tagline}</p>
          <div className="footer-contact">
            <a href={telHref}><Icon name="phone" size={16} /> {phoneDisplay}</a>
            <a href={mapsHref} target="_blank" rel="noreferrer"><Icon name="map" size={16} /> {address}</a>
          </div>
          <div className="footer-hours">
            <span>{t.visit.salesHours}: {t.top.hours}</span>
            <span>{t.visit.serviceHours}: {lang === 'es' ? 'Lun–Jue 8–5 · Vie 8–12' : 'Mon–Thu 8–5 · Fri 8–12'}</span>
          </div>
        </div>
        <div className="footer-col">
          <h4>{t.footer.inventory}</h4>
          <Link to="/inventario">{t.nav.inventory}</Link>
          <Link to="/inventario?title=clean">{t.labels.clean}</Link>
          <Link to="/inventario?body=SUV">SUV</Link>
          <Link to="/inventario?body=Truck">{t.labels.truck}</Link>
        </div>
        <div className="footer-col">
          <h4>{t.footer.company}</h4>
          <Link to="/nosotros">{t.nav.about}</Link>
          <Link to="/financiamiento">{t.nav.finance}</Link>
          <Link to="/vende-tu-auto">{t.nav.trade}</Link>
          <Link to="/servicio">{t.nav.service}</Link>
          <Link to="/transparencia">{t.nav.trust}</Link>
        </div>
        <div className="footer-col">
          <h4>{t.footer.help}</h4>
          <Link to="/contacto">{t.nav.contact}</Link>
          <Link to="/reclamos">{t.footer.complaint}</Link>
          <Link to="/resenas">{t.footer.reviews}</Link>
          <a href={smsHref}>{t.common.text}</a>
          <a href={mapsHref} target="_blank" rel="noreferrer">{t.visit.directions}</a>
        </div>
      </div>
      <div className="container footer-legal">
        <p className="footer-disclaimer">{t.footer.disclaimer}</p>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Sauls Motor Company, Inc. {t.footer.rights}</span>
          <span className="footer-mini-links">
            <Link to="/transparencia#privacidad">{t.footer.privacy}</Link>
            <Link to="/transparencia#terminos">{t.footer.terms}</Link>
            <Link to="/transparencia#accesibilidad">{t.footer.accessibility}</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}

function useReveal() {
  const loc = useLocation();
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'));
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [loc.pathname]);
}

export function Layout() {
  const loc = useLocation();
  useReveal();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior }); }, [loc.pathname]);
  return (
    <>
      <a href="#main" className="skip-link">Saltar al contenido</a>
      <TopBar />
      <Header />
      <main id="main"><Outlet /></main>
      <Footer />
    </>
  );
}
