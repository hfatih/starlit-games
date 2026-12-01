export type CarKind = 'rally' | 'hatch' | 'gt' | 'roadster' | 'pickup' | 'muscle' | 'buggy';

export const cars: readonly { id: CarKind; name: string; description: string; color: string }[] = [
  { id: 'rally', name: 'Yelkovan RS', description: 'Klasik ralli kupesi', color: '#e35e33' },
  { id: 'hatch', name: 'Çakıl 5', description: 'Kısa dingilli hatchback', color: '#22a88e' },
  { id: 'gt', name: 'Poyraz GT', description: 'Arkadan motorlu spor otomobil', color: '#f3ae2d' },
  { id: 'roadster', name: 'Lodos S', description: 'İki koltuklu açık roadster', color: '#77b7d2' },
  { id: 'pickup', name: 'Toros 4×4', description: 'Yüksek şasili arazi pikabı', color: '#507157' },
  { id: 'muscle', name: 'Barut V8', description: 'Uzun kaputlu V8 fastback', color: '#a2323b' },
  { id: 'buggy', name: 'Kumul XR', description: 'Açık şasili kum yarışçısı', color: '#edbc4c' },
];
