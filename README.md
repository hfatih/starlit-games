# Starlit Games

Sekiz Türkçe tarayıcı oyunu. Oyun salonunda bir kapağa tıklayarak oyunu açabilir, arama kutusu ya da tür düğmeleriyle seçim yapabilirsin.

| Oyun | Nasıl oynanır? |
| --- | --- |
| [Dip Atlası](oyun/dip-atlasi/index.html) | Denizaltıyla altı sahayı keşfet, istasyon bulmacalarını çöz ve kayıp seferin kayıtlarını limana getir. [Seyir rehberi](oyun/dip-atlasi/README.md) |
| [Afterlight: The Last Haven](oyun/afterlight/index.html) | Açık dünyada erzak topla, kamp kur, hayatta kalanları bir araya getir ve sürülere karşı savun. Masaüstünde klavye ve fareyle oynanır. |
| [Echo Station](oyun/echo-station/index.html) | Terk edilmiş araştırma istasyonunda gücü geri getir ve tahliye mekiğine ulaş. Masaüstünde klavye ve fareyle oynanır. |
| [Kıvılcım Ekspresi](oyun/kivilcim-ekspresi/index.html) | Üç rayda bariyerlerden kaç, kristalleri topla ve 60 saniyede son durağa ulaş. |
| [Çatı Postası](oyun/cati-postasi/index.html) | Karganın mektubu hamle hakkı bitmeden teslim etmesi için çatılar arasında bir rota bul. |
| [Kayıp Frekans](oyun/kayip-frekans/index.html) | Radyonun frekans ve genliğini ayarlayarak hedef dalgayı yakala. |
| [Vapur İskelesi](oyun/vapur-iskelesi/index.html) | Gelen vapurları işaretlerine göre doğru iskeleye yönlendir. |
| [Evergreen Valley](oyun/evergreen-valley/index.html) | Vadideki çiftliğini birinci şahıs gözünden işlet. Tohum ek, mahsulünü sula ve hasadını pazarda sat. |

## Oyna

[Oyunları ZIP olarak indir](https://github.com/hfatih/starlit-games/archive/refs/heads/main.zip). Dosyaları bir klasöre çıkar ve ana klasördeki `index.html` dosyasını aç. 3B oyunların kontrolleri ve derleme komutları kendi rehberlerinde yer alır. [Afterlight](oyun/afterlight/README.md) · [Echo Station](oyun/echo-station/README.md) · [Evergreen Valley](oyun/evergreen-valley/README.md)

GitHub Pages üzerinde yayımlamak için [Pages ayarlarında](https://github.com/hfatih/starlit-games/settings/pages) **Deploy from a branch** seçeneğini, ardından **main** dalını ve **/(root)** klasörünü seç.

## Geliştirme

Portal `index.html`, `portal.js` ve `portal.css` dosyalarını kullanır. Her oyunun kodu `oyun/` altında kendi klasöründedir. Kapaklar `kapak/` dizininde WebP olarak saklanır. Site, kök dizinden sunulan statik dosyalarla çalışır.

Sonraki sürümlerin hedeflerini ve deneme ölçütlerini [geliştirme planında](ROADMAP.md) bulabilirsin.
