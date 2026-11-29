# Starlit Games

On dört Türkçe tarayıcı oyunu. Oyun salonunda bir kapağa tıklayarak oyunu açabilir, arama kutusu ya da tür düğmeleriyle seçim yapabilirsin.

| Oyun | Nasıl oynanır? |
| --- | --- |
| [Turboverse Grand Prix](oyun/turboverse-grand-prix/play/index.html) | Kartını seç, virajlarda turbo kazan ve dört etaplı kupalarda yarış. [Oyun kılavuzu](oyun/turboverse-grand-prix/README.md) |
| [Bulut Madeni](oyun/bulut-madeni/index.html) | Uçan adalarda maden çıkar ve ekipmanını geliştir. Altı 3B gök bölgesinde 60 seviye ilerle. |
| [Yıldız Fabrikası](oyun/yildiz-fabrikasi/index.html) | Yörüngede üretim hatları kur, siparişleri tamamla ve üretimi otomatikleştir. 40 seviye boyunca fabrikanı büyüt. |
| [Gece Panayırı](oyun/gece-panayiri/index.html) | Paletleri kullanarak fenerleri ve dönme dolabı yak, üç toplu finale ulaş. Klasik veya 90 saniyelik modda oynanır. [Masa rehberi](oyun/gece-panayiri/README.md) |
| [Yağmur Bahçesi](oyun/yagmur-bahcesi/index.html) | 3B botanik bahçelerinde kanalları döndürerek yağmur suyunu bitkilere ulaştır. On iki bölümde bahçeleri canlandır. |
| [Kuzey / Sıfır](oyun/kuzey-sifir/index.html) | Hover aracıyla buz uydusunu keşfet, dört enerji çekirdeğini topla ve fırtına bastırmadan tahliye noktasına ulaş. Klavye ve dokunmatik kontrolleri destekler. |
| [Dip Atlası](oyun/dip-atlasi/index.html) | Denizaltıyla altı sahayı keşfet, istasyon bulmacalarını çöz ve kayıp seferin kayıtlarını limana getir. [Seyir rehberi](oyun/dip-atlasi/README.md) |
| [Afterlight: The Last Haven](oyun/afterlight/index.html) | Açık dünyada erzak topla, kamp kur, hayatta kalanları bir araya getir ve sürülere karşı savun. Masaüstünde klavye ve fareyle oynanır. |
| [Echo Station](oyun/echo-station/index.html) | Terk edilmiş araştırma istasyonunda gücü geri getir ve tahliye mekiğine ulaş. Masaüstünde klavye ve fareyle oynanır. |
| [Kıvılcım Ekspresi](oyun/kivilcim-ekspresi/index.html) | Üç rayda bariyerlerden kaç, kristalleri topla ve 60 saniyede son durağa ulaş. |
| [Çatı Postası](oyun/cati-postasi/index.html) | Karganın mektubu hamle hakkı bitmeden teslim etmesi için çatılar arasında bir rota bul. |
| [Kayıp Frekans](oyun/kayip-frekans/index.html) | Radyonun frekans ve genliğini ayarlayarak hedef dalgayı yakala. |
| [Vapur İskelesi](oyun/vapur-iskelesi/index.html) | Gelen vapurları işaretlerine göre doğru iskeleye yönlendir. |
| [Evergreen Valley](oyun/evergreen-valley/index.html) | Vadideki çiftliğini birinci şahıs gözünden işlet. Tohum ek, mahsulünü sula ve hasadını pazarda sat. |

## Oyna

[Oyunları ZIP olarak indir](https://github.com/hfatih/starlit-games/archive/refs/heads/main.zip). Dosyaları bir klasöre çıkar, klasörde `python3 -m http.server 8000` komutunu çalıştır ve tarayıcıda `http://localhost:8000` adresini aç. Oyun rehberleri [Kuzey / Sıfır](oyun/kuzey-sifir/README.md), [Afterlight](oyun/afterlight/README.md), [Echo Station](oyun/echo-station/README.md) ve [Evergreen Valley](oyun/evergreen-valley/README.md).

GitHub Pages üzerinde yayımlamak için [Pages ayarlarında](https://github.com/hfatih/starlit-games/settings/pages) **Deploy from a branch** seçeneğini, ardından **main** dalını ve **/(root)** klasörünü seç.

## Geliştirme

Portal `index.html`, `portal.js` ve `portal.css` dosyalarını kullanır. Her oyunun kodu `oyun/` altında kendi klasöründedir. Kapaklar `kapak/` dizininde WebP olarak saklanır. Site, kök dizinden sunulan statik dosyalarla çalışır.

Sonraki sürümlerin hedeflerini ve deneme ölçütlerini [geliştirme planında](ROADMAP.md) bulabilirsin.
