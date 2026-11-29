# Gece Bahçesi

Gece serasının çekirdeğini iki koridordan ilerleyen hasat robotlarından koru. Hazırlıkta ışıldayan bitkiler ek, tohumlarla savunmanı güçlendir ve çatıdaki ay aynasını bir koridora çevir. Çekirdek yedi dalgayı atlatırsa sera sabaha ulaşır.

## Oynanış

- Fare veya dokunmatik ekranla seradaki bir yuvayı seç. Klavyeyle oynamak için **Ekim yuvaları** listesini kullan. Boş yuvada bir bitki seç, menzilini incele ve ekimini onayla.
- Her dalganın önizlemesinde iki girişten hangi robotların geleceğini kontrol et. Ay aynasının aydınlattığı koridorun yuvaları daha sık saldırır. Ortak yuvaların saldırı aralığı sabittir.
- **Dalgayı başlat** düğmesine bastığında bitkiler kendi başlarına savunur. Dalga sırasında yuvaları inceleyebilir, hızı `1×` veya `2×` yapabilir ya da oyunu duraklatabilirsin. Ekimi, geliştirmeyi, sökmeyi ve ayna seçimini yeni hazırlıkta yap.
- `Esc` açık paneli kapatır veya oyunu duraklatır. Ayarlardan sesi, görsel kaliteyi ve azaltılmış hareketi değiştirebilirsin.

Oyun hazırlık kararlarını tarayıcıda saklar. Bir dalga sırasında sayfayı yenilersen dalganın başlangıcındaki hazırlığa dönersin.

## Kurulum ve geliştirme

Geliştirme ortamında Node.js 24.22.3 ve npm 11.19.1 kullanıldı. Proje Node.js 22.18.0 veya üzerini gerektirir. Komutları bu README’nin bulunduğu klasörde çalıştır.

```sh
npm ci
npm run dev
```

| Komut | İşlevi |
| --- | --- |
| `npm ci` | Kilit dosyasındaki bağımlılıklarla temiz kurulum yapar. |
| `npm run dev` | Vite geliştirme sunucusunu açar. Terminalde gösterilen adresi tarayıcıda ziyaret et. |
| `npm test` | Simülasyon ve kayıt testlerini çalıştırır. |
| `npm run build` | TypeScript denetimini yapar ve statik dosyaları `dist/` içine yazar. |
| `npm run preview` | Son üretim derlemesini yerel HTTP üzerinden açar. |
| `npm run test:browser` | Üretim derlemesini Playwright ile Chromium üzerinde sınar. |

Tarayıcı testlerini ilk çalıştırmadan önce Chromium’u kur. Testlere kaynak değişikliklerini dahil etmek için derlemeyi yenile.

```sh
npx playwright install chromium
npm run build
npm run test:browser
```

## Statik dağıtım

Derlemeden sonra `dist/` klasörünün içeriğini statik sunucuya yükle. Göreli varlık yolları sayesinde oyunu alan adı kökünde veya bir alt dizinde sunabilirsin. Starlit Games deposunun kökünü HTTP üzerinden sunduğunda katalogdaki Gece Bahçesi kartı `oyun/gece-bahcesi/dist/index.html` dosyasını açar.

Oyun WebGL 2 destekleyen bir tarayıcı gerektirir. Three.js, yazı tipleri ve görsel varlıklar paketlenir. Sesler Web Audio ile üretilir ve ilk kullanıcı etkileşiminde başlar.

## Elle doğrulama

1. Temiz kayıtta 160 tohum ve 20 çekirdek dayanıklılığıyla başla. İki yuvaya bitki ek ve dalgayı başlat. Hazırlıkta ekim, geliştirme ve sökme işlemlerinden sonra tohum sayısını kontrol et.
2. Hazırlıkta aynayı değiştirip seçili koridordaki yuva işaretlerini karşılaştır. Dalga sırasında ayna düğmesinin kilitlendiğini ve duraklatmanın robotları dondurduğunu doğrula.
3. Bir dalganın ortasında sayfayı yenile ve ilk hazırlık değerlerine dön. Dalga bittikten sonra yeniden yenileyip bir sonraki hazırlığın ve ödülün korunduğunu kontrol et.
4. 390 × 844 ve 844 × 390 boyutlarında bir yuva seç, bitki önizlemesini aç ve ekimi onayla. Dalgayı başlatma düğmesine ve duraklatmaya eriş.
