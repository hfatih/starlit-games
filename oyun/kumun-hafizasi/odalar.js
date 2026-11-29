'use strict';
const RasatOdalar = (() => {
  const wings = [
    {
      name: 'Güneş Avlusu',
      tone: '#d7a15e',
      stone: 0xdfb577,
      shade: 0x976741,
      trim: 0x38a599,
      sky: 0xffe1ac,
      entry: 'Taş ustaları avluyu sabah güneşine göre kurmuş. İlk izler hâlâ zeminde.',
    },
    {
      name: 'Su Saatleri',
      tone: '#69bbb7',
      stone: 0xb4bf9d,
      shade: 0x517e7b,
      trim: 0x2ebbbf,
      sky: 0xa5e2db,
      entry: 'Sarnıcın suyu çoktan çekildi. Üç vuruşluk eski düzenek çalışmayı sürdürüyor.',
    },
    {
      name: 'Ayna Galerisi',
      tone: '#e6ae75',
      stone: 0xe8b383,
      shade: 0x99664d,
      trim: 0xbb7844,
      sky: 0xffdfbd,
      entry: 'Bakır aynalar son gün ışığını topluyor. Alıcılar ışık bekliyor.',
    },
    {
      name: 'Gece Kubbesi',
      tone: '#b6a9df',
      stone: 0xb3acb7,
      shade: 0x67677e,
      trim: 0x8da4c5,
      sky: 0xc9c8ee,
      entry: 'Tepedeki halkalar, bütün kanatlar aynı anda çalıştığında yeniden dönecek.',
    },
  ];
  const rooms = [
    {
      name: 'İlk ışık',
      slots: 0,
      map: ['--.o--', '-...*-', 'S..#..', '-....E', '--..--'],
      brief: 'Altın güneş mührünü al, sonra halkalı çıkışa ulaş.',
      hint: [
        'Altın kristal, kapının güneş mührüdür.',
        'Gümüş ay yazıtı isteğe bağlıdır. Yolunu yukarıdaki çıkıntıdan geçirebilirsin.',
      ],
      story:
        'Kapıdaki bronz halkanın altından bir çocuk boyu çizgi çıktı. Rasathanenin son bekçisi, kızının boyunu buraya işlemiş.',
    },
    {
      name: 'Bir gölgenin ağırlığı',
      slots: 1,
      map: ['-a---o-', '...-.*.', 'S..A..E', '-.#-...', '-.---.-'],
      brief: 'Halka taşında kendi izini bırak. Zaman başa sarınca izin taşı tutarken kapıdan geç.',
      hint: [
        'Halka damgalı turkuaz taşa yürü. Üzerindeyken İz bırak düğmesine bas.',
        'Yeni döngüde yankın yürür. Yankı son adımına gelince halka taşında kalır.',
      ],
      story:
        'Bekçi su taşırken kapıyı tek başına açamıyormuş. Bir sabah taş, dün üzerinde duran ayakların ağırlığını hatırlamış.',
    },
    {
      name: 'Kırık döşeme',
      slots: 1,
      map: ['---a----', '-..x--o-', 'S..#-...', '-.*.A.xE', '--..-..*'],
      brief: 'Çatlak döşemeler üzerinden ayrılınca çöker. Son döngünde iki mührü de topla.',
      hint: [
        'İlk izini en üstteki halka taşında bitir. Yeni döngüde çatlaklar onarılır.',
        'Altın mühürler de her döngüde yerlerine döner. Geri al ile çöken bir taşı kurtarabilirsin.',
      ],
      story:
        'Tamir defterinin arasında iki kuru yaprak vardı. Bekçi, kumun yuttuğu bahçenin yerini unutmak istememiş.',
    },
    {
      name: 'Üçüncü damla',
      slots: 0,
      map: ['--o--..', '...--.*', 'S..2.0E', '-.---..'],
      brief: 'Numaralı köprüye, sıradaki vuruş üzerindeki sayıyla eşleştiğinde adım at.',
      hint: [
        'Vuruşlar 1, 2, 3 diye tekrarlar. Vuruş göstergesi bir sonraki adımı anlatır.',
        'Yerinde bir vuruş bekleyebilirsin. Köprünün üstündeyken kenara çıkmak her zaman mümkün.',
      ],
      story:
        'Eskiden su saatinin üç sesi varmış. İlkinde ölçüm yapılır, ikincide yazılır, üçüncüde herkes pencereden avluya bakarmış.',
    },
    {
      name: 'İkiz terazi',
      slots: 2,
      map: ['-a--b---o-', '...-..-..*', 'S..A..B..E', '-..-.#-...', '--.-..--.-'],
      brief: 'Halka ve baklava taşlarının her birinde bir yankı bırak.',
      hint: [
        'Halka taşındaki ilk yankı, orta terasın kapısını açar.',
        'İkinci yürüyüşünü orta terastaki baklava taşında bitir. İki yankı da baştan oynayacak.',
      ],
      story: 'İki tartı aynı gün yapılmış. Birinde ustanın mührü, ötekinde çırağın ilk imzası var.',
    },
    {
      name: 'Nöbet değişimi',
      slots: 1,
      map: ['-a--o---*-', '...-..-...', 'S..A..B..E', '.b.-..--.-', '-..--.----'],
      brief:
        'İki kapı, tek yankı. İlk taşta birkaç vuruş bekle, sonra ikinci taşa yürü ve izini bırak.',
      hint: [
        'Kayıt sırasında halka taşında dört veya beş kez bekle. Sonra baklava taşına geçip iz bırak.',
        'Çıkış yürüyüşünde ilk kapıdan yankın halka taşındayken geç. İkinci kapıda onun baklava taşına ulaşmasını bekleyebilirsin.',
      ],
      story:
        'Vardiya çizelgesinde iki isim vardı. El yazısı aynıydı. Bekçi bir süredir iki nöbeti de kendisi tutuyormuş.',
    },
    {
      name: 'Bakır göz',
      slots: 0,
      map: ['-..o.--.-', '->../-..*', '-S.#.--..', '-...r--..', '-....G..E'],
      brief:
        'Ayna karesine çıkıp aynayı çevir. Işın yuvarlak alıcıya ulaştığında güneş kapısı açılır.',
      hint: [
        'Işık, oklu fenerden yatay çıkar. Bakır aynadaki çizgi yansıma yönünü gösterir.',
        'Aynaya basıp bir kez çevir. Işığı iki kare aşağıdaki alıcıya gönder.',
      ],
      story:
        'Aynanın arkasındaki kararma kurum değilmiş. Usta, ilk merceği dökerken parmağının izini bakıra bırakmış.',
    },
    {
      name: 'Çifte kırılma',
      slots: 0,
      map: ['-.o..--.-', '>../.-.*.', '..#..G..E', '.r.\\.-..-', 'S....--.-'],
      brief: 'Tek ışını iki aynada kırarak alıcıya ulaştır.',
      hint: [
        'Üstteki aynayı, ışık aşağıdaki aynaya inecek biçimde çevir.',
        'İkinci aynada ışığı sola, bronz çanağa yönlendir. Sonra güneş kapısına dön.',
      ],
      story:
        'Kayıt, bir yüzü solmuş iki portreyi aydınlattı. Usta ile kızı aynı merceğin iki tarafında duruyor.',
    },
    {
      name: 'Kervan penceresi',
      slots: 1,
      map: ['-a--...-o.', '..#->./-.*', 'S..A..x-..', '-..-..r-..', '-.--...G.E'],
      brief: 'Önce halka kapısını açık tut. Çatlak koridordaki ışık düzeneğini kur.',
      hint: [
        'Yankıyı sol üstteki halka taşına yerleştir.',
        'Bakır aynayı bir kez döndür. Alıcı yolu kesiyorsa orta terasın diğer kenarından güneş kapısına git.',
      ],
      story:
        'Bir zamanlar kervanlar yolu bu pencereden vuran ışıkla buluyormuş. Son kervan döndüğünde kule çoktan susmuş.',
    },
    {
      name: 'Ay takvimi',
      slots: 2,
      map: ['-a---b--o--', '...--..-..*', 'S..A1..B..E', '-..--#.-.2.', '--.--.*--.-'],
      brief: 'İki yankıyı ve vuruş köprüsünü aynı rotada kullan. İki güneş mührü çıkışı besler.',
      hint: [
        'İlk yankı halka taşında, ikincisi zamanlı köprünün ötesindeki baklava taşında kalmalı.',
        'Son yürüyüşte orta terasın altındaki mührü unutma. Yankıların kaydı bitince son yerlerinde beklerler.',
      ],
      story:
        'Ay takvimindeki boş satırlar, kayıp yılların ölçümlerini bekliyormuş. İlk yeni satıra bu gecenin tarihi kazındı.',
    },
    {
      name: 'Bir anlık açıklık',
      slots: 1,
      map: ['-a--...----.', '...->./-..-E', 'S..A2..B..G*', '.b.-..r-#.-.', '-.--..o-----'],
      brief:
        'Yankın nöbet değiştirirken köprüyü geç. Merceği ayarladıktan sonra son iki kapıya ulaş.',
      hint: [
        'Halkada en az beş vuruş bekleyip baklava taşına git. İki konumu tek bir kayda al.',
        'Orta terastaki aynayı çevirip ay yazıtını al. Yankı baklava taşına vardığında son iki kapıdan geç.',
      ],
      story:
        'Kum fırtınası yaklaştığında kapılar içeriden kapanmış. Son görev, rasathanedeki gözlemleri sabaha taşımakmış.',
    },
    {
      name: 'Son meridyen',
      slots: 2,
      map: ['-a--b--...-o-', '...-..->./-.*', 'S..A..B0..G.E', '-.#-.*-..r-..', '-.--..-x..--.'],
      brief: 'İki yankı, iki mühür ve bir ışık çizgisi. Gece kubbesini yeniden gökyüzüne aç.',
      hint: [
        'İlk izi halkada, ikinciyi baklavada bitir. Son yürüyüşünde orta terasın alt mührüne uğra.',
        'Vuruş köprüsünden geçip aynaya çık. Işığı alıcıya yönlendir ve son mührü toplayarak halkaya ulaş.',
      ],
      story:
        'Kubbeyi tutan dört halka birden döndü. Tozdan arınan camda yıldızlar göründü. Bekçinin bıraktığı ölçüm defteri, boş bir sayfada seni bekliyordu.',
    },
  ];
  return { rooms, wings };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = RasatOdalar;
