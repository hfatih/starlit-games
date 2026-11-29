# Kuzey / Sıfır

Nivalis’in kutup vadisindeki istasyonlar sustu. Hover aracınla dört enerji çekirdeğini topla, nöbetçi darbelerinden kaç ve yeşil tahliye alanında durarak bağlantı kurulmasını bekle. Her çekirdek gövdeyi onarır ve itki enerjisi kazandırır. Fırtına kritik seviyeye ulaştığında açık alanda kaldıkça gövde hasar görür.

| Eylem | Klavye |
| --- | --- |
| Sürüş | W, A, S, D veya ok tuşları |
| İtki | Shift |
| Fren | Boşluk |
| Tarama | E |
| Duraklat | Esc |
| Sesi aç veya kapat | M |

Dokunmatik ekranlarda sol kumanda yönü ve hızı kontrol eder. Sağda tarama, fren ve itki bulunur. Radar en yakın çekirdeği işaretler. Zorluk ve görüntü kalitesi menüden seçilebilir. En hızlı tahliye süresi tarayıcıda her zorluk için ayrı kaydedilir.

## Çalıştırma

Deponun kökünde `python3 -m http.server 8000` çalıştır ve `http://localhost:8000/oyun/kuzey-sifir/` adresini aç. Oyun WebGL 2 gerektirir. Ses ilk kullanıcı etkileşiminden sonra başlar.

Oyun dünyası, araçlar ve sesler çalışma anında üretilir. Three.js 0.179.1 yerel olarak paketlenmiştir. Lisans bilgisi [vendor/THREE-LICENSE.txt](vendor/THREE-LICENSE.txt) dosyasındadır.
