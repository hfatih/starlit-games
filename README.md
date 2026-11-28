# Starlit Games

On Türkçe tarayıcı oyunu, on çizimli kapak. Oyun salonunda bir kapağa tıklayarak oyunu açabilir, arama kutusu ya da tür düğmeleriyle seçim yapabilirsin.

| Oyun | Nasıl oynanır? |
| --- | --- |
| [Misket Atölyesi](oyun/misket-atolyesi/index.html) | Beş masada sekmeleri hesapla, düğmeleri etkinleştir ve en az atışla çanağa ulaş. |
| [Tempo Tamircisi](oyun/tempo-tamircisi/index.html) | Üç özgün parçayı ritmine göre çal ve vuruş serisini büyüt. |
| [Fener Dalgıcı](oyun/fener-dalgici/index.html) | Üç dalış noktasında incileri topla, hava kabarcıklarından yararlan ve yüzeye dön. |
| [Yörünge Rallisi](oyun/yorunge-rallisi/index.html) | Üç uzay pistinde ışıklı kapıları sırayla geç ve iki turda süre rekorunu kır. |
| [Prizma Bahçesi](oyun/prizma-bahcesi/index.html) | Beş optik bulmacada aynaları ve prizmaları döndürerek bütün çiçekleri açtır. |
| [Ay Serası](oyun/ay-serasi/index.html) | Üç serada ekin yetiştir, su ve enerjiyi yönet ve hasat hedefini yakala. |
| [Kıvılcım Ekspresi](oyun/kivilcim-ekspresi/index.html) | Üç rayda bariyerlerden kaç, kristalleri topla ve 60 saniyede son durağa ulaş. |
| [Çatı Postası](oyun/cati-postasi/index.html) | Karganın mektubu hamle hakkı bitmeden teslim etmesi için çatılar arasında bir rota bul. |
| [Kayıp Frekans](oyun/kayip-frekans/index.html) | Radyonun frekans ve genliğini ayarlayarak hedef dalgayı yakala. |
| [Vapur İskelesi](oyun/vapur-iskelesi/index.html) | Gelen vapurları işaretlerine göre doğru iskeleye yönlendir. |

## Oyna

[Oyunları ZIP olarak indir](https://github.com/hfatih/starlit-games/archive/refs/heads/main.zip). Dosyaları bir klasöre çıkar ve ana klasördeki `index.html` dosyasını aç.

GitHub Pages üzerinde yayımlamak için [Pages ayarlarında](https://github.com/hfatih/starlit-games/settings/pages) **Deploy from a branch** seçeneğini, ardından **main** dalını ve **/(root)** klasörünü seç.

## Geliştirme

Portal `index.html`, `portal.js` ve `portal.css` dosyalarını kullanır. Her oyunun kodu `oyun/` altında kendi klasöründedir. Kapaklar `kapak/` dizininde WebP olarak saklanır. Site, kök dizinden sunulan statik dosyalarla çalışır.

Altı yeni oyun klavye ve dokunmatik ekranla oynanabilir. Rekorlar tarayıcı izin verdiğinde cihazda saklanır.

Sonraki sürümlerin hedeflerini ve deneme ölçütlerini [geliştirme planında](ROADMAP.md) bulabilirsin.
