# Son Baskı

Bir serigrafi atölyesinde altı müşterinin 24 afişini basıyorsun. İlk siparişte bir caz afişinin renklerini hizalıyorsun. Son koleksiyona geldiğinde hangi rengin üste basılacağını, aynalı kalıbın yüzünü ve birbirine bağlı iki kızağın konumunu birlikte ayarlıyorsun.

[Çevrimdışı sürümü indir](https://github.com/hfatih/starlit-games/raw/refs/heads/main/indir/son-baski.zip). ZIP'i bir klasöre çıkar ve içindeki `index.html` dosyasını tarayıcıda aç. Yazı tipleri, sesler ve bütün çizimler oyuna dahildir.

## İlk baskı

1. **Vardiyaya başla** düğmesini seç. İş emrindeki provayı büyütüp afişe bak.
2. Bir renk seç ve kâğıdı sürükleyerek o kalıbın iki halkasını kâğıttaki artılara getir. Küçük ayarlar için yön düğmelerini kullan. Işık masası çizimin hedef konumunu gösterir.
3. **Baskıya geç** düğmesini seç. İbre taralı alandan geçerken rakleyi indir. Üç rengin her biri için bunu bir kez yap. Ayarlardan **Elle basınç** seçersen her geçişte basıncı bir sürgüyle belirleyebilirsin.
4. Kabul edilen afiş arşive girer ve sıradaki sipariş açılır. Aynı siparişi yeniden bastığında en yüksek puanlı kopyan saklanır.

| Tuş | İşlev |
| --- | --- |
| 1, 2, 3 | Renk kalıbını seç |
| Yön tuşları | Bir diş kaydır |
| Q, E | Bir çentik döndür |
| F | Kalıbı aynala |
| Z | Son atölye ayarını geri al |
| Boşluk | Baskıya geç veya rakleyi indir |
| Esc | Ara ver veya açık pencereyi kapat |

Kabul için ortalama hizalama en az %85, her hareketli kalıbın hizası en az %77 ve ortalama basınç puanı en az %63 olmalı. Renkleri iş emrindeki sırayla bas. Kabul edilen her baskı bir damga kazanır. %92 ikinci, %98 üçüncü damgayı getirir.

## Atölyede başka neler var?

- **Günlük baskı** İstanbul saatine göre her gün yeni bir iş emri açar. O günün en iyi baskısı tarihli olarak saklanır.
- **Serbest atölye** bütün koleksiyonları açar. Her mürekkep için farklı bir afişten kalıp seçebilir, kendi başlığını yazabilir, renkleri ve basım sırasını değiştirebilirsin.
- **Baskı arşivi** siparişleri, günlükleri ve serbest edisyonları ayrı raflarda tutar. Her baskıyı 1440 × 1920 piksel PNG olarak indirebilirsin.

Taslaklar ve arşiv, oynadığın tarayıcının yerel depolamasında tutulur. Tarayıcı depolamaya izin vermiyorsa kayıtlar yalnızca açık oturum boyunca saklanır.

## Çizimlerin kaynakları

`tasarim/art-a.js`, `art-b.js` ve `art-c.js`, 24 afişin özgün üç renk ayrımını çizer. Oyunda kullanılan 72 vektör kalıbı `kaliplar/` içindedir. Kalıpları tekrar üretmek için geliştirme ortamında Node.js, Playwright ile Chromium, Python, NumPy, Pillow ve contourpy gerekir.

```sh
node tasarim/maskeleri-ciz.cjs /tmp/son-baski-maskeleri
python tasarim/kontur.py /tmp/son-baski-maskeleri kaliplar
node --test test/tezgah.cjs
python tasarim/paket.py /tmp/son-baski.zip
```

Barlow ve Archivo Black yazı tiplerinin lisansları `assets/` klasöründedir.
