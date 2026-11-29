# Evergreen Valley

Türkçe, birinci şahıs bir çiftlik ve yaşam simülasyonu. Masaüstü klavyesi, fare ve WebGL destekli bir tarayıcıyla oynanır. ZIP arşivini bir klasöre çıkarıp Starlit Games ana menüsünden **Evergreen Valley** kapağını seç. Oyun yazı karakterleri, görselleri ve Three.js kütüphanesiyle birlikte gelir.

## İlk hasat

1. **Yeni oyun** ile çiftlikte başla. Önündeki altın sarısı buğdaya yaklaş, nişangâhı başaklara çevir ve **E** ile hasat et.
2. **1** ile çapayı al ve boşalan parseli sür. **2** ile tohum ek, **3** ile sula. **I** ile envanterden ekeceğin tohumu seçebilirsin.
3. **M** ile haritada **Köy pazarı** için yön işareti koy. Tezgâha yürü, **E** ile pazarı aç ve satış sekmesinden mahsulünü sat. **J** ile tamamladığın görevin ödülünü al.

## Kontroller

| Tuş | İşlev |
| --- | --- |
| WASD, fare | Yürü ve etrafa bak. Fare yakalanamıyorsa sürükle veya yön tuşlarını kullan. |
| Shift, C, Boşluk | Koş, eğil, zıpla. |
| E, sol tık | Hedefe göre etkileş veya aleti kullan. |
| 1–5, fare tekerleği | Çapa, tohum, sulama kabı, orak veya el seç. |
| F | Baktığın parsele gübre uygula. |
| I, M, J | Envanteri, haritayı ve görev defterini aç. |
| B, R, E, X | İnşaatı aç, yapıyı döndür, yerleştir veya yerleşimden vazgeç. |
| Traktörün yanında E | Araca bin veya araçtan in. WASD ile sür, Boşluk ile takılı ekipmanı çalıştır. |
| Esc | Defteri kapat veya oyunu duraklat. |

## Kayıt ve ilerleme

Üç kayıt yuvası vardır. Oyun çalışırken ilerleme aynı tarayıcıda otomatik kaydedilir. **Esc → Çiftliğin yedeğini indir** seçeneği, o anki çiftliğini bir JSON dosyasına aktarır. Ana menüde **Oyunu yükle → Yedeği içe aktar** ile başka bir tarayıcıda devam edebilirsin. Kayıt aktarırken dolu bir yuva seçersen oyun onay ister.

Bir mevsim 14 oyun günü sürer. Evde uyuyarak sabaha geçebilirsin. Hava, toprağın nemi ve besinleri büyümeyi etkiler. Pazarda satış fiyatları değişir. Atölyede buğdayı una, unu ekmeğe dönüştürebilirsin. Ağılda hayvanlara bakabilir, köyde ilişkilerini geliştirebilirsin. Ana görevler tamamlandıktan sonra günlük, haftalık ve mevsimlik siparişler yenilenir.

## Geliştirme

Kaynak modüller `src/` içinde, tarayıcının doğrudan çalıştırdığı paket `game.js` dosyasındadır. Bu klasörde Node.js ve npm ile aşağıdaki komutları çalıştırarak paketi yeniden oluşturabilirsin.

```sh
npm ci
npm run build
```

Three.js lisansı `vendor/`, kullanılan yazı karakterlerinin lisansları `assets/` klasöründedir.
