# Geçit Nakliyat

Toroslar’da üç hat boyunca dokuz farklı yük taşıdığın Türkçe kamyon sürüş oyunu. Çam Yolu kuru ve sakindir. Kızıl Vadi’de yan rüzgâr, Kar Geçidi’nde düşük tutuş sürüşünü etkiler.

[Çevrimdışı paketi indir](https://github.com/hfatih/starlit-games/raw/refs/heads/main/indir/gecit-nakliyat.zip). ZIP’in tamamını bir klasöre çıkar ve içindeki `index.html` dosyasını aç. Çizimler, özgün radyo müziği ve yazı tipleri pakete dahildir.

## İlk sefer

**İlk sefere çık** düğmesi sevk belgesini açar. Yük için bir sabitleme yöntemi seç ve motoru çalıştır. Altın renkli yol mühürlerini kamyonun ortasına al, çukurları kenarından geç. Depo tabelasına vardığında frenle ve dur. Her hattın ilk seferi baştan açıktır. Aynı hattaki sonraki sefer, bir öncekini bitirince açılır.

| Kumanda | İşlev |
| --- | --- |
| W veya yukarı ok | Gaz |
| S, aşağı ok veya boşluk | Fren |
| A / D ya da sol / sağ ok | Direksiyon |
| E | Düşük vites ve motor freni. Gazı bırakınca frenleri ısıtmadan yavaşlarsın. |
| P veya Esc | Duraklat ve seferi kaydet |

Dokunmatik ekranda direksiyon ve pedal düğmelerine aynı anda basabilirsin. Radyo ve motor sesi üst menüdeki ses düğmesiyle açılır.

## Teslimat ve garaj

Yükü ulaştırmak, en az %85 bütünlüğü korumak ve bütün yol mühürlerini toplamak ayrı ayrı bir yıldız getirir. Her yeni yıldız bir servis puanıdır. Garajdaki amortisör, fren soğutması ve yol lastiği ikişer kademe geliştirilir. En iyi süren, teslimat yıldızların ve yarım kalan seferin tarayıcında saklanır.

## Kaynak

`surus.js` sabit zaman adımlı sürüşü, seferleri ve kayıt biçimini içerir. `manzara.js` yolu kamera perspektifinde çizer. `oyun.js` kumandaları, sesleri ve sefer merkezini yönetir. Sistemi doğrulamak için oyun klasöründe `node test/seferler.cjs` çalıştır. Test, dokuz seferi üç sabitleme seçeneğiyle bitirir ve her uçtan uca sürüşü ara kayıttan tekrarlayarak sonuçları karşılaştırır.

Çan Dönüşü radyosu oyun için bestelenip sentezlenmiştir. Archivo Black ve Barlow yazı tiplerinin lisansları `varlik/` klasöründedir.
