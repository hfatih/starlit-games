# Starlit Games

Dört Türkçe tarayıcı oyunu, dört çizimli kapak. Oyun salonunda bir kapağa tıklayarak oyunu açabilir, arama kutusu ya da tür düğmeleriyle seçim yapabilirsin.

| Oyun | Nasıl oynanır? |
| --- | --- |
| [Kıvılcım Ekspresi](oyun/kivilcim-ekspresi/index.html) | Üç rayda bariyerlerden kaç, kristalleri topla ve 60 saniyede son durağa ulaş. |
| [Çatı Postası](oyun/cati-postasi/index.html) | Karganın mektubu hamle hakkı bitmeden teslim etmesi için çatılar arasında bir rota bul. |
| [Kayıp Frekans](oyun/kayip-frekans/index.html) | Radyonun frekans ve genliğini ayarlayarak hedef dalgayı yakala. |
| [Vapur İskelesi](oyun/vapur-iskelesi/index.html) | Gelen vapurları işaretlerine göre doğru iskeleye yönlendir. |

## Oyna

[Oyunları ZIP olarak indir](https://github.com/hfatih/starlit-games/archive/refs/heads/main.zip). Dosyaları bir klasöre çıkar ve ana klasördeki `index.html` dosyasını aç.

GitHub Pages üzerinde yayımlamak için [Pages ayarlarında](https://github.com/hfatih/starlit-games/settings/pages) **Deploy from a branch** seçeneğini, ardından **main** dalını ve **/(root)** klasörünü seç.

## Geliştirme

Portal `index.html`, `portal.js` ve `portal.css` dosyalarını kullanır. Her oyunun kodu `oyun/` altında kendi klasöründedir. Kapaklar `kapak/` dizininde WebP olarak saklanır. Site, kök dizinden sunulan statik dosyalarla çalışır.

Sonraki sürümlerin hedeflerini ve deneme ölçütlerini [geliştirme planında](ROADMAP.md) bulabilirsin.
