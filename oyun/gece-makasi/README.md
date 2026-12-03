# Gece Makası

Fener Garı’nda gece vardiyası başlıyor. Tarife panosundan bir tren seç, gideceği peronu oku, makasları kur ve saati bir dakika ilerlet. Trenlerin tamamını doğru perona tam saatinde ulaştırırsan altın fener kazanırsın.

[Çevrimdışı oyunu indir](https://github.com/hfatih/starlit-games/raw/refs/heads/main/indir/gece-makasi.zip)

## İlk tren

İlk vardiya 21.10’da başlar. Y-11, B peronuna gidecek. Pano üzerindeki **M1** düğmesini değiştir. Renkli güzergâh B’ye bağlandığında **Bir dakika ilerlet** düğmesiyle treni yürüt. Dört dakika sonra ilk tren perona girer. Sıradaki trenin hedefini ve varış saatini tarifeden oku.

| Kumanda | İşlev |
| --- | --- |
| 1–5 veya numaralı makasa dokun | Seçilen makasın kolunu değiştirir. |
| Q ve W veya G1 ve G2 | Giriş sinyalini kapatır veya açar. |
| Boşluk | İstasyon saatini bir dakika ilerletir. |
| P | Otomatik akışı açar veya durdurur. |
| Z | Bir önceki dakikaya döner. |
| Sefer ayrıntısı | Seçilen trenin girişe gelişini, hareketini, hedefini, varışını ve bekleme süresini gösterir. |

Bir tren girişe erken geldiyse hareket saatine kadar sinyalde tut. Ortak rayda öncelik sırası ekspres, yolcu ve yük trenidir. Tünel ve servis hattının bakım zamanını pano altındaki göstergeden izle. Bakım sırasında tren o bölüme girebilmek için bekler. Aynı perona erken veya geç gelen tren de yolcularını indirir. Yüksek derece için varış dakikası önemlidir.

## Vardiyalar ve tekrarlar

- Fener Garı, Çınar Kavşağı, Bakır Tüneli ve Dökümhane toplam 16 ana vardiya içerir. İstasyonlar bir makas ve iki perondan beş makas ve dört perona kadar büyür.
- Tarife arşivinde **5.888** ayrı vardiya bulunur. Defter numarasıyla sefer açabilir, rastgele bir tarife seçebilir veya İstanbul saatine göre belirlenen günlük vardiyayı oynayabilirsin.
- Vardiya raporunda kendi hareketlerini ve örnek çözümü ayrı ayrı izleyebilirsin. Zaman sürgüsü istediğin dakikaya götürür.
- Oyun her vardiyanın ilerlemesini ve en iyi fenerini tarayıcıda saklar. ZIP sürümü için arşivi çıkarıp `index.html` dosyasını aç. Ses düğmesi makas, düdük, peron ve ortam kayıtlarını açar.

## Kaynak ve doğrulama

Oyuna ait JS, HTML, CSS, Python ve CJS dosyaları **250.000 satır** tutar. Oyun mantığı, arayüz, çizim, üretim araçları ve testler 2.962 satırdır. Arşiv dizini 1 satırdır. Üretilmiş 247.037 satır, 67.557 tren seferini ve örnek tekrarların 161.668 dakikasını içeren arşivi tanımlar. Vardiyalar ve tekrarlar oyunda doğrudan kullanılabilir. Çevrimiçi sürüm seçilen defterin cildini gerektiğinde yükler.

Oyun klasöründen yeniden üretmek ve doğrulamak için aşağıdaki komutları çalıştır.

```sh
node atolye/tarifeler.cjs
node test/nobet.cjs
python3 atolye/paket.py ../../indir/gece-makasi.zip
```

Test 16 ana vardiya ve bütün arşiv için trenlerin doğru perona tam dakikasında vardığını, her ray bölümünde en fazla bir tren bulunduğunu ve kapalı bakım bölümlerine giriş yapılmadığını denetler. Paketleme aracı oyunun görsellerini, seslerini, yazı tiplerini ve bütün seferleri tek HTML’ye gömer. Yazı tipi lisansları ZIP içindeki `lisanslar/` klasöründedir.
