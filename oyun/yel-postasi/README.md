# Yel Postası

Kızıl yelkenli bir posta teknesiyle altı takımadada 24 sefer yapıyorsun. Hedef, manifestodaki iskelelere mektupları en az vardiyada ulaştırmak. Sığ bir geçidi kullanabilmen, oraya vardığında suyun ne kadar yüksek olacağına bağlı.

[Çevrimdışı oyunu indir](https://github.com/hfatih/starlit-games/raw/refs/heads/main/indir/yel-postasi.zip). ZIP’ten çıkardığın `index.html` dosyasını tarayıcıda aç. Afiş, bütün haritalar, sesler ve yazı tipleri paketin içinde.

## İlk sefer

1. **İlk sefere çık** düğmesini seç ve posta emrini oku. Numaralı kırmızı işaretler teslimat iskeleleridir. Manifestoda dönüş isteniyorsa son teslimattan sonra **E** işaretli başlangıç iskelesine uğra.
2. Yeşil kenarlı bir komşu alana dokun. Alandaki küçük sayı yolculuğun kaç vardiya süreceğini gösterir. Rüzgâr arkadan estiğinde daha hızlı ilerlersin. Bazı geçitlerde akıntı da yolculuk süresini değiştirir.
3. Dalgalı tarama sığlığı gösterir. Oraya girebilmek için varışta en az 64 cm su gerekir. **Demirle** bir vardiya geçirir. **Tahmin** sonraki altı vardiyanın rüzgârını ve gelgitini gösterir.
4. **Rota çiz** ile doğrudan teslimatı ve şişeye uğrayan yolu karşılaştır. Altın pul, seferi en kısa sürede bitirince kazanılır. Gümüş ve bronz pullar daha uzun rotaları da kayda geçirir.

| Kumanda | Hareket |
| --- | --- |
| Q / E | Kuzeybatı / kuzeydoğu |
| A / D veya sol / sağ ok | Batı / doğu |
| Z / X | Güneybatı / güneydoğu |
| Boşluk | Bir vardiya demirle |
| Backspace | Son hamleyi geri al |
| Esc | Açık pencereyi kapat veya mola ver |

## Pul albümü

Posta hattını sırayla açabilir ya da sefer defterinden bir takımada seçip serbest sefere çıkabilirsin. Günün seferi İstanbul saatine göre değişir. Her modun en iyi kaydı ayrı saklanır.

Bir sefer bitince teslim ettiğin mektubu okuyabilir, gemi jurnalinden bir hamle seçip yolculuğu yeniden izleyebilir veya izlediğin rotayı 1400 × 1060 piksellik bir kartpostal olarak indirebilirsin. Şişeyi toplayıp işi bitirdiğinde şişedeki not da albümüne eklenir. Taslaklar ve albüm oynadığın tarayıcıda saklanır.

## Kaynak ve üretim

`deniz.js` komşu alanlar, akıntı ve gelgit kurallarını içerir. `sefer.js` görev ilerlemesini ve birden fazla teslimat için rota aramasını yürütür. `atolye/derle.cjs` aynı hareket kurallarıyla ters yönde en kısa yolları hesaplar ve kıyıların değişkenliğine göre iskandil örnekleri dağıtır. `atlas/` altındaki 24 dosya hem rota cetvelinin hem de harita çiziminin kullandığı veriyi içerir.

```sh
node atolye/derle.cjs
node --test test/sefer.cjs
python atolye/paket.py /tmp/yel-postasi.zip
```

150.000 satırlık kaynak sayımı oyun, HTML, CSS, üretim araçları ve üretilen atlası kapsar. Testler, rehber, lisanslar ve ikili görseller ayrı tutulur. Yazı tipi lisansları `varlik/` içindedir.
