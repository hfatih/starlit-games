'use strict';
const EnkazVeri = (() => {
  const ships = [
    {
      name: 'Poyraz',
      type: 'Dengeli römorkör',
      thrust: 172,
      speed: 196,
      hull: 110,
      mass: 1.04,
      tint: 0xffb566,
    },
    {
      name: 'Kırlangıç',
      type: 'Keşif kesicisi',
      thrust: 208,
      speed: 224,
      hull: 85,
      mass: 0.85,
      tint: 0x74d9d2,
    },
    {
      name: 'Manda',
      type: 'Ağır kurtarıcı',
      thrust: 148,
      speed: 169,
      hull: 146,
      mass: 1.35,
      tint: 0xb7a0fb,
    },
  ];
  const sectors = [
    { name: 'Kehribar Eşiği', tag: 'Alçak yörünge', color: '#f0ae64', weather: 'Sakin akış' },
    { name: 'Menekşe Halkası', tag: 'Halka düzlemi', color: '#bca5fc', weather: 'Çapraz akıntı' },
    { name: 'Cam Kutbu', tag: 'Buz kuşağı', color: '#77dbc9', weather: 'Buz sürüklenmesi' },
    { name: 'Kızıl Hurda', tag: 'Enkaz kümesi', color: '#ff9674', weather: 'İyon dalgası' },
  ];
  const manifests = [
    [
      'İlk temas',
      'Gözlemevinin veri sandığı serbest kalmış. Yaklaş, kancayı bağla ve sandığı limanın ışıklı halkasına çek.',
      'Veri sandığı',
    ],
    [
      'Sessiz anten',
      'Bir haberleşme rölesi güneş panelinden koptu. Taşların arasından çekip çıkar.',
      'Sinyal rölesi',
    ],
    [
      'Yedek oda',
      'İki farklı yük aynı çağrıya bağlandı. Her seferde birini çekebilirsin.',
      'Yaşam hücresi',
      'Yedek anten',
    ],
    [
      'Altın geçit',
      'Kargo bölümünün ağır çekirdeği dönüşlerde dışarı savrulur. Frenlemeye erken başla.',
      'Reaktör kılıfı',
      'Ölçüm kasası',
    ],
    [
      'Halka gözcüsü',
      'Röle halka parçalarıyla aynı yönde sürükleniyor. Kayaya yaklaşırken kargonun arkasında boşluk bırak.',
      'Röle başlığı',
    ],
    [
      'Kırık tayf',
      'Kayıp tayfölçerin sinyali zayıf. Tarama dalgasını kullanarak çevresini açığa çıkar.',
      'Tayfölçer',
      'Güneş aynası',
    ],
    [
      'Dış kanat',
      'İletişim çatısının iki parçası karşı kıyılarda kaldı. Limanda kalkanını ve enerjini yenile.',
      'Anten kanadı',
      'Sinyal kutusu',
    ],
    [
      'Halka nöbeti',
      'Üç cihazı da ana şamandıraya yetiştir. Haritaya dokunarak ara hedef koyabilirsin.',
      'Acil verici',
      'Staz tüpü',
      'Optik çekirdek',
    ],
    [
      'Buzun sesi',
      'Buz akıntısı kancayı yana çekiyor. Hedefe yan hızını keserek yaklaş.',
      'Sismograf',
    ],
    [
      'Kutup bağı',
      'Ağır sondanın çevresinde buz parçaları dolaşıyor. Halat gerilirse itkiyi azalt.',
      'Buz sondası',
      'Tohum kasası',
    ],
    [
      'Soğuk arşiv',
      'Kutup araştırma ekibinin arşivi dağılmış. Sandıkları tek tek topla.',
      'Çekirdek arşivi',
      'Kutupsal alıcı',
      'Soğuk hücre',
    ],
    [
      'Mavi dönüş',
      'Son nakliyede sağa ve sola sürüklenen iki büyük modül var. Geniş dönüş yap.',
      'Kriyo tankı',
      'Kutup aynası',
    ],
    [
      'Bakır yağmuru',
      'İyon dalgası yaklaştığında itki enerjisi azalır. İstasyona yakınken sistemleri toparla.',
      'Seyir bilgisayarı',
    ],
    [
      'Kırmızı vardiya',
      'Ağır parçalara giden yolda küçük enkaz parçaları sürükleniyor. Taramayla hızlarını gör.',
      'Tıbbi bölme',
      'Basınç tankı',
    ],
    [
      'Uzak çağrı',
      'Üç enkaz bölmesini birbirine değdirmeden limana çek. Yükün hasar göstergesini takip et.',
      'Kaptan kaydı',
      'Yedek omurga',
      'Bakım kapsülü',
    ],
    [
      'Son ışık',
      'Son gözlemevinin üç parçası kaldı. En ağır parçayı teslim ederken gemiyle yükü birlikte yavaşlat.',
      'Gözlem aynası',
      'Yaşam modülü',
      'Yıldız arşivi',
    ],
  ];
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)),
    len = (x, y) => Math.hypot(x, y),
    distance = (a, b) => len(a.x - b.x, a.y - b.y);
  function rng(seed) {
    let n = seed >>> 0;
    return () => {
      n = (Math.imul(n, 1664525) + 1013904223) >>> 0;
      return n / 4294967296;
    };
  }
  function mission(id) {
    const zone = Math.floor(id / 4),
      i = id % 4,
      r = rng(14011 + id * 741),
      meta = manifests[id],
      w = 1000 + zone * 120 + i * 48,
      h = 720 + zone * 50;
    const dock = { x: 170 + i * 9, y: h * 0.54, r: 85 },
      start = { x: dock.x + 58, y: dock.y };
    const slots = [
        [0.55, 0.42],
        [0.77, 0.69],
        [0.67, 0.23],
      ],
      pods = meta
        .slice(2)
        .map((name, j) => ({
          name,
          x: w * (slots[j][0] + (id ? r() * 0.08 - 0.04 : 0)),
          y: h * (slots[j][1] + (id ? r() * 0.1 - 0.05 : 0)),
          kind:
            zone === 2 && j % 2 === 0 ? 'cryo' : id > 1 && (id + j) % 3 === 1 ? 'optic' : 'normal',
          heavy: (id > 0 && (id + j) % 3 === 0) || (id === 15 && j === 2),
          hidden: id >= 5 && j === id % meta.slice(2).length,
        }));
    const rocks = [];
    for (let k = 0; k < 650 && rocks.length < 3 + i * 2 + zone * 2; k++) {
      const p = {
        x: 70 + r() * (w - 140),
        y: 70 + r() * (h - 140),
        r: 12 + r() * 20,
        ax: 8 + r() * 16,
        ay: 7 + r() * 13,
        freq: 0.11 + r() * 0.17,
        phase: r() * 6.28,
        skin: Math.floor(r() * 5),
      };
      if (
        distance(p, dock) < 175 ||
        pods.some((q) => distance(p, q) < 100) ||
        rocks.some((q) => distance(p, q) < 95) ||
        (id === 0 && Math.abs(p.y - (dock.y + pods[0].y) / 2) < 110)
      )
        continue;
      rocks.push(p);
    }
    const cells = [
        { x: w * 0.46, y: h * 0.73 },
        { x: w * 0.8, y: h * 0.32 },
      ],
      par = 45 + pods.length * (35 + zone * 4);
    const beacon = id === 0 ? null : { x: w * 0.72, y: h * (id % 2 ? 0.82 : 0.16) };
    return {
      beacon,
      id,
      zone,
      name: meta[0],
      brief: meta[1],
      w,
      h,
      dock,
      start,
      pods,
      rocks,
      cells,
      par,
    };
  }
  function time(v) {
    return Math.floor(v / 60) + ':' + String(Math.floor(v % 60)).padStart(2, '0');
  }
  return { ships, sectors, manifests, mission, clamp, len, distance, rng, time };
})();
