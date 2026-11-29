# Turboverse Grand Prix

Türkçe, çevrimdışı oynanabilen bir kart yarışı. Günbatımı Sahili’nde start al, virajda drift yükle ve düzlükte mini turboyu kullan. Yarışlardan kazandığın kredilerle garajda pilot, kart ve parça açabilirsin.

## Hemen oyna

Starlit Games arşivini indirip tamamını bir klasöre çıkar. Ana dizindeki `index.html` dosyasını aç ve **Turboverse Grand Prix** kapağını seç. Doğrudan başlatmak için bu oyun klasöründeki `play/index.html` dosyasını aç. `play/` içerisindeki görselleri ve `assets/` klasörünü HTML dosyasıyla birlikte tut. Bir tarayıcıda yerel dosya kaydı kısıtlanmışsa aşağıdaki geliştirme sunucusunu kullanabilirsin.

**Yarışa başla** seni doğrudan start çizgisine götürür. Mod kartlarından pist veya kupa seçebilirsin. Nasıl oynandığını görmek için **Nasıl oynanır?** düğmesine, pilot veya parça değiştirmek için **Garaj** sekmesine gir.

| Mod | Hedef |
| --- | --- |
| Grand Prix | Dört pist boyunca puan topla. Dört birincilik 60 puan ve platin kupa getirir. |
| Hızlı Yarış | Bir pist seçip en çok 11 yapay zekâ pilotuna karşı yarış. |
| Zamana Karşı | Üç turda rekorunu geliştir ve kendi en iyi koşunun hayaletiyle yarış. |
| Özel Yarış | Tur, pilot sayısı, zorluk, motor sınıfı, yön, ayna ve yarış kuralını seç. |
| Savaş Arenası | Üç arenadan birinde 75 saniye boyunca isabet puanı topla. |
| Görevler | Temiz tur, drift mesafesi veya isabet gibi yedi hedeften birini tamamla. |
| Antrenman | Bir pisti tek başına öğren. Sürüş rehberinde sekiz ders bulunur. |

## Kontroller

| İşlem | Klavye | Standart oyun kolu |
| --- | --- | --- |
| Gaz | W / ↑ | Sağ tetik |
| Fren / geri vites | S / ↓ | Sol tetik |
| Yön | A ve D / ← ve → | Sol çubuk / yön düğmeleri |
| Drift / havada akrobasi | Boşluk | Sağ omuz |
| Eşya | Shift | A / Çarpı |
| Arkaya bak | E | Y / Üçgen |
| Son kontrol noktasına dön | R | X / Kare |
| Duraklat | Esc | Başlat |
| Korna | H | Sol çubuğa bas |

Viraja dönerken drift düğmesini basılı tut. İlk kıvılcımdan sonra düğmeyi bırakınca turbo başlar. Üç şarj kademesi vardır. Rampadan çıktıktan sonra drift düğmesine yeniden basarak iniş turbosu kazanabilirsin. Mayın veya sahte kutu taşırken eşya tuşunu basılı tutarak arkadan gelen darbeye karşı savunma yapabilirsin.

Tuşları ve kol düğmelerini **Ayarlar › Kontroller** altında değiştirebilirsin. Dokunmatik ekranda yarış sırasında sürüş düğmeleri görünür. Otomatik gaz, direksiyon yardımı, HUD ölçeği, renk seçenekleri, kamera ve ses düzeyi de ayarlanabilir.

## Kurulum ve geliştirme

Vite 7 için Node.js 20.19+ veya 22.12+ gerekir. Aşağıdaki komutları `oyun/turboverse-grand-prix/` klasöründe çalıştır.

```sh
npm install
npm run dev
```

Terminalin gösterdiği yerel adresi aç. Geliştirme giriş noktası `index.html` ve `src/main.js` dosyalarıdır.

```sh
npm test
npm run build
npm run preview
```

`dist/` statik bir sunucuya kopyalanabilecek sürümdür. Derleme ayrıca oyun salonundaki kapağın açtığı `play/` kopyasını günceller. Kaynak değişikliğinden sonra `npm run build` çalıştırıp güncellenen `play/` dosyalarını da depoya ekle. Three.js, görseller, yazı tipleri ve oyun kodu paket içinde bulunur. Müzik ve sesler tarayıcıda sentezlenir. Derlemeyle dağıtılan kitaplık ve yazı tipi lisansları `play/licenses/` altındadır.

## Mimari

| Konum | Sorumluluk |
| --- | --- |
| `src/main.js` | Lobi, yarış, duraklatma ve sonuç ekranları arasındaki geçişleri yönetir. Girdi, çizim, ses ve kaydı yarış döngüsüne bağlar. |
| `src/data/` | 12 pilot, 15 kart, 12 pist, üç arena, eşya, parça, kupa ve görev tanımları. Kapalı Catmull–Rom eğrileri metre cinsinden örneklenir. |
| `src/racing/` | Boyuna hız, yanal momentum, yüzey tutuşu, drift, sıçrama, çarpışma ve eşya etkileri. Yapay zekâ aynı sürüş fiziğini kullanır. Sıralama kontrol noktalarını ve pist üzerindeki ilerlemeyi izler. |
| `src/render/` | Three.js pistleri, prosedürel kartlar, kamera, nesneler, garaj ve parçacıklar. Canvas görünümü aynı yarış durumunu kullanır. |
| `src/controls/` | Klavye, oyun kolu ve dokunmayı kontrolcü başına bir komut nesnesine dönüştürür. Analog gaz/fren ve düğmenin ilk basışı ayrı izlenir. |
| `src/ui/` | Pist seçimi, garaj, HUD, ayarlar, sürüş rehberi, kupalar, başarımlar ve istatistikler. |
| `src/audio/` | Web Audio ile hız ve sürüşe tepki veren motor sesi, eşya efektleri ve pistlere özgü müzik cümleleri. |
| `src/profile/` | Kayıt doğrulama, sürüm geçişi, profil, garaj, hayalet, rekor, başarımlar ve günlük görev ödülleri. |
| `public/art/` | Oyun merkezinin yerel WebP görselleri. |
| `scripts/portable.mjs` | Derlemeyi yerel dosyadan açılabilir hale getirir, varlık yollarını denetler ve lisansları kopyalar. |

Yeni bir pist için `src/data/tracks.js` içindeki tanımlara rota düğümleri, yol genişliği, teması, yüzeyleri ve nesneleri ekle. Yolun çizimi, mini harita, kontrol noktaları ve yapay zekâ aynı örnekleme işlevini kullanır. Bir modun kurallarını değiştirdikten sonra hem yarış sonucunu hem de `PlayerProfile.recordRace` yolunu test et.

## Kayıtlar

Yarış, satın alma ve ayar değişiklikleri otomatik kaydedilir. Ana kayıt IndexedDB içindeki `turboverse-grand-prix` veritabanındadır. localStorage küçük tercihleri ve kurtarma kopyasını tutar. Yedekte hayaletler için ayrılan alan tarayıcının kotasına bağlıdır. **Ayarlar › Kayıt** altında elle kaydedebilir, JSON dosyası dışa aktarabilir ve geri yükleyebilirsin. İçe aktarma ve sıfırlama onay ister.

Yerel HTML dosyası, geliştirme sunucusu ve yayımlanmış site ayrı kayıt alanları kullanabilir. İlerlemeni başka bir adrese veya tarayıcıya taşımak için dışa aktarma ve içe aktarmayı kullan.

## Sürüm kapsamı

- Aynı anda bir yerel insan sürücü yarışır. Ayrı kontrolcü kimlikleri desteklenir. Bölünmüş ekran, çevrimiçi lobi, ağ eşitlemesi ve yeniden bağlantı bu sürümde bulunmaz.
- Pilotlar, pistler ve kartlar prosedürel geometriden kurulur. Model içe aktarma aracı, kayıtlı insan sesi veya harici ses dosyası gerekmez. Pist çizimleri ve araç hareketleri arcade yarış fiziğini kullanır.
- Kestirmeler ayrı dallanan yollar yerine ana pistin yakınında tanımlanan sürüş şeritleridir. Eşya görselleri, pist engelleri ve zafer hareketleri ortak animasyon sistemleriyle çeşitlendirilir.
- Kayıt tarayıcıya özeldir. Devam eden kupa serisi oturum içindedir, tamamlanan kupa derecesi ve biten yarışların ödülleri kalıcıdır.
- Ekran yenileme hızı, WebGL, ses ve oyun kolu titreşimi tarayıcı ve donanım desteğine bağlıdır.

Doğrulanmış yarış senaryoları ve gerçek cihazda tekrarlanabilecek kontroller [test listesinde](QA.md) yer alır.
