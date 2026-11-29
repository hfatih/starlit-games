# Dip Atlası

On bir yıl önce kaybolan bir araştırma seferinin hidrofonu yeniden sinyal veriyor. **Sedef** denizaltısının kaptanı olarak istasyonları onar, kablolu keşif robotu **Mercan** ile kayıtları al ve altı kişilik ekibin başına ne geldiğini öğren. Türkçe, tek oyunculu, yandan görünümlü bir tarayıcı oyunu.

![Sedef denizaltısı ilk dalışta kıyı hidrofonuna yaklaşıyor.](assets/ilk-dalis.webp)

## Başlangıç

Starlit Games oyun salonunda **Keşif → Dip Atlası** yolunu izle. İndirilen pakette ana `index.html` dosyasını veya bu klasördeki `index.html` dosyasını açabilirsin. Oyunun kodu, yazı tipleri ve görselleri paketle gelir. Sesleri tarayıcı üretir.

Yerel HTTP üzerinden çalıştırmak için depo kökünde `python -m http.server 8000` komutunu çalıştır ve oyun adresini aç. [Yerel oyun adresi](http://localhost:8000/oyun/dip-atlasi/)

İlk seferde **Sefere başla**, **Sedef Sahanlığı** ve **Dalışa çık** düğmelerini kullan. Başlangıçtaki 36 krediyi bir geliştirmeye harcayabilir veya limanda tutabilirsin.

## Sefer planı

1. **Limanda hazırlan.** Yeni sahanın brifingini oku, bir sipariş ve ikinci koltuğa bir uzman seç. Hurda, canlı sayımı, şişe postası ve ölçüm şamandırası siparişlerinin her biri farklı bir rota gerektirir.
2. **Sahada izi takip et.** Pusuladaki istasyona git. Sonarla çevreyi tara, haritada bir yankı seçerek isteğe bağlı bir hedefe yönel. İstasyonun düzeneğini açınca arşiv yuvasının yeri doğrulanır.
3. **Kayıtla dön.** Denizaltıyı yuvanın yakınına getir, Mercan’ı indir ve kaydı al. Robotu geri sar, ana şamandıraya dön ve limana yanaş. Altıncı kayıt bir karar açar. Seçimin sonraki serbest dalışların koşullarını değiştirir.

| Saha | Haritadaki izobat | İstasyon işi | Saha koşulu |
| --- | ---: | --- | --- |
| Sedef Sahanlığı | 86 m | Kıyı hidrofonunun frekans ve fazını ayarla | Hafif yanal akıntı |
| Cam Ormanı | 174 m | Ölçüm direğindeki iletim yolunu döşeyerek birleştir | Pervaneyi yavaşlatan yosunlar |
| Kül Bacaları | 316 m | Termal rölenin üç tonlu çağrısına yanıt ver | Aralıklı sıcak su püskürmeleri |
| Çan Batığı | 489 m | Çan evinin akordunu yakala | Aküyü boşaltan elektrikli sürüler |
| Mavi Yarık | 725 m | Kablo dağıtıcısında ikinci güzergâhı kur | Yön değiştiren güçlü akıntı |
| Gece Rasathanesi | 980 m | Dinleme kubbesinin dört tonlu dizisini tekrarla | Kaldera içinde elektrikli sürüler |

## Kumandalar

| Kumanda | İşlev |
| --- | --- |
| WASD veya yön tuşları | Etkin aracı yatay ve düşey yönde sür |
| Shift | Denizaltıda hızlı itki kullan |
| Q | Sonar atımı gönder |
| E | Yakındaki nesneyi kullan, canlıyı gözlemle, kanca tak veya limana yanaş |
| F | Mercan’ı indir veya kabloyu geri sar |
| R | Bir defalık yedek tüpü bağla |
| M | Seyir haritasını aç veya kapat |
| Esc | Dalışı duraklat veya açık pencereyi kapat |

Dokunmatikte yön düğmesini basılı tutarken diğer elinle sonarı, robotu veya hızlı itkiyi kullanabilirsin. Nesnelere yaklaşınca etkileşim düğmesi görünür. Sesli diziler ekrandaki şekillerle de çalınır. Ayarlardan sesleri kapatabilir ve çevre animasyonlarını azaltabilirsin.

## Dalış kararları

- **Oksijen, akü ve gövde ayrı göstergelerdir.** Hızlı itki aküyü tüketir. Denizaltıyı hareketsiz bıraktığında akü dolar. Hızla dibe çarpmak gövdeye hasar verir. Kaptanın yedek tüpü 34 oksijen ve 32 akü, saha ikmal kapsülü 30 oksijen ve 35 akü sağlar.
- **Robotun başlangıç kablosu 185 metredir.** İndirdiğinde ana gemi konumunu korur. Yuvaya erişemediğinde robotu geri alıp denizaltıyı yaklaştırabilirsin.
- **Yedek çekmek rotayı değiştirir.** Serbest ölçüm şamandırasına denizaltıyla kanca tak. Kütlesi hızını düşürür. Uzun süre hızlı itki kullanırsan kilit açılır. Bağlantının açıldığı yere dönüp yeniden takabilirsin.
- **Buluntular kıyıda teslim edilir.** Kaydı almadan dönmek de mümkün. Oksijen veya gövde tükendiğinde kurtarma çanı ekibi alır ve o dalışın yükü sahada kalır. Önceki dalışlarda limana ulaşan kayıtlar arşivdedir.
- **Tersanede dört parça üçer kademe geliştirilir.** Hava tankı kapasiteyi, motor hızı, makara robotun erişimini ve hidrofon dizisi sonar menzilini artırır. İpek sonar tüketimini ve bekleme süresini düşürür. Ekin çevre hasarını azaltır. Nuri yeni türlerin laboratuvar ödemesini artırır.
- **Seyir defterinde** altı ana kayıt, altı kişisel mektup ve on iki kurmaca deniz canlısının çizimli tür sayfaları bulunur. İki finalden sonra da bütün sahalara yeniden dalabilirsin.

## Kayıt ve teknik yapı

Dalış sırasında beş saniyede bir, buluntu tesliminde, duraklatmada ve sayfadan ayrılırken oyun etkin seferi tarayıcıya yazar. Bir önceki geçerli kaydın yedeği tutulur. Saha, araç konumları, kablo, yedekteki şamandıra, kaynaklar ve keşif ilerlemesi geri yüklenir.

**Ayarlar → Kaydı indir** ile bir JSON kopyası alabilirsin. **Kayıt yükle** dosyayı doğrular ve onayından sonra etkin seferin yerine koyar. Farklı finali oynamak için son karardan önce bir kopya sakla veya **Yeni sefer** ile baştan başla.

| Dosya | Sorumluluk |
| --- | --- |
| `data.js` | Brifingler, canlılar, siparişler, geliştirmeler ve mürettebat |
| `expedition.js` | Saniyede 60 adımlı hareket, çevre etkileri, halat, ekonomi, görevler ve kalıcı kayıt |
| `sea.js` | Altı sahaya özgü resimler, katmanlı deniz tabanı, gemi, robot, canlılar ve sonar |
| `instruments.js` | Ses sentezi, harita, dalga çizimi ve boru bağlantı denetimi |
| `app.js` | Klavye ve dokunmatik kumanda, liman, istasyon bulmacaları ve hikâye akışı |

Bu klasörde `node --test expedition.test.cjs` komutu sefer simülasyonunu ve kayıt kontrollerini çalıştırır. Gloock ve Barlow yazı tiplerinin lisansları `assets/` içindedir. Kapak ve altı saha resmi bu oyun için üretildi.

## Doğrulama

- Altı otomatik test geçti. Simülasyon başlangıç denizaltısını altı sahada da hareket ettirip bütün kayıtları, mektupları ve tür gözlemlerini limana taşıdı. Ayrıca halatın açılıp yeniden takılması, sıcak baca hasarı, uzmanlıklar, kaynaklar ve kayıt yedeğinden dönüş sınandı.
- Chromium’da paketlenmiş dosyalarla portalın Keşif filtresinden oyuna girildi. Altı istasyon arayüzden çözüldü, iki final ayrı ayrı seçildi ve serbest dalıştaki sonuçları doğrulandı. Dalışı sürdürme, hedef işaretleme, kayıt indirme, sıfırlama ve dosyadan geri yükleme de denendi.
- 390 × 844 dokunmatik Chromium emülasyonunda yön düğmesiyle sürüş, sonar, robot ve duraklatma denendi. Fiziksel telefonda ölçüm yapılmadı. Paylaşılabilir Sites önizlemesinin bağlantısı açılamadı. Tarayıcı testleri dosyaları doğrudan test düzeneğinden yükledi.
