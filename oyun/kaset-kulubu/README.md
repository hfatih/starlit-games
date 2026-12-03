# Kaset Kulübü

Dört tuşla çalınan Türkçe bir ritim oyunu. Altı EP’de 24 özgün beste, her parçada üç zorluk ve her kasete ait bir stereo davul seti var.

[Çevrimdışı oyunu indir](https://github.com/hfatih/starlit-games/raw/refs/heads/main/indir/kaset-kulubu.zip)

## İlk parçanı çal

ZIP’i çıkarıp `index.html` dosyasını aç. **İlk parçayı çal** ile Tünel Lambaları başlar. Dört vuruşluk sayımın ardından notalar çizgiye değdiğinde soldan sağa **D, F, J, K** tuşlarına bas. Telefonda renkli pedlere veya doğrudan nota kanalına dokun. Kuyruklu notayı kuyruğun sonuna kadar tut. **Esc** oyunu duraklatır ve sürdürür.

Kaset rafından istediğin parçayı ve zorluğu seçebilirsin. Isınma tekli vuruşlara, Sahne ara vuruşlara, Usta çift seslere ağırlık verir. Tam isabet aralığı 45 ms, iyi vuruş aralığı 90 ms ve yakın vuruş aralığı 150 ms. Bir notayı kaçırmak, uzun notayı erken bırakmak veya boş vurmak seriyi keser.

## Prova, günlük parça ve stüdyo

- **Ölçü provası** ile ilk ve son ölçüyü seç, tempoyu %60, %75, %90 veya %100 yap. Tekrar açıldığında her turdan sonra isabetini görürsün. Duraklatma menüsünden son turun sonucunu açabilirsin.
- **Ölçü defteri** parçadan sonra zamanlamanı, en uzun serini ve her ölçüdeki isabetini gösterir. Bir ölçüyü seçerek doğrudan provaya geçebilirsin.
- **Günün kaseti** İstanbul saatine göre her gün bir parça ve zorluk seçer. Günlük performans ve kişisel en iyi sonuç tarayıcıda saklanır. Prova ayrı değerlendirilir.
- **Ritim stüdyosu** dört kanallı, 16 adımlı bir davul makinesidir. Bir kareye tekrar dokunarak sus, vuruş ve vurgu arasında geç. Altı davul seti, 65–175 BPM ve dört swing ayarı vardır. Döngünü dört yerel kayıt yuvasından birine saklayabilir veya dört ölçülük, 32 kHz stereo WAV olarak indirebilirsin.
- **Ayarlar** ana ses, davul ve melodi seviyelerini ayrı ayrı değiştirir. Kulaklıkla çalarken metronoma dokunarak zamanlamayı kalibre edebilirsin.

## Kaynak ve doğrulama

Kaynak dosyalarının toplamı 250.000 satır. Oyun, arayüz, çizimler, besteler, üretim araçları ve testler 4.121 satır tutuyor. `kasetler/` içindeki 27.550 satır 15.041 müzik olayını ve oynanabilir 12.461 notayı tanımlıyor. `sesler/` içindeki 218.329 satır, 48 davul sesinin 218.269 stereo örnek çerçevesini ve bunları yükleyen çağrıları içeriyor. Oyun bu dosyaları çalma sırasında kullanır.

Ana HTML ve klasik JavaScript dosyaları bir statik sunucuyla doğrudan açılabilir. Aşağıdaki komutları oyun klasöründe çalıştır.

```sh
node atolye/kaydet.cjs
node test/ritim.cjs
python3 atolye/paket.py ../../indir/kaset-kulubu.zip
```

İlk komut besteleri üç zorlukta düzenler ve ses örneklerini üretir. Test 72 tam nota düzenini ve 72 prova kesitini baştan sona çalar. Ayrıca iki parmak sınırını, uzun notaları, boş vuruşları, kayıtları ve WAV başlığını denetler. Son komut yazı tiplerini, afişi ve müzikleri tek bir HTML’ye gömer. Yazı tipi lisansları ZIP’in `lisanslar/` klasöründedir.
