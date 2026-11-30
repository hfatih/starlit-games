export type CarKind = 'rally' | 'hatch' | 'gt';

export const cars: readonly { id: CarKind; name: string; description: string; color: string }[] = [
  { id: 'rally', name: 'Yelkovan RS', description: 'Klasik ralli kupesi', color: '#e35e33' },
  { id: 'hatch', name: 'Çakıl 5', description: 'Kısa dingilli hatchback', color: '#22a88e' },
  { id: 'gt', name: 'Poyraz GT', description: 'Arkadan motorlu spor otomobil', color: '#f3ae2d' },
];
