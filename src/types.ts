export type ThemeMode = 'system' | 'light' | 'dark';
export type ResolvedTheme = 'light' | 'dark';
export type LightMode = 'crepuscule' | 'nuit' | 'aube';

export interface Dish {
  id: string;
  name: string;
  subtitle: string;
  category: 'entrees' | 'plats' | 'desserts' | 'signatures' | 'caves';
  price: string;
  temperature: 'Chaud fumant' | 'Tempéré' | 'Glace & Cristaux' | 'Ambiance' | 'Chaud & Froid';
  terroir: string;
  description: string;
  aromaNotes: string[];
  pairing: string;
  image: string;
  steamIntensity?: number; // 0 to 1
  ingredients: {
    name: string;
    origin: string;
    role: string;
    angle: number; // For constellation
    distance: number;
  }[];
}

export interface PlatingLayer {
  step: number;
  title: string;
  element: string;
  description: string;
  temperature: string;
  color: string;
  svgIcon: string;
}

export interface CulinaryAct {
  number: string;
  title: string;
  subtitle: string;
  quote: string;
  timeframe: string;
  sensoryFocus: string;
  image: string;
  actionLabel: string;
}

export interface ReservationData {
  date: string;
  time: string;
  guests: number;
  tableType: 'alcove' | 'cuisine' | 'jardin' | 'centrale';
  name: string;
  email: string;
  phone: string;
  dietary: string;
  specialOccasion: string;
}
