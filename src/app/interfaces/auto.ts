export interface Auto {
  id: number;
  brand: string;
  model: string;
  price: number;
  power: number;
  photo: string;
  availability: number;
  description: string;
  fuelType?: 'Gasoline' | 'Diesel' | 'Electric' | 'Hybrid';
  year?: number;
  mileage?: number;
  features?: string[];
  rating?: number;
}

export interface FilterOptions {
  minPrice: number;
  maxPrice: number;
  minPower: number;
  maxPower: number;
  fuelType: string;
  availability: boolean;
}