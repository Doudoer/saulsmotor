import type { Vehicle, LeadType } from './types';

async function json<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, init);
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new Error(data?.error || `HTTP ${res.status}`);
  if (data === null) throw new Error(`HTTP ${res.status}`);
  return data as T;
}

export async function getVehicles(): Promise<{ vehicles: Vehicle[]; updatedAt: string }> {
  try {
    const d = await json<{ ok: boolean; vehicles: Vehicle[]; updatedAt: string }>('/api/vehicles');
    if (!d?.vehicles?.length) throw new Error('Sin datos de la API');
    return { vehicles: d.vehicles, updatedAt: d.updatedAt };
  } catch {
    const { STATIC_VEHICLES, STATIC_UPDATED_AT } = await import('./data/inventory');
    return { vehicles: STATIC_VEHICLES, updatedAt: STATIC_UPDATED_AT };
  }
}

export async function getVehicle(id: string): Promise<Vehicle> {
  try {
    const d = await json<{ ok: boolean; vehicle: Vehicle }>(`/api/vehicles/${encodeURIComponent(id)}`);
    if (!d?.vehicle?.id) throw new Error('Sin datos de la API');
    return d.vehicle;
  } catch {
    const { STATIC_VEHICLES } = await import('./data/inventory');
    const found = STATIC_VEHICLES.find((v) => v.id === id);
    if (!found) throw new Error('Vehículo no encontrado.');
    return found;
  }
}

export interface LeadInput {
  type: LeadType;
  name: string;
  phone: string;
  email?: string;
  message?: string;
  vehicleId?: string;
  vehicleTitle?: string;
  sourcePage?: string;
  consent: boolean;
}

export async function sendLead(input: LeadInput): Promise<{ ok: boolean; id: number; message: string }> {
  const d = await json<{ ok: boolean; id: number; message: string }>('/api/leads', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input)
  });
  if (!d?.ok) throw new Error('HTTP invalid response');
  return d;
}

export interface Lead {
  id: number;
  created_at: string;
  type: string;
  name: string;
  phone: string;
  email: string | null;
  vehicle_id: string | null;
  vehicle_title: string | null;
  message: string | null;
  source_page: string | null;
  status: 'nuevo' | 'contactado' | 'resuelto' | 'descartado';
  notes: string | null;
}

export async function getLeads(key: string): Promise<{ leads: Lead[]; counts: { status: string; n: number }[] }> {
  return json(`/api/leads?key=${encodeURIComponent(key)}`);
}

export async function updateLead(key: string, id: number, status: Lead['status'], notes?: string) {
  return json(`/api/leads/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', 'x-admin-key': key },
    body: JSON.stringify({ status, notes })
  });
}
