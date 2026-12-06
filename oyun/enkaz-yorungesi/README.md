# Enkaz Yörüngesi

Bir uzay römorkörünün pilotusun. İlk çağrıda bir gözlemevinin veri sandığını, sonrakilerde dağılmış antenleri, kriyo tanklarını ve optik cihazları enkazdan çıkarıyorsun. Gemiyi döndürdüğünde yük eski yönünde sürüklenmeye devam eder. Limana sağlam dönmek için yükün de yavaşlayabileceği kadar yol bırak.

[Çevrimdışı oyunu indir](https://github.com/hfatih/starlit-games/raw/refs/heads/main/indir/enkaz-yorungesi.zip). Arşivi çıkarıp `index.html` dosyasını tarayıcıda aç. Sesler, yazı tipleri ve uçuş bilgisayarı pakete dahildir.

## İlk teslimat

1. **İlk temas** görevine dengeli römorkör **Poyraz** ile çık. **F** seçili yükün yanına götürür. İstersen ok tuşları veya ekrandaki itki koluyla uç.
2. Sandığa 84 metre yaklaş ve bağıl hızını düşür. **E** ile kancayı bağla. Seyir yardımı açıksa dönüş rotasını limana çevirir.
3. Gemiyi ve sandığı yeşil liman halkasında yavaşlat. Vinç yükü alınca görev raporunu aç. Kara kutuda yaklaşmayı yeniden izleyebilir, ilk yıldızlarınla tersaneden donanım alabilirsin.

## Kokpit

| Kumanda | İşlev |
| --- | --- |
| WASD veya oklar | Dört yönde itki. Elle itki seyir yardımını kapatır. |
| Boşluk / Shift | Fren / ek itki. Kriyo yük taşırken ek itki yükü ısıtır. |
| E / T | Kancayı bağla veya bırak / halatı 40, 54 veya 70 metreye ayarla. |
| R / C | Yakın sinyalleri tara / sıradaki yükü seç. |
| F / M | Seyir yardımını aç veya kapat / rota radarını aç. Radara dokunarak ara hedef seçebilirsin. |
| P veya Esc | Duraklat. Buradan kaydedip hangara dönebilirsin. |

Kehribar Eşiği, Menekşe Halkası, Cam Kutbu ve Kızıl Hurda’da dörder görev var. Kırlangıç daha hızlıdır, Manda’nın gövdesi daha dayanıklıdır. Zayıf yük sinyallerini tarayıcıyla bul. Mor araştırma şamandırasına 135 metre yaklaşıp tararsan o görevin ilk başarılı araştırma dönüşünde ek tersane parçası kazanırsın. En yüksek derece için halatı koruman, yükleri ortalama en az %85 bütünlükle getirmen ve hedef süreyi tutturman gerekir.

## Sistemin kapsamı

| Kaynak | Fiziksel satır |
| --- | ---: |
| Uçuş bilgisayarının C++ derleyicisinden üretilen JavaScript | 748.083 |
| Phaser 3.90.0 dağıtımı | 248.252 |
| Oyuna özel kaynaklar, arayüz, derleyici, paketleme ve testler | 3.665 |
| **Toplam** | **1.000.000** |

Uçuş bilgisayarı üç geminin yüksüz, hafif yüklü ve ağır yüklü durumlarını sekiz mesafe aralığında modeller. Derleyici her örnekte dokuz itki seçeneğinin sekiz zaman adımı sonrasındaki etkisini karşılaştırır. Bu çözümden üretilen 72 JavaScript dosyasında itkiyi, beklenen hızı ve yük riskini hesaplayan 426.486 atama satırı bulunur. Oyun ilgili profili gerektiğinde yükler. Seyir yardımı ve bağlı yük için ek itki sınırı bu hesapları uçuş sırasında kullanır.

Sayım oyun klasöründeki HTML, CSS, JavaScript, C++, Python ve Node test kaynaklarının fiziksel satırlarını kapsar. Buna açıklamalar, boş satırlar ve dağıtıma dahil edilen Phaser kaynağı da girer. Görseller, sesler, lisanslar, belgeler ve ZIP sayım dışındadır.

## Yeniden üretme ve doğrulama

Oyun klasöründe Python 3, C++17 derleyicisi ve Node.js ile çalıştır:

```sh
python3 atolye/uret.py
python3 atolye/uret.py --say
node test/sistemler.cjs
python3 atolye/paket.py ../../indir/enkaz-yorungesi.zip
```

Sistem testi 72 uçuş yordamını 2.880 bağımsız durumda C++ referansıyla karşılaştırır ve 16 görevi üç geminin her biriyle tamamlar. Ayrıca halat kopması, çarpışma, tarama, yük sıcaklığı, güçlendirmeler, görev kaydı ve kara kutu tekrarlarını denetler.

Phaser’ın MIT lisansı `motor/LICENSE.txt` içinde, Archivo Black ve Barlow yazı tiplerinin SIL Open Font lisansları `varlik/` altındadır.
