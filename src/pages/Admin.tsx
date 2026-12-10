import { useEffect, useMemo, useState } from 'react';
import { getLeads, updateLead, type Lead } from '../api';
import { useLang } from '../lang';
import { Icon } from '../components/Icon';

const typeKey: Record<string, string> = {
  financing: 'typeFinancing', 'test-drive': 'typeTestDrive', 'trade-in': 'typeTrade', service: 'typeService',
  contact: 'typeContact', complaint: 'typeComplaint', 'vehicle-inquiry': 'typeVehicle'
};

export default function Admin() {
  const { t, lang } = useLang();
  const [key, setKey] = useState(() => sessionStorage.getItem('sauls-admin') || '');
  const [input, setInput] = useState('');
  const [leads, setLeads] = useState<Lead[] | null>(null);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  async function load(k = key) {
    if (!k) return;
    try {
      setError('');
      const d = await getLeads(k);
      setLeads(d.leads);
      sessionStorage.setItem('sauls-admin', k);
      setKey(k);
    } catch (e) {
      setError(t.admin.invalid);
      sessionStorage.removeItem('sauls-admin');
      setKey('');
      setLeads(null);
    }
  }

  useEffect(() => { if (key) load(key); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const filtered = useMemo(() => (leads || []).filter((l) => filter === 'all' || l.status === filter), [leads, filter]);
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: leads?.length || 0 };
    (leads || []).forEach((l) => { c[l.status] = (c[l.status] || 0) + 1; });
    return c;
  }, [leads]);

  async function setStatus(l: Lead, status: Lead['status']) {
    try {
      await updateLead(key, l.id, status);
      setLeads((prev) => prev?.map((x) => x.id === l.id ? { ...x, status } : x) || null);
    } catch { setError(t.forms.errorGeneric); }
  }

  async function saveNotes(l: Lead, notes: string) {
    try {
      await updateLead(key, l.id, l.status, notes);
      setLeads((prev) => prev?.map((x) => x.id === l.id ? { ...x, notes } : x) || null);
    } catch { setError(t.forms.errorGeneric); }
  }

  if (!key || !leads) {
    return (
      <section className="section">
        <div className="container admin-login">
          <h1>{t.admin.title}</h1>
          <p>{t.admin.sub}</p>
          <form className="card admin-login-form" onSubmit={(e) => { e.preventDefault(); load(input); }}>
            <label className="field">
              <span className="field-label">{t.admin.key}</span>
              <input className="field-input" type="password" value={input} onChange={(e) => setInput(e.target.value)} autoFocus />
            </label>
            {error && <div className="form-error" role="alert"><span>{error}</span></div>}
            <button className="btn btn-primary btn-block">{t.admin.enter}</button>
            <p className="muted small">{lang === 'es' ? 'Clave de demostración: sauls-demo-2026' : 'Demo key: sauls-demo-2026'}</p>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="section admin-page">
      <div className="container">
        <div className="admin-head">
          <div>
            <h1>{t.admin.title}</h1>
            <p className="muted">{t.admin.sub}</p>
          </div>
          <button className="btn btn-outline btn-sm" onClick={() => { sessionStorage.removeItem('sauls-admin'); setKey(''); setLeads(null); }}>
            {t.admin.logout}
          </button>
        </div>

        <div className="admin-tabs">
          {['all', 'nuevo', 'contactado', 'resuelto', 'descartado'].map((s) => (
            <button key={s} className={filter === s ? 'active' : ''} onClick={() => setFilter(s)}>
              {s === 'all' ? t.admin.all : t.admin[s as 'nuevo']} <span>{counts[s] || 0}</span>
            </button>
          ))}
        </div>

        {error && <div className="form-error" role="alert"><span>{error}</span></div>}

        {filtered.length === 0 ? (
          <div className="empty-state"><span className="empty-icon"><Icon name="doc" size={28} /></span><h3>{t.admin.empty}</h3></div>
        ) : (
          <div className="lead-list">
            {filtered.map((l) => (
              <article className={`lead-item status-${l.status}`} key={l.id}>
                <div className="lead-item-head">
                  <div>
                    <span className={`lead-type type-${l.type}`}>{t.forms[typeKey[l.type] as 'typeContact'] || l.type}</span>
                    <h3>{l.name} <a href={`tel:${l.phone}`}>{l.phone}</a></h3>
                    {l.email && <span className="muted small">{l.email}</span>}
                  </div>
                  <div className="lead-meta">
                    <span>#{l.id}</span>
                    <time>{l.created_at} UTC</time>
                  </div>
                </div>
                {l.vehicle_title && <p className="lead-vehicle-line"><Icon name="car" size={14} /> {l.vehicle_title}</p>}
                {l.message && <p className="lead-message">{l.message}</p>}
                <div className="lead-actions">
                  <a className="btn btn-outline btn-sm" href={`tel:${l.phone}`}><Icon name="phone" size={15} /> {t.common.call}</a>
                  <a className="btn btn-outline btn-sm" href={`sms:${l.phone}`}>{t.common.text}</a>
                  {l.status !== 'contactado' && <button className="btn btn-ghost btn-sm" onClick={() => setStatus(l, 'contactado')}>{t.admin.markContacted}</button>}
                  {l.status !== 'resuelto' && <button className="btn btn-ghost btn-sm" onClick={() => setStatus(l, 'resuelto')}>{t.admin.markResolved}</button>}
                  {l.status !== 'descartado' && <button className="btn btn-ghost btn-sm danger" onClick={() => setStatus(l, 'descartado')}>{t.admin.markDiscarded}</button>}
                </div>
                <details className="lead-notes">
                  <summary>{t.admin.notes}</summary>
                  <NotesBox initial={l.notes || ''} onSave={(n) => saveNotes(l, n)} label={t.admin.saveNotes} />
                </details>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function NotesBox({ initial, onSave, label }: { initial: string; onSave: (s: string) => void; label: string }) {
  const [notes, setNotes] = useState(initial);
  return (
    <div className="notes-box">
      <textarea className="field-input" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} />
      <button className="btn btn-outline btn-sm" onClick={() => onSave(notes)}>{label}</button>
    </div>
  );
}
