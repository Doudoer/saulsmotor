import express from 'express';
import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const db = new DatabaseSync(path.join(root, 'data', 'leads.db'));

db.exec(`
CREATE TABLE IF NOT EXISTS leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  type TEXT NOT NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  vehicle_id TEXT,
  vehicle_title TEXT,
  message TEXT,
  source_page TEXT,
  status TEXT NOT NULL DEFAULT 'nuevo',
  notes TEXT
);
`);

const vehicles = JSON.parse(fs.readFileSync(path.join(root, 'data', 'vehicles.json'), 'utf8'));

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '64kb' }));

const hits = new Map();
function rateLimit(req, res, next) {
  const ip = req.ip || 'x';
  const now = Date.now();
  const entry = hits.get(ip) || { count: 0, reset: now + 10 * 60 * 1000 };
  if (now > entry.reset) { entry.count = 0; entry.reset = now + 10 * 60 * 1000; }
  entry.count += 1;
  hits.set(ip, entry);
  if (entry.count > 12) return res.status(429).json({ ok: false, error: 'Demasiadas solicitudes. Intenta de nuevo en unos minutos.' });
  next();
}

function clean(v, max = 500) {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

const LEAD_TYPES = new Set(['financing', 'test-drive', 'trade-in', 'service', 'contact', 'complaint', 'vehicle-inquiry']);

app.post('/api/leads', rateLimit, (req, res) => {
  const b = req.body || {};
  const name = clean(b.name, 120);
  const phone = clean(b.phone, 40).replace(/[^\d+().\-\s]/g, '');
  const email = clean(b.email, 160);
  const type = LEAD_TYPES.has(b.type) ? b.type : 'contact';
  const message = clean(b.message, 2000);
  const vehicleId = clean(b.vehicleId, 80) || null;
  const vehicleTitle = clean(b.vehicleTitle, 180) || null;
  const sourcePage = clean(b.sourcePage, 80) || null;

  if (b.consent !== true) return res.status(400).json({ ok: false, error: 'Necesitamos tu autorización para contactarte.' });
  if (name.length < 2) return res.status(400).json({ ok: false, error: 'Escribe tu nombre.' });
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) return res.status(400).json({ ok: false, error: 'Escribe un teléfono válido de 10 dígitos.' });
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return res.status(400).json({ ok: false, error: 'Revisa el correo electrónico.' });
  if ((type === 'complaint' || type === 'contact' || type === 'vehicle-inquiry') && message.length < 5) {
    return res.status(400).json({ ok: false, error: 'Cuéntanos brevemente en qué podemos ayudarte.' });
  }

  const stmt = db.prepare(`INSERT INTO leads (type, name, phone, email, vehicle_id, vehicle_title, message, source_page)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`);
  const info = stmt.run(type, name, phone, email || null, vehicleId, vehicleTitle, message || null, sourcePage);
  res.status(201).json({ ok: true, id: Number(info.lastInsertRowid), message: 'Recibido. Te contactamos hoy mismo en horario de atención.' });
});

function requireAdmin(req, res, next) {
  const key = process.env.ADMIN_KEY || 'sauls-demo-2026';
  const provided = req.get('x-admin-key') || req.query.key;
  if (provided !== key) return res.status(401).json({ ok: false, error: 'No autorizado.' });
  next();
}

app.get('/api/leads', requireAdmin, (req, res) => {
  const rows = db.prepare(`SELECT * FROM leads ORDER BY id DESC LIMIT 500`).all();
  const counts = db.prepare(`SELECT status, COUNT(*) n FROM leads GROUP BY status`).all();
  res.json({ ok: true, leads: rows, counts });
});

app.patch('/api/leads/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const status = clean(req.body?.status, 20);
  const notes = clean(req.body?.notes, 1000);
  if (!id) return res.status(400).json({ ok: false, error: 'Id inválido.' });
  if (!['nuevo', 'contactado', 'resuelto', 'descartado'].includes(status)) {
    return res.status(400).json({ ok: false, error: 'Estatus inválido.' });
  }
  db.prepare(`UPDATE leads SET status = ?, notes = COALESCE(NULLIF(?, ''), notes) WHERE id = ?`).run(status, notes, id);
  res.json({ ok: true });
});

app.get('/api/vehicles', (req, res) => {
  res.json({
    ok: true,
    updatedAt: '2026-12-09',
    vehicles: vehicles.map(({ features, photos, ...v }) => ({
      ...v,
      cover: photos?.length ? `/covers/${v.id}.jpg` : '',
      photo: photos?.[0] || '',
      photoCount: photos?.length || 0
    }))
  });
});

app.get('/api/vehicles/:id', (req, res) => {
  const v = vehicles.find((x) => x.id === req.params.id);
  if (!v) return res.status(404).json({ ok: false, error: 'Vehículo no encontrado.' });
  res.json({
    ok: true,
    vehicle: {
      ...v,
      cover: v.photos?.length ? `/covers/${v.id}.jpg` : '',
      photo: v.photos?.[0] || ''
    }
  });
});

app.get('/api/health', (req, res) => res.json({ ok: true }));

if (process.env.NODE_ENV === 'production' || fs.existsSync(path.join(root, 'dist'))) {
  app.use(express.static(path.join(root, 'dist'), { maxAge: '1h' }));
  app.get(/^(?!\/api).*/, (req, res) => res.sendFile(path.join(root, 'dist', 'index.html')));
}

const port = Number(process.env.PORT || 8787);
app.listen(port, () => console.log(`Sauls API en http://localhost:${port}`));
