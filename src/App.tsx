import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation, Navigate } from 'react-router-dom';
import { LangProvider, useLang } from './lang';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import Inventory from './pages/Inventory';
import VehiclePage from './pages/Vehicle';
import Finance from './pages/Finance';
import Trade from './pages/Trade';
import Service from './pages/Service';
import About from './pages/About';
import Contact from './pages/Contact';
import Trust from './pages/Trust';
import Reviews from './pages/Reviews';
import Complaints from './pages/Complaints';
import Admin from './pages/Admin';

function TitleManager() {
  const loc = useLocation();
  const { lang } = useLang();
  useEffect(() => {
    const map: Record<string, [string, string]> = {
      '/': ['Sauls Motor Company — Autos usados en Smithfield, NC', 'Sauls Motor Company — Used cars in Smithfield, NC'],
      '/inventario': ['Inventario — Sauls Motor Company', 'Inventory — Sauls Motor Company'],
      '/financiamiento': ['Financiamiento propio — Sauls Motor Company', 'In-house financing — Sauls Motor Company'],
      '/vende-tu-auto': ['Vende tu auto — Sauls Motor Company', 'Sell your car — Sauls Motor Company'],
      '/servicio': ['Servicio — Sauls Motor Company', 'Service — Sauls Motor Company'],
      '/nosotros': ['Nosotros — Sauls Motor Company', 'About — Sauls Motor Company'],
      '/contacto': ['Contacto — Sauls Motor Company', 'Contact — Sauls Motor Company'],
      '/transparencia': ['Transparencia — Sauls Motor Company', 'Transparency — Sauls Motor Company'],
      '/resenas': ['Reseñas reales — Sauls Motor Company', 'Real reviews — Sauls Motor Company'],
      '/reclamos': ['Reclamos — Sauls Motor Company', 'Complaints — Sauls Motor Company'],
      '/admin': ['Solicitudes — Sauls Motor', 'Requests — Sauls Motor']
    };
    if (loc.pathname.startsWith('/vehiculo/')) return;
    const key = loc.pathname;
    const title = map[key];
    document.title = title ? title[lang === 'es' ? 0 : 1] : 'Sauls Motor Company';
  }, [loc.pathname, lang]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <LangProvider>
        <TitleManager />
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/inventario" element={<Inventory />} />
            <Route path="/vehiculo/:id" element={<VehiclePage />} />
            <Route path="/financiamiento" element={<Finance />} />
            <Route path="/vende-tu-auto" element={<Trade />} />
            <Route path="/servicio" element={<Service />} />
            <Route path="/nosotros" element={<About />} />
            <Route path="/contacto" element={<Contact />} />
            <Route path="/transparencia" element={<Trust />} />
            <Route path="/resenas" element={<Reviews />} />
            <Route path="/reclamos" element={<Complaints />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </LangProvider>
    </BrowserRouter>
  );
}
