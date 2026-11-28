# Afterlight test raporu

## Tamamlanan kapsam

- 12 bölgeli tohumlu arazi, parça akışı, keşifle açılan harita, işaretler, gündüz ve gece, sekiz hava durumu.
- Birinci şahıs hareket, etkileşim, ağırlık sınırlı envanter, donanım, sağlık ve enfeksiyon, üretim ve teknoloji ağacı.
- 12 enfekte türü, görüş ve ses algısı, engeller çevresinde yerel rota arama, yakın dövüş, ateşli silahlar, fiziksel oklar ve sürü saldırıları.
- Üç boyutlu inşa, destek ve çakışma kontrolü, açılır kapılar, depolama, onarım, yükseltme, elektrik ve tarım.
- Yedi karşılaşılabilir kişi, görevlendirilebilir 10 kamp işi, stok tüketimi ve üretim, üç ticaret noktası, beş sürülebilir araç.
- İsteğe bağlı beş görev, tekrarlanabilir radyo tedarik çağrıları, doğal sürü saldırıları ve hikâye sonrası açık dünya.
- Birden çok IndexedDB yuvası, kayıt doğrulaması, bir önceki geçerli kayıt, JSON içe ve dışa aktarma.

## Doğrulama

Testler masaüstü Chromium ve SwiftShader ile yerel sunucuda gerçekleştirildi. Üretim paketi, ağ erişimi yerel sunucuyla sınırlıyken Starlit Games ekranından açıldı. Simülasyon süreleri kapsamlı testlerde kontrollü olarak ilerletildi.

| Kontrol | Sonuç |
| --- | --- |
| Starlit Games araması, Korku filtresi, Vite üretim paketi | Geçti |
| Dünya adı ve tohumu, fare kilidi, WASD, fare bakışı, eğilme, zıplama, kapı çarpışması | Geçti |
| Kutu arama, malzeme aktarımı, envanterden yiyecek ve su kullanma, ilk görev, harita işareti | Geçti |
| Görüş ve gürültüyle takip, temas hasarı, yakın dövüş, tabanca, yay ve doldurma | Geçti |
| Tarif üretimi, maliyet, inşa önizlemesi, çakışma reddi, yapı içine girme, onarım ve depo | Geçti |
| Araç hareketi, yakıt tüketimi, far ve araçtan inme | Geçti |
| Kampa katılma, görev atama, vardiya üretimi, ekim, sulama ve hasat | Geçti |
| On iki bölgenin kimliği, parça boşaltma, farklı tohumlar, hava geçişi ve gece ışığı | Geçti |
| Görev zinciri, sürü uyarısı, doğal gece saldırısı, hikâye sonrası oyun | Geçti |
| Elle kayıt, yenilemeden sonra devam, iki yuva, yapı ve araç verileri, JSON içe aktarma | Geçti |
| Bozuk JSON reddi, geçersiz ana kayıttan yedekle kurtarma, ölüm ve yeniden doğma | Geçti |

## Sınırlar ve performans

- Çatışma, yerel rota arama ve ortak rig üzerine kurulu prosedürel modeller kullanır. Her enfekte türünün her varyantı, her silah ve her araç ayrı ayrı tarayıcı testinden geçirilmedi.
- NPC’ler görev konumları çevresinde hareket eder. Görev üretimi vardiya hesabıyla çalışır. Kişisel diyalog dalları, NPC ekipman yönetimi, uzun eskort görevleri ve hayvancılık bu sürümün kapsamı dışındadır.
- Yeraltı alanı tek katlıdır. Şehirde örnek bir çatı rotası bulunur. Tarım mevsim yerine su ve büyüme süresine göre işler. Kar parçacıkları görünür, kar birikimi simüle edilmez.
- Tek oyunculu sürümdür. Ağ üzerinden çok oyunculu oyun ve harici GLTF modelleri eklenmedi.
- Chromium’da bilinen kritik çalışma hatası kalmadı. Dosya URL’lerinde fare kilidi ve IndexedDB davranışı tarayıcıya göre değişebilir. Yerel HTTP çalıştırma akışı doğrulandı. Firefox ve Edge’de ayrı deneme yapılmadı.
- Üretim JavaScript’i yaklaşık 655 kB, gzip ile 187 kB. Yazılımsal WebGL’de 800 × 520 çözünürlükte ve düşük grafik ayarında 25 parça yüklendi. Başlangıç geçişinden sonraki son üç örnek 34, 27 ve 21 FPS gösterdi. Fiziksel GPU üzerinde sürdürülebilir kare hızı ölçülmedi.
