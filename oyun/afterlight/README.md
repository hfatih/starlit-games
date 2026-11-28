# Afterlight: The Last Haven

Söğüt Vadisi’nde erzak topla, kampını kur ve telsizden gelen çağrıları takip et. Beş hikâye görevi isteğe bağlıdır. Vadideki ticaret, tedarik, tarım ve sürü saldırıları hikâyeden sonra da sürer.

## Oyna

Starlit Games’in [ana sayfasındaki](../../index.html) **Korku** filtresinden Afterlight’ı aç. Oyun klasöründeki [index.html](index.html), hazır JavaScript paketini ve görselleri yerelden yükler. Masaüstü tarayıcı, WebGL 2, klavye ve fare gerekir. **Yeni Dünya** ile bir tohum gir ya da rastgele bir dünya aç.

Tarayıcı dosya adresinde IndexedDB veya fare kilidini kısıtlarsa depo kökünden yerel sunucu başlat ve [oyun sayfasını aç](http://localhost:8000/oyun/afterlight/).

```sh
python3 -m http.server 8000
```

## Kontroller

| Tuş | İşlev |
| --- | --- |
| WASD, fare | Hareket ve bakış |
| Shift, Ctrl, Boşluk | Koş, eğil, zıpla |
| E, F | Etkileşim, fener veya araç farı |
| Sol tık, sağ tık, R | Saldır, nişan al, silahı doldur |
| 1–6, tekerlek | Kısayoldan silah seç |
| I, Tab | Envanter ve donanım |
| G, H, Z | Seçili eşyayı bırak, sargı kullan, dürbün |
| C, B | Üretim ve inşa |
| İnşada R, Q, E | Döndür, ızgarayı değiştir, yerleştir |
| M, J, N | Harita, görev günlüğü, yerleşim |
| Araçta W/S, A/D, Boşluk, H, E | Gaz/geri, direksiyon, fren, korna, in |
| Esc | Duraklat |

Sığınakta acil durum kutusunu ara. **I** ile su ve yiyecek kullan. **J** sonraki görevi, **M** keşfedilen alanları gösterir. **B** ile bir parça seçip oyun alanına yerleştir. Bazı tarifler tezgâh veya araştırma gerektirir. **N** ile kamp stoklarını ve sakinlerin görevlerini yönetebilirsin.

## Geliştir ve derle

Node.js 20.19+ veya 22.12+ sürümüyle bu klasörde çalıştır.

```sh
npm install
npm run dev
npm run build
npm run preview
```

Vite, üretim için `dist/` dizinine statik `index.html`, `style.css`, `game.js` ve Three.js lisansını çıkarır. Bu dizini statik sunucuda sunabilirsin. `npm run portal`, aynı paketi bu klasördeki `game.js` dosyasına kopyalar. Kaynak değiştiğinde oyun salonuna eklenecek paketi bu komutla güncelle.

## Mimari

| Kaynak | Sorumluluk |
| --- | --- |
| `game.ts`, `player.ts` | Oyun döngüsü, fare kilidi, hareket, araçlar, etkileşim ve hayatta kalma |
| `world.ts`, `terrain.ts`, `terrain-worker.ts`, `locations.ts` | Tohumlu arazi, parçaların yüklenmesi, statik ve dinamik çarpışmalar, inşa |
| `climate.ts`, `audio.ts` | Gökyüzü, hava geçişleri, saat, parçacıklar ve prosedürel konumsal ses |
| `combat.ts` | Enfekte davranışları, yakın alan rota arama, sürüler, mermiler ve silah modelleri |
| `data.ts`, `inventory.ts`, `settlement.ts` | Eşya ve tarif verileri, envanter, kamp üretimi, tarım, görevler ve ticaret |
| `ui.ts`, `screens.ts` | HUD, ayarlar, kayıt yuvaları, harita ve oyun içi ekranlar |
| `state.ts`, `persistence.ts` | Dünya şeması, doğrulama, sürüm geçişi, veritabanı ve JSON aktarımı |

Arazi, 12 bölgeye yayılan yaklaşık 384 × 288 metrelik bir alanı 32 metrelik parçalar hâlinde üretir. Oyuncuya yakın parçalar hemen hazırlanır. Uzak parçaların geometrisi Web Worker’da hesaplanır. Parçalar görüş alanından çıkınca kaldırılır. Bitkiler ve yapı parçaları örneklenen geometrilerle çizilir. Çatışma parçacıkları ve mermiler havuzlardan kullanılır.

## Kayıtlar

Dünyalar ayrı IndexedDB yuvalarında saklanır. Oyun, değişikliklerden sonra ve düzenli aralıklarla kaydeder. Duraklatma menüsünde **Kaydet** ve **JSON Yedek** seçenekleri vardır. **Dünyalar** ekranı JSON dosyasını ayrı bir yuvaya aktarır. Kaydı başka bir tarayıcıya veya adrese taşımak için JSON kullan. Ayarlar LocalStorage’da tutulur.

Dünya tohumu araziyi yeniden üretir. Oyuncu, tedarik kasalarının kalan içeriği, yeni yapılar, yapı depoları, araçlar, tarım, kamp sakinleri ve görevler değişiklik olarak kaydedilir. Son geçerli kayıt ayrı bir yedek olarak saklanır. Geçersiz kayıt yüklenirken yedek denenir. JSON şema sürümü 2, sürüm 1 kayıtlarını yeni alanların varsayılanlarıyla açabilir. Kalıcı depolama kısıtlandığında kayıtlar sekme açık kaldığı sürece bellekte tutulur.

[Test sonuçları ve kapsam](QA.md) · [Three.js MIT lisansı](THREE-LICENSE.txt)
