# Neon Akıntı

Yedi rakip sürücüyle üç şeritli pistlerde yarış. Garajda yedi araç var: Yelkovan RS ralli kupesi, Çakıl 5 hatchback, Poyraz GT, açık Lodos S roadster, Toros 4×4 arazi pikabı, Barut V8 fastback ve Kumul XR buggy. Her aracın görünüşü ve yol tutuşu farklı.

## Yarışlar

Tek yarış seçtiğin pistte üç tur sürer. Sprint Kupası seçilen pistle başlar ve üç farklı pistte koşulur. Her etabın ilk sekiz sırası 12, 9, 7, 5, 4, 3, 2 ve 1 puan alır. Eşit puanda galibiyet sayısı, sonra toplam süre belirleyicidir.

| Pist | Zemin ve rota |
| --- | --- |
| Fener Sahili | 1,31 km asfalt kıyı rotası; rıhtım, Fener Burnu, Ayışığı Koyu ve ikinci fener geçidi |
| Kereste Ormanı | Ahşap tabliyeli yol, tomruk iskelesi ve yüksek köprü |
| Kızıl Kanyon | Sıkıştırılmış toprak, yükselen kaya duvarları ve çift viraj |
| Çamlı Geçit | Karlı asfalt, dağ evleri ve zirvede firketeler |
| Bağ Yolu | Köy asfaltı, taş duvarlar ve bağ terasları |
| Gece Limanı | Islak asfalt, konteynerler ve asma viyadük |

Rakipler viraj öncesi yavaşlar, şerit seçer, sollar ve ekipman kullanır. Yoldaki sarı servis işaretlerinden tek kullanımlık ekipman alırsın. **Nitro** kısa bir hızlanma verir, **Kalkan** teması ya da dalgayı karşılar, **Dalga** yakındaki rakipleri yavaşlatır. Turbo enerjisi ayrıca frenle kayarak ve şarj şeridinden geçerek dolar.

## Oyna

Starlit Games salonunda **Neon Akıntı** kapağını seç. Hazır oyunu bilgisayarında açmak için deponun kökünde aşağıdaki komutu çalıştır. Ardından tarayıcıda [oyunu aç](http://localhost:8000/oyun/neon-akinti/dist/index.html).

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
| Ekipman kullan | E | Ekipman simgesine dokun |
| Piste dön | R | Duraklatma menüsünden **Piste dön** |
| Duraklat | Esc | Üst köşedeki duraklatma düğmesi |

Her turda sekiz kontrol kapısını sırayla geç. **Piste dön** son geçerli kapıya döndürür. O tur ve yarış süresi rekor dışı kalır, yarışa ve kupa puanları için mücadeleye devam edebilirsin.

En iyi süre ve hayalet her pist için ayrı kaydedilir. Ayarlardan sesi, hayaleti, grafik kalitesini ve azaltılmış hareketi değiştirebilirsin. Sekmeden ayrıldığında yarış duraklar.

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

`npm test` her pistte üç tam tur, sekiz sürücünün finiş sırası, turbo, ekipmanlar, temas, piste dönüş, hayalet ve kayıt kurallarını çalıştırır. Dokunmatik giriş testleri yön, gaz, fren ve turbonun eşzamanlı çalışmasını ve odak kaybında basılı kontrollerin bırakılmasını denetler.

Three.js için MIT, Archivo Black ve Barlow yazı tipleri için SIL Open Font License 1.1 geçerlidir. Lisans metinleri dağıtıma da eklenir. [Lisanslar](public/lisanslar/)
