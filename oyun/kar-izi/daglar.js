'use strict';
const KarDaglari = [
  {
    id: 'ladin',
    name: 'Çanlı Yayla',
    description:
      'Sabah güneşi ladinlerin gölgelerini yamaç boyunca uzatıyor. Yaylanın eski çanı, aşağıdaki köyden buraya kadar duyulur.',
    courses: [
      {
        name: 'Çan Düzü',
        tip: 'İlk kapıyı ortala. Geçer geçmez gözünü bir sonraki kapıya çevir.',
      },
      {
        name: 'Ladin Arası',
        tip: 'Kapı ortalanınca dönüş tuşunu bırak. Kayakların kendi çizgisinde biraz daha ilerler.',
      },
      {
        name: 'Günebakan Sırtı',
        tip: 'Bir sonraki kapı karşı taraftaysa dönüşe kapının hemen ardından başla.',
      },
      {
        name: 'Yayla Çentiği',
        tip: 'Yönünü düzeltmek için kısa dokunuşlar yap. Uzun bir dönüşten sonra karşı yöne geçmek zaman alır.',
      },
      {
        name: 'Çobanın Dönüşü',
        tip: 'Kapıyı az farkla geçeceksen frenle. Hızı yeniden toplamak, kapı cezasından ucuza gelebilir.',
      },
    ],
  },
  {
    id: 'buzul',
    name: 'Çivit Buzulu',
    description:
      'Buzulun mavi katmanları güneşte cam gibi parlıyor. Yukarıda rüzgâr açık sırtlardan geçerken karın üstündeki izleri siliyor.',
    courses: [
      {
        name: 'Süt Mavisi',
        tip: 'Mavi buzda yana kayma uzar. Hizasına gelmeden önce kapıya doğru dön.',
      },
      {
        name: 'Buz Aynası',
        tip: 'Buzun üstünde uzun süre yön tutmak yerine kısa düzeltmeler yap.',
      },
      {
        name: 'Mavi Eşik',
        tip: 'Kapılar arasında hızlanmadan önce bir sonraki dönüş için yeterli yer kaldığını kontrol et.',
      },
      {
        name: 'Cam Eyer',
        tip: 'Geniş dönüşe girmeden önce hız kes. Kayakların dönerken daha az dışarı taşar.',
      },
      {
        name: 'Çivit Dili',
        tip: 'İlerideki iki kapıyı birlikte oku. İlkinin çıkışında ikinciye doğru kaymaya başla.',
      },
    ],
  },
  {
    id: 'kayalik',
    name: 'Kızıl Kıran',
    description:
      'Akşam ışığı kaya yüzlerini bakıra boyuyor. Sırtın bir yanı hâlâ güneşliyken öteki yanı çoktan gölgede.',
    courses: [
      {
        name: 'Bakır Basamak',
        tip: 'Kayaya yaklaşıyorsan kapının açık tarafına erkenden geç. Son anda iki engeli birden dönme.',
      },
      {
        name: 'Keçi Geçidi',
        tip: 'Dar bir açıklıkta yönü kısa dokunuşlarla düzelt. Çıkışta yeni kapıya bak.',
      },
      {
        name: 'Kül Yalağı',
        tip: 'Arka arkaya dönüşlerde hız kesip ilkini sıkı dön. Böylece ikinciye daha geniş bir çizgi kalır.',
      },
      {
        name: 'Kızıl Omuz',
        tip: 'Bir kapıyı kaçırırsan sonraki kapıya bak. Art arda ceza almak süreyi daha çok uzatır.',
      },
      {
        name: 'Son Işık',
        tip: 'Uzun süre çömeldiğinde kapılar hızla yaklaşır. Bir sonraki dönüş için doğrulmaya erken başla.',
      },
    ],
  },
  {
    id: 'kutup',
    name: 'Yeşil Tül',
    description:
      'Alacakaranlıkta göğün üstünde yeşil ışık şeritleri açılıyor. Kayak izlerinin içinde biriken gölge, gece mavisi bir çizgi bırakıyor.',
    courses: [
      {
        name: 'Alaca Çanak',
        tip: 'Gözüne en yakın direği değil, iki direğin arasındaki açıklığı hedefle.',
      },
      {
        name: 'Gece İpliği',
        tip: 'Çapraz bir geçişte dönüşü erken bitir. Böylece kapıya düz bir çizgide girersin.',
      },
      {
        name: 'Sessiz Taç',
        tip: 'Hızın yüksekken uzaktaki kapının yerini aklında tut. Yakın kapıdan çıkar çıkmaz ona yönel.',
      },
      {
        name: 'Yeşil Perde',
        tip: 'Sıkışık dönüşte çömelmeyi bırak. Çıkış çizgin açıldığında yeniden hızlan.',
      },
      {
        name: 'Kutup Düğümü',
        tip: 'Seri dönüşlerde kapıları ortala. Son kapıdan sonra kayaklarını düzeltip bitişe kadar çömel.',
      },
    ],
  },
];
