# Echo Station

Echo Station, terk edilmiş bir araştırma istasyonunda geçen Türkçe, birinci şahıs 3B hayatta kalma korku oyunudur. Acil gücü geri getir, mürettebatın izini sür ve tahliye mekiği hazırlanırken hayatta kal.

## Yerelde oyna

Depoyu indirip masaüstü Chrome, Edge veya Firefox’ta [index.html](index.html) dosyasını aç. Paketlenmiş oyun ve sesler çevrimdışı çalışır. **Yeni Oyun** düğmesi fareyi oyun alanına kilitler. WebGL ve donanım hızlandırma gerekir.

Tarayıcın dosya adreslerinde fare kilidini veya kayıt erişimini kısıtlarsa depo kökünden başlat. Devam etmek istediğinde aynı adresi kullan.

```sh
python3 -m http.server 8000
```

[Oyunu yerel sunucuda aç](http://localhost:8000/oyun/echo-station/).

| Tuş | İşlev |
| --- | --- |
| WASD, fare | Hareket ve bakış |
| Shift, Ctrl, Boşluk | Koş, eğil, zıpla |
| E, F | Etkileşim, fener |
| Sol tık, sağ tık, R | Ateş, nişan, doldur |
| 1–4, fare tekerleği | Silah seç |
| H, O, B | İlk yardım kiti, oksijen tüpü, fener pili kullan |
| Tab, M, Esc | Envanter, harita, duraklat |

Görev geçişleri otomatik kaydedilir. **Devam Et**, aynı tarayıcıda son kontrol noktasını yükler. Kayıt konumu, sağlık, oksijen, envanter, silahlar, mühimmat ve giriş kartları korunur.

## Kaynaktan derle

Node.js ve npm ile bu klasörde çalıştır. Derleme, Three.js ve JavaScript modüllerini statik `game.js` dosyasına paketler.

```sh
npm ci
npm run build
```

İstasyon geometrisi, dokular, modeller ve sesler oyunda üretilir. Three.js [MIT lisansıyla](THREE-LICENSE.txt) dağıtılır.
