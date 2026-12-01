export type CourseId = 'sahil' | 'orman' | 'kanyon' | 'kar' | 'bag' | 'liman';
type Waypoint = readonly [x: number, height: number, z: number];
type SectorEntry = readonly [startsAt: number, name: string, roadWidth: number];
export interface Sector {
  start: number;
  end: number;
  name: string;
  width: number;
}
export interface Course {
  id: CourseId;
  name: string;
  surface: string;
  description: string;
  color: string;
  waypoints: readonly Waypoint[];
  sectors: readonly Sector[];
  // Gate on a specific lane, followed by the painted strip in the driving direction.
  charges: readonly [number, number];
}
function sectors(...entries: SectorEntry[]): Sector[] {
  return entries.map(([start, name, width], index) => ({
    start, name, width, end: entries[index + 1]?.[0] ?? 1,
  }));
}

export const courses: readonly Course[] = [
  {
    id: 'sahil', name: 'Fener Sahili', surface: 'Asfalt', color: '#168e9b',
    description: 'Rıhtımdan Fener Burnu’na, Ayışığı Koyu çevresindeki uzun kıyı yoluna uzan.',
    waypoints: [
      [0, 4, 0], [0, 4, 78], [20, 5, 143], [78, 8, 187], [147, 13, 176],
      [199, 18, 118], [241, 15, 77], [239, 11, 24], [247, 10, -28],
      [275, 11, -68], [297, 13, -111], [300, 16, -153], [284, 18, -190],
      [255, 17, -216], [222, 13, -219], [200, 10, -196], [187, 8, -158],
      [187, 8, -112], [191, 8, -8],
      [121, 5, -22], [83, 4, -66], [39, 4, -90], [3, 4, -61], [0, 4, -28],
    ],
    sectors: sectors([0,'Rıhtım',19], [.17,'Sahil Yolu',18], [.37,'Fener Burnu',17.2],
      [.51,'Ayışığı Koyu',16.8], [.70,'Lodos Feneri',17.2], [.79,'Mendirek',18.0],
      [.90,'Balıkçı Koyu',18.4]),
    charges: [.43, .77],
  },
  {
    id: 'orman', name: 'Kereste Ormanı', surface: 'Ahşap', color: '#568153',
    description: 'Tomruk iskelesinden geç. Yüksek ahşap köprüde çizgini koru.',
    waypoints: [
      [0, 6, 0], [1, 6, 62], [-25, 8, 114], [-70, 11, 151], [-123, 17, 141],
      [-157, 21, 92], [-145, 23, 41], [-158, 20, -9], [-210, 14, -45],
      [-235, 9, -101], [-201, 7, -148], [-128, 6, -148], [-78, 7, -113],
      [-27, 7, -84], [-2, 6, -45],
    ],
    sectors: sectors([0,'Tomruk İskelesi',17.6], [.18,'Orman Sırtı',16.6], [.37,'Yüksek Köprü',15.9],
      [.59,'Testere Bendi',16.4], [.82,'Kereste Deposu',17.2]),
    charges: [.28, .72],
  },
  {
    id: 'kanyon', name: 'Kızıl Kanyon', surface: 'Sıkıştırılmış toprak', color: '#c45d37',
    description: 'Dar boğazı çık, masa kayasının çevresindeki çift virajı dön.',
    waypoints: [
      [0, 6, 0], [0, 8, 77], [32, 11, 129], [86, 16, 145], [144, 24, 128],
      [190, 27, 163], [233, 31, 198], [283, 33, 183], [303, 29, 131],
      [278, 24, 75], [217, 17, 47], [177, 12, 21], [178, 9, -31],
      [143, 7, -77], [85, 5, -96], [25, 5, -82], [1, 6, -43],
    ],
    sectors: sectors([0,'Kuru Dere',18.6], [.19,'Dar Boğaz',16.3], [.37,'Masa Kayası',17.4],
      [.58,'Kızıl Yamaç',17.9], [.81,'Dere Yatağı',18.6]),
    charges: [.31, .68],
  },
  {
    id: 'kar', name: 'Çamlı Geçit', surface: 'Karlı asfalt', color: '#5893ba',
    description: 'Kar sınırına tırman. İnişteki iki uzun firketeye erken frenle.',
    waypoints: [
      [0, 9, 0], [0, 12, 67], [-23, 17, 124], [-76, 22, 137], [-137, 28, 105],
      [-191, 34, 105], [-220, 38, 146], [-258, 42, 176], [-303, 39, 156],
      [-317, 34, 107], [-286, 28, 49], [-231, 22, 19], [-164, 20, 27],
      [-119, 16, 5], [-121, 13, -44], [-96, 10, -89], [-48, 8, -97], [-9, 8, -67], [0, 8, -28],
    ],
    sectors: sectors([0,'Kayak İstasyonu',18], [.18,'Çam Sınırı',16.1], [.38,'Zirve Firkete',16.5],
      [.61,'Dağ Evleri',17.2], [.82,'Vadi İnişi',18.1]),
    charges: [.24, .71],
  },
  {
    id: 'bag', name: 'Bağ Yolu', surface: 'Köy asfaltı', color: '#9669a4',
    description: 'Taş evlerin arasından geçip bağ teraslarındaki S virajına gir.',
    waypoints: [
      [0, 5, 0], [0, 6, 57], [29, 8, 103], [86, 11, 107], [121, 15, 143],
      [157, 19, 183], [216, 22, 177], [244, 19, 128], [232, 14, 76],
      [199, 11, 21], [223, 8, -22], [218, 7, -71], [171, 8, -95],
      [119, 9, -81], [69, 8, -105], [20, 6, -91], [0, 5, -47],
    ],
    sectors: sectors([0,'Köy Meydanı',17.7], [.18,'Taş Duvar',16.1], [.35,'Bağ Terasları',16.7],
      [.59,'Zeytinlik',17.3], [.8,'Harman Yolu',18]),
    charges: [.28, .68],
  },
  {
    id: 'liman', name: 'Gece Limanı', surface: 'Islak asfalt', color: '#30718c',
    description: 'Islak viyadüğü geçip pompa istasyonunda art arda yön değiştir.',
    waypoints: [
      [0, 4, 0], [0, 4, 95], [42, 5, 180], [135, 7, 205], [235, 10, 175],
      [270, 17, 112], [320, 28, 55], [320, 30, -30], [278, 25, -98],
      [186, 18, -117], [120, 11, -84], [60, 6, -135], [12, 4, -104], [-4, 4, -52],
    ],
    sectors: sectors([0,'İskele Düzlüğü',19], [.22,'Konteyner Geçidi',16.3], [.41,'Asma Viyadük',17.8],
      [.66,'Pompa İstasyonu',16.1], [.88,'Finiş Koridoru',18.5]),
    charges: [.628, .864],
  },
];

export function getCourse(id: CourseId): Course {
  const course = courses.find(entry => entry.id === id);
  if (!course) throw new RangeError('Bilinmeyen pist: ' + id);
  return course;
}
