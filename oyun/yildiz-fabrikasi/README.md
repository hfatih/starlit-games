# Yıldız Fabrikası

Yıldız Fabrikası, asteroit cevherinden başlayıp bir yörünge üretim tesisi kurduğun Türkçe bir tarayıcı oyunudur. Beş üretim hattı, altı araştırma, kırk sefer sözleşmesi ve üç aşamalı Sonsuz Fener projesi içerir. Kampanya sonrasında Serbest Pazar siparişleri ve tesis yükseltmeleri açık kalır.

## Oynanış

1. **Cevher topla** düğmesini veya **M** tuşunu kullan. İlk sözleşmeyi teslim ederek otomatik sondaj hattını aç.
2. Sözleşme ödülleriyle tesisleri kur, kademelerini yükselt ve yeni tarifleri aç. Kurulan hatlar hammadde buldukça saniyede bir kendi başlarına çalışır.
3. Otomatik hatları ayrı ayrı duraklatabilirsin. **Sözleşme stoğunu koru** seçeneği, sözleşmeye gereken malları otomatik üretimden ayırır.
4. Fazla üretimi **Pazar** sekmesinde sat veya **Araştırma** sekmesinde tarif ve kapasite iyileştirmelerinin kilidini aç.
5. Kırkıncı sözleşmeden sonra Sonsuz Fener'in üç aşamasını teslim et.

İlerleme tarayıcıya kaydedilir. Kapalı kaldığı sürenin ilk iki saatine kadar otomatik üretim, stok ve etkin hatlara göre bir sonraki açılışta işlenir. **Kayıt seçenekleri** bölümünden JSON yedeği indirilebilir veya yüklenebilir.

## Yerelde çalıştırma

Bu klasöre geçip bir HTTP sunucusu başlat:

```sh
python3 -m http.server 8000
```

Tarayıcıdan [localhost:8000](http://localhost:8000) adresini aç. Oyun statik HTML, CSS, JavaScript kullanır. Ağ kütüphaneleri ve derleme adımı gerekmez.

## Testler

Node.js 22 veya üzeriyle:

```sh
node test.mjs
```

Testler ilk sözleşmeyi, üretim ve stok korumasını, çevrimdışı süre sınırını, kayıt sürdürmeyi, pazar siparişlerini ve 40 sözleşmeyle üç proje aşamasının otomatik simülasyonunu kapsar.
