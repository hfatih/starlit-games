# Gece Panayırı

Bir akşam panayırında geçen tek oyunculu tilt oyunu. Üç renkli tamponu yak, dönme dolabın altı kabinini doldur ve merkez gongundan üç toplu finali aç. Aynı masada üç topluk klasik oyun veya 90 saniyelik skor yarışı oynanır.

![Gece Panayırı masasında üç toplu final](assets/masa.webp)

## Masaya geç

Starlit Games salonunda **Refleks → Gece Panayırı** yolunu izle. Oyunu indirdiysen paketi çıkarıp bu klasördeki `index.html` dosyasını aç. Yazı tipleri ve afiş dosyaları paketin içindedir. Ses efektleri ve panayır valsi tarayıcıda sentezlenir.

Depo kökünden HTTP ile denemek için `python -m http.server 8000` komutunu kullanabilirsin. [Yerel oyun adresi](http://localhost:8000/oyun/gece-panayiri/)

## İlk top

1. **Klasik** veya **Zamana karşı** seçip **Masayı aç** düğmesine bas. Boşluk tuşunu basılı tut, yay istediğin güce ulaşınca bırak. Zayıf atış sağdaki, daha güçlü atış soldaki harfe yönelir. Turkuaz halkalı harfi yakalarsan usta atış bonusu alırsın.
2. Sol ve sağ paletle üç farklı yıldızlı tampona vur. Üçü de yandığında iki turkuaz yan geçit etkinleşir. Her geçiş iki kabini yakar.
3. Altı kabin yanınca ortadaki gonga vur. İki ek top masaya çıkar. Birden fazla top oyundayken tamponlar büyük ödül verir. Son top kaldığında yeni bir fener alayı başlar.

| Kumanda | İşlev |
| --- | --- |
| A veya sol ok | Sol palet |
| D veya sağ ok | Sağ palet |
| Boşluk | Basılı tutarak yayı ger, bırakarak fırlat |
| N | Masayı sars |
| P veya Esc | Duraklat |

Telefonda **Sol** ve **Sağ** düğmelerine iki parmakla birlikte basabilirsin. Masanın sol ve sağ yarısı da paletleri çalıştırır. Ortadaki düğme ilk atışta yayı, top sahadayken sarsıntıyı yönetir.

**Palet tekniği.** Yan kanaldan gelen topu karşılamak için o taraftaki paleti yukarıda tut. Top durulunca paleti kısa süre bırak. Top, paletin ucuna doğru ilerlerken tekrar bas. Bırakma süresi vuruşun açısını ve hızını değiştirir.

## Skor kuralları

- **P–A–N harfleri** tamamlandığında çarpan bir kademe artar. Üst sınır ×4’tür. Top oyundayken palet tuşları yanmış harfleri bir konum kaydırır.
- **Seri** oluşturmak için tampon, geçit veya gonga 2,4 saniye içinde yeniden vur. Dokuz vuruşa kadar artan seri bonusu kazanırsın.
- **Kurtarma kapısı** yeni topun ilk sekiz saniyesinde erkenden düşen topu bir kez geri gönderir. Çoklu top başladığında da kısa bir koruma açılır.
- **Sarsıntı** topun yönünü değiştirir. Masaya soğuma zamanı vermeden üç kez sarsarsan tilt kilidi devreye girer. Yaklaşık üç saniye boyunca paletler ve puanlama devre dışı kalır.
- **Klasik** üçüncü top düştüğünde biter. **Zamana karşı** ilk fırlatışla başlayan 90 oyun saniyesi sürer. Düşen topun ardından masa yenisini otomatik gönderir. Duraklatıldığında saat de durur.

## Kayıt ve ses

Her oyun biçiminin en iyi beş skoru ayrı saklanır. Oyun masayı yaklaşık 2,5 saniyede bir kaydeder. **Duraklat → Kaydet ve çık** ile ana ekrana dönebilirsin. **Kaldığın yerden sürdür** top konumlarını, hızları, süreyi ve gösteri ilerlemesini geri yükler. Sekme arka plana geçtiğinde oyun duraklar.

Kayıtlar oynadığın tarayıcı ve adrese bağlıdır. Ses efektleri, isteğe bağlı panayır valsi ve azaltılmış hareket seçeneği **Ayarlar** altında bulunur.

## Geliştirme planı ve doğrulama

| Aşama | Uygulama |
| --- | --- |
| Masa ve fizik | `masa.js` saniyede 240 sabit fizik adımı, hareketli paletler, ray, lastik, tampon ve toplar arası çarpışmaları yönetir. |
| Gösteriler ve kabin | `resim.js` masayı Canvas 2D ile çizer. `ses.js` çanları, mekanik vuruşları ve valsi üretir. |
| Oyun akışı ve kayıt | `oyun.js` iki oyun biçimini, klavye ve çoklu dokunmayı, duraklatmayı, kayıtları ve skor defterini bağlar. |

Bu klasörde `node --test masa.test.cjs` komutuyla sekiz otomatik testi çalıştırabilirsin. Testler fırlatma gücü, paletle top tutma, vuruş zamanlaması, üç toplu final, kurtarma, tilt, süre ve kayıttan dönüşü kapsar.

Chromium testinde oyun salonundan masaya girildi, palet girişleriyle finale ulaşıldı, her iki oyun biçimi tamamlandı ve kayıtlar sayfa yenilemesinden sonra okundu. 390 × 844 dokunmatik emülasyonda iki parmakla eşzamanlı palet kullanımı denendi. Fiziksel telefonda ölçüm yapılmadı.

Panayır afişi bu oyun için üretildi. Archivo Black, Barlow ve Gloock yazı tiplerinin lisansları `assets/` klasöründedir.
