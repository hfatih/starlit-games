# Neon Akıntı

Yağmur altındaki endüstriyel limanda tek bir hover aracıyla zamana karşı üç tur at. 1.132 metrelik pist, İskele Düzlüğü’nden Konteyner Geçidi’ne, Asma Viyadük’e, Pompa İstasyonu’na ve Finiş Koridoru’na uzanır.

## Oyna

Starlit Games salonunda **Neon Akıntı** kapağını seç. Hazır oyunu bilgisayarında açmak için deponun kökünde aşağıdaki komutu çalıştır. Ardından tarayıcıda [liman pistini aç](http://localhost:8000/oyun/neon-akinti/dist/index.html).

```sh
python3 -m http.server 8000
```

WebGL 2 destekleyen bir tarayıcı gerekir. Yarış aracı, çevre, dokular ve sesler yerel olarak üretilir. Oyun dosyaları, yazı tipleri ve Three.js dağıtım paketine dahildir.

| Eylem | Klavye | Dokunmatik |
| --- | --- | --- |
| Hızlan | W veya ↑ | Otomatik gaz |
| Yön ver | A / D veya ← / → | Sol ve sağ yön düğmeleri |
| Fren veya drift | S veya ↓, kaymak için aynı anda yön ver | Fren, kaymak için aynı anda yön ver |
| Turbo | Boşluk tuşunu basılı tut | Turbo düğmesini basılı tut |
| Piste dön | R | Duraklatma menüsünden **Piste dön** |
| Duraklat | Esc | Üst köşedeki duraklatma düğmesi |

Yarış 45 enerjiyle başlar. Viyadüğün çıkışındaki geniş şerit ve Pompa İstasyonu’ndaki dar şerit tur başına birer kez 25 enerji verir. Saatte yaklaşık 72 km üzerinde frene basıp yön vererek kaymaya başla. Yarım saniyeden uzun süren temiz kayış turbo enerjisi kazandırır. Düzlüğe çıkarken turboyu aç.

Her turda sekiz kontrol kapısını ileri yönde ve sırasıyla geç. **Piste dön**, aracı son geçerli kapının ilerisine yerleştirir. O tur ve yarışın toplamı rekor dışı kalır. Sonraki temiz turlar tur rekoru kazanabilir. Geçerli bir yarışta altın için süre sınırı 01:35.000, gümüş için 01:50.000, bronz için 02:15.000.

Finişte en iyi yarış süresi ve en hızlı geçerli tur bu tarayıcıda saklanır. Sonraki yarışta en iyi turunun hayaleti her tur başında seninle birlikte kalkar. **Ayarlar** menüsünde hayaleti, sesi, görüntü kalitesini ve azaltılmış hareketi değiştirebilirsin. Sekmeden ayrıldığında oyun ve yarış saati birlikte duraklar.

## Geliştirme ve dağıtım

Sabitlenen Node.js sürümü **24.22.3**. Depo kökünden aşağıdaki komutları çalıştır. `nvm` kullanıyorsan oyun klasöründeki `.nvmrc` sürümü seçer.

```sh
cd oyun/neon-akinti
nvm install
npm ci
npm run dev
```

Geliştirme sunucusunun terminalde verdiği yerel adresi aç. Temiz kurulum için gereken paket sürümleri `package-lock.json` dosyasında sabitlenmiştir.

```sh
npm test
npm run build
npm run preview
```

`npm run build` TypeScript denetimini çalıştırır ve üretim dosyalarını `dist/` içine yazar. `npm run preview` bu derlemeyi HTTP üzerinden sunar. Bağımsız statik dağıtımda `dist/` içeriğini hedef klasöre olduğu gibi kopyala. Göreli varlık adresleri alt dizinden çalışır. Starlit Games kataloğu `oyun/neon-akinti/dist/index.html` dosyasına bağlanır.

## Doğrulama

`npm test` pist birleşimini, bariyer sınırlarını, sıralı kapı geçişlerini, tur saatini, turbo tüketimini, drift ve şerit şarjını, piste dönüşü ve hayalet kaydını denetler. Node.js 24.22.3 üzerinde 60 Hz sabit adımlı fizik pilotu, yalnız gaz ve yön girdileriyle 24 kapıyı geçti. Üç turda bariyer teması sıfırdı. Toplam süre **01:42.078**, en iyi tur **00:33.692**, o turdan kaydedilen hayalet örneği **675**.

Chromium 156.0.8078.79 kabul testinde tarayıcının W, A ve D tuş olaylarıyla üç tur tamamlandı. Sonuç ekranı gümüş madalya ve **01:42.078** gösterdi. Tekrar yarış geri sayımı başlattı. Sayfa yenilendiğinde derece korundu ve sonraki yarışta 675 örnekli hayalet göründü. Viyadük ve Pompa İstasyonu kadrajları incelendi.

960 × 600 görünümde, düşük kalitede, SwiftShader yazılım çizicisiyle son sekiz saniyede ölçülen ortanca kare hızı **10,6 FPS** idi. Bu koşulda dinamik çizim çözünürlüğü 537 × 336 oldu. Fiziksel telefon performansı ölçülmedi.

Görüntü performansı hedefi masaüstünde 60 FPS, orta sınıf mobil cihazlarda 30 FPS. Yerel üretim paketinde HTML, JavaScript, CSS ve SVG için gzip ile altı WOFF2 dosyası birlikte yaklaşık **0,28 MB** tutar. Tarayıcının indireceği yazı tipi alt kümeleri görüntülenen metne göre değişir.

Three.js için MIT, Archivo Black ve Barlow yazı tipleri için SIL Open Font License 1.1 geçerlidir. Lisans metinleri dağıtıma da eklenir. [Lisanslar](public/lisanslar/)
