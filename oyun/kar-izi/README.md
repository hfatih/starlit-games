# Kar İzi

Kar İzi, dört kurgusal dağ bölgesinde geçen bir alp kayağı oyunudur. Çanlı Yayla’da güneşli ladinlerin arasından başlarsın. Son pistte Yeşil Tül’ün kuzey ışıkları altında on sekiz slalom kapısı seni bekler.

[Çevrimdışı sürümü indir](https://github.com/hfatih/starlit-games/raw/refs/heads/main/indir/kar-izi.zip). ZIP'i çıkarıp `index.html` dosyasını aç. Oyunun görselleri, pistleri ve yazı tipleri dosyanın içinde bulunur. Sesler tarayıcıda sentezlenir.

## Yarış

- **Dağ Kupası** 20 pistten oluşur. Finişe ulaşınca madalya kazanır ve sonraki pisti açarsın. Altın ve gümüş dereceleri piste göre değişir.
- **Pist defteri** bütün pistleri serbest iniş için açar. Kupada açtığın pistlerde madalyanı da geliştirebilirsin.
- **Günün yarışı** İstanbul saatine göre belirlenen bir pistte o güne özel kapılar kurar. Günlük dereceler karnede ayrı saklanır.

| Kumanda | Hareket |
| --- | --- |
| Sol / sağ ok veya A / D | Kayakları kenara yatırarak dön |
| Yukarı ok veya W | Çömelerek hızlan |
| Aşağı ok veya S | Frenle |
| Esc veya P | Ara ver |

Telefonda yön ve hız düğmelerini iki parmağınla birlikte kullanabilirsin. İşaretli yol, yaklaşan kapıların ortasını gösterir. Ayarlardan yol çizgisini, rekor kayakçısını ve sesi açıp kapatabilirsin.

İki aynı renkli bayrağın arasından geç. Kaçan her kapı üç, pistteki işaretli engelle temas iki ceza saniyesi ekler. Mavi buzda kayaklar yanal hareketi daha uzun sürdürür. Yumuşak kenar karı hız keser. Kısa bir fren, yakın bir sonraki kapı için sana dönüş alanı kazandırır.

Her pistin en iyi inişi karşılaştırma için saklanır. Tekrarı yarım, normal veya iki kat hızla izleyebilir, kapı analizinden belirli bir dönüşün öncesine atlayabilirsin. Tarayıcı ilerlemeyi yerel olarak kaydeder. İnişi yarıda bırakırsan ana ekrandaki **İnişe dön** düğmesi son taslağı açar.

## Kaynak ve pist üretimi

Oyun Canvas 2D, Web Audio ve düz JavaScript kullanır. `yaris.js` sabit zaman adımlı kayak fiziğini ve yarışı, `manzara.js` kayan kamerayı ve pist çizimini yürütür. `atlas.js` her piste ait kar yüzeyini gerekince açar. `pistler/` dosyalarında her enkesit için merkez, irtifa kaybı ve pist genişliği tanımlanır. Enkesit üzerindeki her noktanın yüksekliği, aydınlığı, buz ve yumuşak kar miktarı vardır.

Pist derleyicisi 200.000 satırlık kaynak bütçesi içinde kar yüzeyinin en fazla kıvrıldığı enkesitlere daha sık örnek yerleştirir. Sayaç ana oyun dosyalarını (JavaScript, HTML, CSS), Python üretim araçlarını ve üretilen 20 pist dosyasını kapsar. Rehber, testler, lisanslar ve ikili varlıklar bu sayımın dışındadır.

```sh
python tasarim/arazi.py
node --test test/yaris.cjs
python tasarim/paket.py /tmp/kar-izi.zip
```

Giriş afişi bu oyun için üretilmiştir. Kayakçı, çevre, pist ve dağ ufukları oyun içinde Canvas ile çizilir. Yazı tipi lisansları `varlik/` klasöründedir.
