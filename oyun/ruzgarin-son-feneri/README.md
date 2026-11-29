# Rüzgârın Son Feneri

Fırtınadan sonra kıyının deniz feneri sönmüş. Kırık İskele’den yola çık, Rüzgâr Terası’nın kanatlarını ayarla, Cam Sarnıç’ta ışığın yolunu bul ve Çan Avlusu’nun sırasını çöz. Fener odasındaki kolu çekmeden önce Seyir Çıkıntısı’na uğrayıp eski bekçinin notunu okuyabilirsin.

## Kontroller

| Eylem | Klavye / fare | Dokunmatik |
| --- | --- | --- |
| Yürü | WASD veya ok tuşları | Sol alttaki hareket çubuğu |
| Kamerayı döndür | Sahneyi sürükle veya Q / R | Sahnenin sağ tarafını sürükle |
| Etkileş veya levhayı kapat | E | Etkileş veya panelde Kapat |
| İpucu | H | İpucu |
| Duraklat | Esc | Duraklatma düğmesi |

Ayarlar menüsünde ses seviyesini, sessize almayı, kamera hassasiyetini, görsel kaliteyi ve azaltılmış hareketi değiştirebilirsin. Oyun, her mekanizma çözüldüğünde ve fener yakıldığında ilerlemeyi aynı tarayıcıya kaydeder.

## Kurulum ve geliştirme

Geliştirme ortamı Node.js 24.22.3 ve npm 11.19.1 kullandı. Proje Node.js 22.18.0 veya üzerini gerektirir. Komutları bu README’nin bulunduğu klasörde çalıştır.

```sh
npm ci
npm run dev
```

| Komut | İşlevi |
| --- | --- |
| `npm ci` | Kilit dosyasındaki bağımlılıklarla temiz kurulum yapar. |
| `npm run dev` | Vite geliştirme sunucusunu başlatır. Oynamak için terminalde gösterilen yerel adresi aç. |
| `npm test` | Bulmaca, hareket ve çarpışma, kayıt doğrulama ve depolama testlerini çalıştırır. |
| `npm run build` | TypeScript denetimini yapar ve statik dosyaları `dist/` içine yazar. |
| `npm run preview` | Son üretim derlemesini yerel HTTP sunucusunda açar. |
| `npm run test:browser` | Üretim derlemesini Playwright ile Chromium üzerinde sınar. |

Tarayıcı testlerini ilk çalıştırmadan önce Chromium’u kur. Testlere kaynak değişikliklerini dahil etmek için derlemeyi yenile.

```sh
npx playwright install chromium
npm run build
npm run test:browser
```

## Statik dağıtım

Derleme sonrasında `dist/` klasörünün içeriğini statik sunucuya yükle. Göreli varlık yolları sayesinde oyun hem alan adı kökünde hem de bir alt dizinde açılır. Starlit Games kataloğu bu klasördeki `dist/index.html` dosyasına bağlanır. Deponun kökünü HTTP üzerinden sunarak katalogdan oyuna geçişi de deneyebilirsin.

Oyun WebGL 2 destekleyen bir tarayıcı ve etkin grafik hızlandırma gerektirir. Three.js ve görsel varlıklar derlemeye dahil edilir. Ortam sesi ve mekanizma sesleri Web Audio ile üretilir.

## Elle doğrulama

1. Temiz tarayıcı verisiyle oyunu başlat. İskelede hareket açıklamasını ve kıyıdaki tabelayı normal kontrollerle dene.
2. Üç bölgede çevre ipuçlarını okuyup bir hatalı giriş ve ardından doğru çözüm dene. Her geçidi çözümünden önce ve sonra kontrol et. Açık bir kıyı kenarından düşerek güvenli noktaya dön.
3. Cam Sarnıç’ı çözdükten sonra sayfayı yenile ve **Devam et** ile iki açık geçidi doğrula. Feneri yaktıktan sonra yenile ve fenerin yanmaya devam ettiğini kontrol et.
4. Tarayıcının geliştirici araçlarıyla 390 × 844 ve 844 × 390 görünüm boyutlarında menüleri aç. Hareket çubuğu, kamera sürükleme ve etkileşim düğmesini birlikte dene.
5. Sessize alma ve azaltılmış hareketi etkinleştirip aynı rotayı tamamla. Ana menüye dön, **Yeni oyun** onayını sınayıp ayarların korunduğunu kontrol et.
