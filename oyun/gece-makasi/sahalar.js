'use strict';
const MakasSahalar = (() => {
  const colors = ['#f8bb66', '#6de1cd', '#bfa9ff', '#f7a3b1'],
    letters = ['A', 'B', 'C', 'D'];
  const types = ['Yolcu', 'Ekspres', 'Yük'],
    line = ['Y', 'E', 'K'];
  function yard(name, place, code, nodes, entry, platform, closure = null) {
    const ns = nodes.map(([x, y, ...out], id) => ({ id, x, y, out })),
      points = ns.filter((n) => n.out.length === 2).map((n) => n.id);
    ns.forEach((n) => {
      n.lever = points.indexOf(n.id);
      n.gate = entry.indexOf(n.id);
      n.platform = platform.indexOf(n.id);
    });
    const dist = ns.map(() => ns.map(() => Infinity));
    for (let i = ns.length - 1; i >= 0; i--) {
      dist[i][i] = 0;
      for (const j of ns[i].out)
        for (let k = 0; k < ns.length; k++) dist[i][k] = Math.min(dist[i][k], 1 + dist[j][k]);
    }
    return { name, place, code, nodes: ns, entry, platform, points, closure, dist };
  }
  const yards = [
    yard(
      'Fener Garı',
      'Kıyı hattı',
      'FNR',
      [
        [8, 50, 1],
        [25, 50, 2],
        [45, 50, 3, 4],
        [66, 27, 5],
        [66, 73, 6],
        [89, 27],
        [89, 73],
      ],
      [0],
      [5, 6],
    ),
    yard(
      'Çınar Kavşağı',
      'Vadi hattı',
      'ÇNR',
      [
        [8, 22, 2],
        [8, 78, 3],
        [26, 22, 4],
        [26, 78, 4],
        [45, 48, 5, 6],
        [64, 29, 7, 8],
        [66, 77, 9],
        [89, 17],
        [89, 48],
        [89, 77],
      ],
      [0, 1],
      [7, 8, 9],
    ),
    yard(
      'Bakır Tüneli',
      'Dağ hattı',
      'BKR',
      [
        [8, 25, 2],
        [8, 75, 3],
        [29, 25, 4, 5],
        [29, 75, 5, 6],
        [57, 14, 8],
        [49, 50, 7],
        [57, 86, 11],
        [66, 50, 9, 10],
        [89, 14],
        [89, 38],
        [89, 63],
        [89, 86],
      ],
      [0, 1],
      [8, 9, 10, 11],
      { node: 5, period: 8, from: 5, length: 2, name: 'Tünel' },
    ),
    yard(
      'Dökümhane',
      'Fabrika hattı',
      'DKM',
      [
        [8, 26, 2],
        [8, 74, 3],
        [28, 26, 4, 5],
        [28, 74, 5, 6],
        [54, 18, 7],
        [51, 50, 7, 8],
        [54, 82, 8],
        [70, 28, 9, 10],
        [70, 72, 11, 12],
        [89, 13],
        [89, 39],
        [89, 61],
        [89, 87],
      ],
      [0, 1],
      [9, 10, 11, 12],
      { node: 5, period: 7, from: 3, length: 1, name: 'Servis hattı' },
    ),
  ];
  const shifts = [
    [
      'İlk nöbet',
      'M1’in aydınlık kolunu, öncü trenin biletindeki perona bağla. Dört adımda ilk trenin varır.',
      3,
      3,
      0,
    ],
    [
      'Posta dönüşü',
      'Aynı makastan karşılıklı peronlara giden dört tren geçecek. Gelen trenin harfini takip et.',
      4,
      3,
      0,
    ],
    [
      'Bekleme lambası',
      'Bazı trenler girişe erken gelir. Hareket saatine kadar giriş sinyalini kapalı tut.',
      5,
      2,
      1,
    ],
    [
      'Fenerin son ışığı',
      'Kıyı hattının gece tarifesinde kısa aralar var. Üst üste gelen trenlerde makası ikinci tren için yeniden kur.',
      7,
      2,
      1,
    ],
    [
      'İki giriş',
      'Kuzey ve güney kolları M1’de buluşur. M2, üst hattı A ve B peronlarına ayırır.',
      5,
      3,
      0,
    ],
    [
      'Çınar postası',
      'Kavşakta aynı boşluğu iki tren isterse ekspres önce geçer. Diğer tren bir adım bekler.',
      7,
      2,
      0,
    ],
    [
      'Geç bağlantı',
      'Hareket saatine kadar bir girişi tutarken diğer girişten tren gönderebilirsin.',
      8,
      2,
      1,
    ],
    [
      'Vadi aktarması',
      'Üç peronun tarifesini takip et. M1 ve M2’yi bir sonraki hareketten önce birlikte ayarlayabilirsin.',
      10,
      1,
      1,
    ],
    [
      'Tünel ağzı',
      'Orta kol B ve C peronlarına gider. A üst, D alt girişten erişilir. Tünelin bakım ışığını izle.',
      6,
      2,
      0,
    ],
    [
      'Taş ocağı',
      'Yük trenleri aynı kavşakta yolcu trenlerine yol verir. Sıkışan tren bir sonraki dakikayı bekler.',
      8,
      2,
      1,
    ],
    [
      'Bakım penceresi',
      'Tünel kapalıyken içerideki tren çıkabilir. Yeni giriş bakım bitince açılır.',
      10,
      1,
      1,
    ],
    [
      'Dağ ekspresi',
      'Dört peron, iki giriş ve aralıklı bakım var. Sıradaki trenin güzergâhını tarifeden seçip görebilirsin.',
      12,
      1,
      1,
    ],
    [
      'Döküm saati',
      'Ortadaki servis kolu iki kanada da ulaşır. A ve B üst kanatta, C ve D alt kanatta.',
      7,
      2,
      0,
    ],
    [
      'İkinci düdük',
      'Makasların beşini de panodan veya numara tuşlarından kumanda edebilirsin.',
      9,
      2,
      1,
    ],
    [
      'Fabrika değişimi',
      'İki girişin de kuyruğu var. Bekletilen tren arkasındakinin çıkışını geciktirir.',
      12,
      1,
      1,
    ],
    [
      'Sabaha son sefer',
      'Son vardiyada beş makası, iki giriş sinyalini ve dört peronu birlikte yönet.',
      14,
      1,
      1,
    ],
  ];
  const num = (n) => String(n).padStart(2, '0'),
    clock = (start, t) => {
      const v = (((start + t) % 1440) + 1440) % 1440;
      return num(Math.floor(v / 60)) + ':' + num(v % 60);
    };
  return { yards, shifts, colors, letters, types, line, num, clock };
})();
