
export type ElementCategory = 'Alcalino' | 'Alcalinotérreo' | 'Metaloide' | 'Metal de transición' | 'Otro metal';

export interface ElementData {
  atomicNumber: number;
  symbol: string;
  name: string;
  atomicMass: number;
  category: ElementCategory;
  description: string;
  xpos: number;
  ypos: number;
  imageUrl?: string;
}