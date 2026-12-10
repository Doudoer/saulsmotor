import { useState } from 'react';
import type { LeadType, Vehicle } from '../types';
import { sendLead } from '../api';
import { useLang, telHref, phoneDisplay } from '../lang';
import { Icon } from './Icon';
import { TitleBadge } from './VehicleCard';

type Props = {
  type: LeadType;
  vehicle?: Vehicle;
  sourcePage?: string;
  heading?: string;
  intro?: string;
  cta?: string;
  compact?: boolean;
};

export function LeadForm({ type, vehicle, sourcePage, heading, intro, cta, compact }: Props) {
  const { t, lang } = useLang();
  const [form, setForm] = useState<Record<string, string>>({});
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');
  const [error, setError] = useState('');
  const [touched, setTouched] = useState(false);

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const messageRequired = type === 'complaint' || type === 'contact' || type === 'vehicle-inquiry';

  function buildMessage() {
    const extra: string[] = [];
    const push = (label: string, key: string) => { if (form[key]) extra.push(`${label}: ${form[key]}`); };
    if (type === 'financing') {
      push(lang === 'es' ? 'Ingreso mensual' : 'Monthly income', 'income');
      push(lang === 'es' ? 'Trabajo' : 'Employer', 'employment');
      push(lang === 'es' ? 'Inicial disponible' : 'Down payment available', 'down');
    }
    if (type === 'test-drive' || type === 'service') {
      push(lang === 'es' ? 'Fecha preferida' : 'Preferred date', 'day');
      push(lang === 'es' ? 'Hora preferida' : 'Preferred time', 'time');
    }
    if (type === 'service') push(lang === 'es' ? 'Servicio' : 'Service', 'serviceType');
    if (type === 'trade-in') {
      push(lang === 'es' ? 'Año' : 'Year', 'tradeYear');
      push(lang === 'es' ? 'Marca' : 'Make', 'tradeMake');
      push(lang === 'es' ? 'Modelo' : 'Model', 'tradeModel');
      push(lang === 'es' ? 'Millaje' : 'Mileage', 'tradeMiles');
      push(lang === 'es' ? 'Condición' : 'Condition', 'tradeCondition');
      push('VIN', 'tradeVin');
    }
    if (type === 'complaint') push(lang === 'es' ? 'Tema' : 'Topic', 'topic');
    return [form.message, ...extra].filter(Boolean).join('\n');
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    setError('');
    if (!form.name?.trim() || form.name.trim().length < 2) { setError(lang === 'es' ? 'Escribe tu nombre completo.' : 'Enter your full name.'); return; }
    const digits = (form.phone || '').replace(/\D/g, '');
    if (digits.length < 10) { setError(lang === 'es' ? 'Escribe un teléfono válido de 10 dígitos.' : 'Enter a valid 10-digit phone number.'); return; }
    if (!consent) { setError(lang === 'es' ? 'Necesitamos tu autorización para contactarte.' : 'We need your permission to contact you.'); return; }
    if (messageRequired && (form.message || '').trim().length < 5) {
      setError(lang === 'es' ? 'Cuéntanos brevemente en qué podemos ayudarte.' : 'Briefly tell us how we can help.');
      return;
    }
    setState('sending');
    try {
      await sendLead({
        type,
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email?.trim(),
        message: buildMessage(),
        vehicleId: vehicle?.id,
        vehicleTitle: vehicle?.title,
        sourcePage: sourcePage || location.pathname,
        consent
      });
      setState('done');
    } catch (err) {
      setState('idle');
      const msg = err instanceof Error ? err.message : '';
      setError(msg && msg.length < 200 && !msg.includes('HTTP') ? msg : t.forms.errorGeneric);
    }
  }

  if (state === 'done') {
    return (
      <div className={`lead-form card ${compact ? 'compact' : ''}`} role="status">
        <div className="lead-success">
          <span className="success-ring"><Icon name="check" size={26} /></span>
          <h3>{t.forms.successTitle}</h3>
          <p>{t.forms.successBody}</p>
          <div className="lead-success-actions">
            <a className="btn btn-primary" href={telHref}><Icon name="phone" size={17} /> {phoneDisplay}</a>
            <button className="btn btn-outline" onClick={() => { setState('idle'); setForm({}); setConsent(false); setTouched(false); }}>
              {t.forms.another}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const inputClass = (key: string) => `field-input${touched && !form[key] && (key === 'name' || key === 'phone' || (key === 'message' && messageRequired)) ? ' invalid' : ''}`;

  return (
    <form className={`lead-form card ${compact ? 'compact' : ''}`} onSubmit={submit} noValidate>
      {(heading || vehicle) && (
        <div className="lead-form-head">
          {vehicle && (
            <div className="lead-vehicle">
              {(vehicle.cover || vehicle.photo) && <img src={vehicle.cover || vehicle.photo} alt={vehicle.title} loading="lazy" />}
              <div>
                <strong>{vehicle.title}</strong>
                <span>VIN {vehicle.vin}</span>
                <TitleBadge status={vehicle.title_status} />
              </div>
            </div>
          )}
          {heading && <h3 className="lead-heading">{heading}</h3>}
          {intro && <p className="lead-intro">{intro}</p>}
        </div>
      )}

      <p className="form-hint">{type === 'financing' ? t.forms.noSsn : t.forms.requiredHint}</p>
      {type === 'complaint' && <p className="form-case-note"><Icon name="shield" size={16} /> {t.forms.caseNote}</p>}

      <div className="form-grid">
        <label className="field">
          <span className="field-label">{t.forms.name} *</span>
          <input className={inputClass('name')} value={form.name || ''} onChange={set('name')} autoComplete="name" placeholder={lang === 'es' ? 'María López' : 'Maria Lopez'} />
        </label>
        <label className="field">
          <span className="field-label">{t.forms.phone} *</span>
          <input className={inputClass('phone')} value={form.phone || ''} onChange={set('phone')} inputMode="tel" autoComplete="tel" placeholder="(919) 555-0123" />
        </label>
        <label className="field field-full">
          <span className="field-label">{t.forms.email} <span className="muted">({t.common.optional})</span></span>
          <input className="field-input" type="email" value={form.email || ''} onChange={set('email')} autoComplete="email" placeholder="maria@correo.com" />
        </label>

        {type === 'financing' && (
          <>
            <label className="field">
              <span className="field-label">{t.forms.income}</span>
              <select className="field-input" value={form.income || ''} onChange={set('income')}>
                <option value="">—</option>
                {['< $1,500', '$1,500 – $2,500', '$2,500 – $4,000', '$4,000+'].map((r) => (
                  <option key={r} value={r}>{r} / {lang === 'es' ? 'mes' : 'month'}</option>
                ))}
              </select>
            </label>
            <label className="field">
              <span className="field-label">{t.forms.down}</span>
              <input className="field-input" value={form.down || ''} onChange={set('down')} inputMode="numeric" placeholder={lang === 'es' ? '$1,500' : '$1,500'} />
            </label>
            <label className="field field-full">
              <span className="field-label">{t.forms.employment}</span>
              <input className="field-input" value={form.employment || ''} onChange={set('employment')} placeholder={lang === 'es' ? 'Empresa o tipo de trabajo' : 'Employer or type of work'} />
            </label>
          </>
        )}

        {(type === 'test-drive' || type === 'service') && (
          <>
            <label className="field">
              <span className="field-label">{t.forms.preferredDay}</span>
              <input className="field-input" type="date" value={form.day || ''} onChange={set('day')} />
            </label>
            <label className="field">
              <span className="field-label">{t.forms.preferredTime}</span>
              <select className="field-input" value={form.time || ''} onChange={set('time')}>
                <option value="">—</option>
                <option value="9:00 AM">9:00 AM</option>
                <option value="11:00 AM">11:00 AM</option>
                <option value="1:00 PM">1:00 PM</option>
                <option value="3:00 PM">3:00 PM</option>
                <option value="5:00 PM">5:00 PM</option>
              </select>
            </label>
          </>
        )}

        {type === 'service' && (
          <label className="field field-full">
            <span className="field-label">{t.forms.serviceType}</span>
            <select className="field-input" value={form.serviceType || ''} onChange={set('serviceType')}>
              <option value="">—</option>
              <option>{t.forms.serviceOil}</option>
              <option>{t.forms.serviceBrakes}</option>
              <option>{t.forms.serviceDiagnostic}</option>
              <option>{t.forms.serviceAc}</option>
              <option>{t.forms.serviceOther}</option>
            </select>
          </label>
        )}

        {type === 'trade-in' && (
          <>
            <label className="field">
              <span className="field-label">{t.forms.tradeYear}</span>
              <input className="field-input" value={form.tradeYear || ''} onChange={set('tradeYear')} inputMode="numeric" placeholder="2014" />
            </label>
            <label className="field">
              <span className="field-label">{t.forms.tradeMake}</span>
              <input className="field-input" value={form.tradeMake || ''} onChange={set('tradeMake')} placeholder="Toyota" />
            </label>
            <label className="field">
              <span className="field-label">{t.forms.tradeModel}</span>
              <input className="field-input" value={form.tradeModel || ''} onChange={set('tradeModel')} placeholder="Corolla" />
            </label>
            <label className="field">
              <span className="field-label">{t.forms.tradeMiles}</span>
              <input className="field-input" value={form.tradeMiles || ''} onChange={set('tradeMiles')} inputMode="numeric" placeholder="120,000" />
            </label>
            <label className="field">
              <span className="field-label">{t.forms.tradeCondition}</span>
              <select className="field-input" value={form.tradeCondition || ''} onChange={set('tradeCondition')}>
                <option value="">—</option>
                <option>{t.forms.conditionGood}</option>
                <option>{t.forms.conditionFair}</option>
                <option>{t.forms.conditionPoor}</option>
              </select>
            </label>
            <label className="field">
              <span className="field-label">{t.forms.tradeVin}</span>
              <input className="field-input" value={form.tradeVin || ''} onChange={set('tradeVin')} placeholder="17 caracteres" />
            </label>
          </>
        )}

        {type === 'complaint' && (
          <label className="field field-full">
            <span className="field-label">{t.forms.complaintAbout}</span>
            <select className="field-input" value={form.topic || ''} onChange={set('topic')}>
              <option value="">—</option>
              <option>{t.forms.complaintSales}</option>
              <option>{t.forms.complaintService}</option>
              <option>{t.forms.complaintPayment}</option>
              <option>{t.forms.complaintOther}</option>
            </select>
          </label>
        )}

        <label className="field field-full">
          <span className="field-label">
            {type === 'complaint' ? (lang === 'es' ? '¿Qué pasó?' : 'What happened?') : t.forms.message}
            {(messageRequired ? ' *' : ` (${t.common.optional})`)}
          </span>
          <textarea className={inputClass('message')} value={form.message || ''} onChange={set('message')} rows={compact ? 3 : 4}
            placeholder={lang === 'es' ? 'Cuéntanos con tus palabras…' : 'Tell us in your own words…'} />
        </label>
      </div>
      <input type="text" name="company_website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <label className="consent">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
        <span>{t.forms.consent}</span>
      </label>

      {error && <div className="form-error" role="alert"><Icon name="shield" size={17} /> <span>{error}</span></div>}

      <button className="btn btn-primary btn-block btn-lg" disabled={state === 'sending'}>
        {state === 'sending' ? t.common.sending : (cta || t.common.send)} <Icon name="arrow" size={18} />
      </button>
      <p className="form-privacy"><a href="/transparencia#privacidad">{t.forms.privacy}</a></p>
    </form>
  );
}
