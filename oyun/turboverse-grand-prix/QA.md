# Turboverse Grand Prix · test listesi

Oyunun kaynak klasöründe `npm install`, `npm test` ve `npm run build` komutlarıyla otomatik testleri ve üretim derlemesini çalıştırabilirsin. Aşağıdaki kontrollerin bazıları teslim sırasında bağımsız deneme betikleriyle yapıldı.

| Alan | Yapılan kontrol | Sonuç |
| --- | --- | --- |
| Kataloglar | 12 pist, 3 arena, 12 pilot, 15 kart, 14 eşya, 7 kupa ve 7 görev için benzersiz kimlikler. Yedi kupanın her biri dört ayrı, mevcut piste bağlı. | Geçti |
| Pist geometrisi | Her pistte normal, ters, aynalı ve ters-aynalı sürüm tarandı. 48.048 örnekte yol genişliği, teğet, normal, yükseklik, tur birleşimi ve konum değerleri doğrulandı. Üç kural altında 6.720 nesne yerleşimi ve üç arenanın sınırları kontrol edildi. | Geçti |
| Yarıştan sonuç ekranına veri akışı | Sabit rastgelelik tohumu ve normal fizik adımlarıyla 31 etkinlik tamamlandı. 12 pistte 11 rakiple hızlı yarış, üç arena, dört etaplı kupa, üç turlu zamana karşı yarış, antrenman, görev ve dokuz özel yarış kuralı denendi. | Simülasyon ve profil düzeyinde geçti |
| Finiş ve kupa | Tamamlanan yarışların tur süreleri, sıraları ve ödülleri kontrol edildi. Kupanın dört etabında sekiz yarışçının finiş zamanı ve kümülatif puanları doğrulandı. | Geçti |
| Zamana karşı | Üç tur boyunca zaman damgalı dünya konumları içeren bir hayalet kaydedildi. Sonraki yarışta kayıt okundu ve oynatılırken ara konum üretildi. | Geçti |
| Klavye | Varsayılan WASD ve yön tuşları, özel eşleme, basılı tutma, kısa dokunma, duraklatma ve pencere odağı kaybolduğunda tuşları bırakma. | Otomatik test geçti |
| Oyun kolu ve dokunma | Analog tetik, ölü bölge, eksen hassasiyeti, ikinci bir kolun bağımsız girdisi ve iki parmağın ayrı ayrı bırakılması. | Benzetilmiş aygıt olaylarıyla geçti |
| Kayıt | IndexedDB işlem modeliyle yeni oturumda kayıt, zaman rekoru, hayalet, adlandırılmış garaj düzeni, ayarlar ve satın alma geri yüklendi. İçe/dışa aktarma, geçersiz dosya, bozuk ana kayıttan yedeğe dönüş ve yalnızca localStorage ile açılış kontrol edildi. | IndexedDB benzetimi ve localStorage testinde geçti |
| Üç boyutlu modeller | Aynı pilotla 15 kartın geometri izi, 12 pilotun renk verisi ayrı ayrı doğrulandı. Start, sürüş ve sonuç animasyonlarında sonlu dönüşüm değerleri, teker dönüşü, kalkan ve turbo efektleri doğrulandı. | Model düzeyinde geçti |
| Yarış kuralları ve eşyalar | On dört eşyanın etkisi, hedefi ve kalkan ilişkisi, yapay zekâ geçişleri, tur doğrulaması, yeniden doğma, üç drift kademesi, rampa, iniş turbosu, eşyasız yarış ve eleme senaryoları test edildi. | Otomatik test geçti |
| Canvas yedek çizimi | Çizim bağlamı benzetimiyle 336 pist/kamera/arena durumu ve 15 garaj düzeni çalıştırıldı. | Durum ve çizim komutu kontrolleri geçti |
| Üretim ve çevrimdışı paket | Vite derlendi. Portalın yeni oyun bağlantısı ve kapağı, sayfadaki bütün yerel varlık yolları, klasik JavaScript olarak ayrıştırma, dokuz WebP dosyası, yerel yazı tipleri ve dört lisans denetlendi. `play/` ve `dist/` içerikleri bayt düzeyinde eşleşti. | Derleme ve statik paket denetimi geçti |

`npm test` sonucunda 16 test geçti. Paket denetimi `file://` girişinin dosya yapısını kontrol eder. Tarayıcı açılışında ve gerçek donanımda yapılan kontroller ayrıca değerlendirilir.

## Cihazda tekrarlanacak kontroller

- [ ] Fiziksel bir oyun kolunda tetik aralığını, yeniden eşlemeyi ve titreşimi dene.
- [ ] Dokunmatik telefonda aynı anda gaz, yön ve drift kontrollerini dene.
- [ ] Gerçek hoparlörde veya kulaklıkta motor, pist müziği, drift ve eşya seslerinin dengesini dinle.
- [ ] Hedef cihazlarda düşük ve yüksek grafik ayarlarında kalabalık bir yarışın kare hızını ölç.
