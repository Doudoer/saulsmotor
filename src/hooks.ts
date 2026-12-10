import { useEffect, useState } from 'react';
import type { Vehicle } from './types';
import { getVehicles } from './api';

let cache: { vehicles: Vehicle[]; updatedAt: string } | null = null;
let pending: Promise<{ vehicles: Vehicle[]; updatedAt: string }> | null = null;

export function useVehicles() {
  const [data, setData] = useState<{ vehicles: Vehicle[]; updatedAt: string } | null>(cache);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(!cache);

  useEffect(() => {
    if (data) return;
    let alive = true;
    if (!pending) pending = getVehicles();
    pending
      .then((d) => { cache = d; if (alive) { setData(d); setLoading(false); } })
      .catch(() => { pending = null; if (alive) { setError('load'); setLoading(false); } });
    return () => { alive = false; };
  }, [data]);

  return { vehicles: data?.vehicles || [], updatedAt: data?.updatedAt, loading, error, reload: () => { cache = null; pending = null; setData(null); setError(''); setLoading(true); } };
}

export function useVehicle(id: string | undefined) {
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    if (!id) return;
    let alive = true;
    setLoading(true); setError('');
    const fromCache = cache?.vehicles.find((v) => v.id === id);
    if (fromCache) { setVehicle(fromCache); setLoading(false); return; }
    import('./api').then(({ getVehicle }) => getVehicle(id))
      .then((v) => { if (alive) { setVehicle(v); setLoading(false); } })
      .catch(() => { if (alive) { setError('load'); setLoading(false); } });
    return () => { alive = false; };
  }, [id]);
  return { vehicle, loading, error };
}
