export interface Vehicle {
  id: string;
  title: string;
  price: string;
  price_num: number | null;
  price_display: string;
  mileage: number;
  ext: string;
  int: string;
  photo: string;
  page: number;
  url: string;
  vin: string;
  stock: string;
  title_status: string;
  body: string;
  photos: string[];
  photo_count: number;
  engine: string;
  transmission: string;
  fuel: string;
  highlights: string[];
  cover?: string;
  photoCount?: number;
}

export type LeadType =
  | 'financing' | 'test-drive' | 'trade-in' | 'service'
  | 'contact' | 'complaint' | 'vehicle-inquiry';
