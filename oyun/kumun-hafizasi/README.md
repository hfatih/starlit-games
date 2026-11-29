# Kumun Hafızası

Kum altında kalmış bir rasathanede kapıyı tutacak ikinci kişiyi geçmişinden çağırıyorsun. Baskı taşına kadar yürü, **İz bırak** düğmesine bas ve girişe dön. Şimdi sen kapıya giderken yankın az önce yürüdüğün yolu izliyor. Bazı odalarda aynı yankıya iki ayrı taşta nöbet tutmayı öğretmen gerekiyor.

![Gece Kubbesi’nde iki yankı, bir vuruş köprüsü ve güneş kapısı](assets/oynanis.webp)

## Oyna

[Oyunun ZIP paketini indir](https://github.com/hfatih/starlit-games/raw/refs/heads/main/oyun/kumun-hafizasi/indir/kumun-hafizasi.zip), arşivi bir klasöre çıkar ve içindeki `index.html` dosyasını tarayıcıda aç. Kaynak depodaki bu klasörden de aynı dosyayı açabilirsin. İlk odada altın mührü bul ve çıkış halkasına ulaş. Ay biçimli gümüş yazıt da sende olursa odayı ek bir nişanla bitirirsin. Her hamle tarayıcında kaydedilir. **Sefere devam et** son yürüyüşünü, **Oda seç** keşfettiğin diğer odaları açar.

| Rasathane kanadı | Odalarında ne var? |
| --- | --- |
| Güneş Avlusu | İlk yürüyüş, halka kapısı, üzerinden ayrılınca çöken döşemeler |
| Su Saatleri | Üç vuruşta bir hizalanan köprüler, ikiz baskı taşları, nöbet değiştiren yankı |
| Ayna Galerisi | Bakır aynalar, ışık alıcıları ve güneş kapıları |
| Gece Kubbesi | Önceki düzenekleri bir araya getiren son üç oda ve rasathanenin yıldız haritası |

## Kumandalar

| Eylem | Klavye veya ekran |
| --- | --- |
| Yürü | WASD, ok tuşları, ekrandaki yönler veya açık bir döşemeye tıklama |
| Bir vuruş bekle | Boşluk veya **Bekle** |
| Yürüyüşü yankı olarak kaydet | R veya **İz bırak** |
| Bakır aynayı çevir | Aynanın üzerindeyken F, **Aynayı çevir** veya aynı kareye tekrar dokunma |
| Son hamleyi geri al | Z veya **Geri al** |
| Duraklat ve devam et | P veya Esc |

Yankın her hamlende bir kare ilerler ve kayıt bittiğinde son taşında kalır. İz bıraktığında mühürler, aynalar ve kırık döşemeler başlangıç durumuna döner. Bir kapıyı geçebilmek için ilgili baskı taşının kapıya vardığın vuruşta basılı olması gerekir. **Zaman cetveli** kaydın istediğin anını gösterir. Cetvelden çıktığında yürüyüşün aynı hamleden sürer.

**Plan görünümü** odayı tepeden gösterir ve dokunarak oynamaya da uygundur. WebGL kullanılamıyorsa oyun bu görünümle açılır. **İpucu** her oda için iki yönlendirme ve bulunduğun konumdan bir sonraki hamleye yardım sunar. Ayarlar menüsünde ses efektlerini ve müziği ayrı ayrı açabilir, hareketleri azaltabilirsin.

Her odada çıkış, ay yazıtı ve hamle hedefi için üç nişan bulunur. En iyi hamle sayısı ile ay yazıtı farklı yürüyüşlerde kazanılabilir. Defterde açılan kayıtları okuyabilir, eksik yazıtlar için odalara dönebilirsin.

## Geliştirme

Oyun görselleri, yazı tiplerini ve Three.js paketini yerel dosyalardan yükler. Yayımlanan sürüm doğrudan statik dosyalarla çalışır. Üç boyutlu sahneyi değiştirdiğinde bu klasörde `npm ci` ve `npm run build` komutlarını çalıştır. `npm test` oda çözümlerini, yankı zamanlamasını, ışık düzeneklerini ve geri almayı sınar.

Dağıtım paketini yenilemek için `python3 paketle.py` çalıştır. Yerel sunucuyla oynamak için bu klasörde `python3 -m http.server 8000` çalıştırıp tarayıcıda `http://localhost:8000` adresini aç.

Oda haritaları `odalar.js`, oyun kuralları `zaman.js`, üç boyutlu sahnenin kaynağı `gorsel3b.js` içindedir. Three.js lisansı `THREE-LICENSE.txt` dosyasında, Cinzel ve Barlow yazı tiplerinin lisansları `assets/` klasöründedir.
