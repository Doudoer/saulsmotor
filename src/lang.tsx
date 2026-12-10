import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { copy, type Lang } from './i18n';

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: typeof copy.es };
const LangContext = createContext<Ctx>({ lang: 'es', setLang: () => {}, t: copy.es });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = localStorage.getItem('sauls-lang');
    if (saved === 'en' || saved === 'es') return saved;
    const device = navigator.languages?.[0] || navigator.language || '';
    return /^en\b/i.test(device) ? 'en' : 'es';
  });
  useEffect(() => {
    localStorage.setItem('sauls-lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);
  const value = useMemo(() => ({ lang, setLang: setLangState, t: copy[lang] as typeof copy.es }), [lang]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);

export const money = (n: number | null | undefined, lang: Lang) =>
  n == null ? '' : new Intl.NumberFormat(lang === 'es' ? 'es-US' : 'en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

export const num = (n: number, lang: Lang) => new Intl.NumberFormat(lang === 'es' ? 'es-US' : 'en-US').format(n);

export const titleLabel = (status: string, lang: Lang) => {
  const s = status.toLowerCase();
  if (s === 'clean') return lang === 'es' ? 'Título limpio' : 'Clean title';
  if (s === 'rebuilt') return lang === 'es' ? 'Título reconstruido' : 'Rebuilt title';
  if (s === 'salvage') return lang === 'es' ? 'Salvage' : 'Salvage';
  return lang === 'es' ? 'Título por confirmar' : 'Title to confirm';
};

export const bodyLabel = (body: string, lang: Lang) => {
  const map: Record<string, [string, string]> = {
    Sedan: ['Sedán', 'Sedan'], SUV: ['SUV', 'SUV'], Truck: ['Camioneta', 'Truck'], Coupe: ['Coupé', 'Coupe'],
    Hatchback: ['Hatchback', 'Hatchback'], Convertible: ['Convertible', 'Convertible'], Wagon: ['Familiar', 'Wagon'],
    Van: ['Van', 'Van'], Motorcycle: ['Moto', 'Motorcycle']
  };
  return map[body]?.[lang === 'es' ? 0 : 1] || body;
};

export const transmissionLabel = (v: string, lang: Lang) =>
  /manual/i.test(v) ? (lang === 'es' ? 'Manual' : 'Manual') : v ? (lang === 'es' ? 'Automática' : 'Automatic') : '—';

export const fuelLabel = (v: string, lang: Lang) => {
  if (/flex/i.test(v)) return 'Flex-fuel';
  if (/gas/i.test(v)) return lang === 'es' ? 'Gasolina' : 'Gasoline';
  return v || '—';
};

export const waPhone = '19199348800';
export const phoneDisplay = '(919) 934-8800';
export const telHref = 'tel:+19199348800';
export const smsHref = 'sms:+19199348800';
export const address = '304 Fareway Dr, Smithfield, NC 27577';
export const mapsHref = 'https://www.google.com/maps/dir/?api=1&destination=Sauls+Motor+Co+304+Fareway+Dr+Smithfield+NC+27577';

export const titleTone = (status: string) => {
  const s = status.toLowerCase();
  if (s === 'clean') return 'ok';
  if (s === 'rebuilt') return 'warn';
  if (s === 'salvage') return 'danger';
  return 'neutral';
};
