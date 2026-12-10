import type { Vehicle } from '../types';
import vehiclesJson from '../../data/vehicles.json';

const raw = vehiclesJson as unknown as Vehicle[];

export const STATIC_UPDATED_AT = '2026-12-09';

export const STATIC_VEHICLES: Vehicle[] = raw.map((v) => ({
  ...v,
  cover: v.photos?.length ? `/covers/${v.id}.jpg` : '',
  photo: v.photos?.[0] || '',
  photoCount: v.photos?.length || 0
}));
