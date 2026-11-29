# Yağmur Bahçesi

On iki minyatür bahçede taş kanalları döndürerek suyu kaynaktan çiçeklere ulaştır. Bir bahçeyi tamamlamak için bütün çiçeklere su ulaşmalı ve su taşıyan kanallarda açık uç kalmamalı. Kuru kanallar sızıntı sayılmaz.

- Bir kanala dokun veya tıkla ve saat yönünde döndür. Sağ tık ya da Shift ile tıklamak ters yöne döndürür.
- Klavyede Tab ile bahçeye geç. Ok tuşlarıyla taş seç. Enter veya Boşluk ile döndür. Shift ile yönü tersine çevir.
- Z son hamleyi geri alır, R bahçeyi sıfırlar, H ipucu gösterir ve M sesi açıp kapatır.
- Tamamlanan bahçeler, en iyi hamle sayıları ve yarım kalan düzenler tarayıcıda saklanır.

## Çalıştırma

Depo kökünde `python3 -m http.server 8000` çalıştır ve `http://localhost:8000/oyun/yagmur-bahcesi/` adresini aç. 3B görünüm WebGL 2 kullanır. 2B görünümde bütün bahçeleri oynayabilirsin.

Dünya ve sesler çalışma anında üretilir. Three.js 0.179.1 [MIT lisansıyla](vendor/THREE-LICENSE.txt) birlikte yerel olarak paketlenmiştir.
