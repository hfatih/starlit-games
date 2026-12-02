'use strict';

const YelPosta = [
  {
    name: 'Zeytin Yalıları',
    description:
      'Kireç badanalı evlerin altındaki iskeleye zeytin küfeleri iner. Öğleden sonra bütün koy değirmen taşı gibi ılık kokar.',
    ports: ['Çatal Dal', 'Küfeli', 'Taş Avlu', 'Mor İncir', 'İğde Burnu'],
    jobs: [
      {
        title: 'Mor ipli dal',
        recipient: 'Bahçıvan Naciye',
        subject: 'Badem ağacındaki aşı',
        letter:
          'Naciye abla, mor ip bağladığımız dalda üç badem saydım. Geçen yıl bana verdiğin çakıyı bu kez ben biledim. Döndüğünde ilk bademi ikimiz bölüşelim.',
      },
      {
        title: 'Beşinci sardalya',
        recipient: 'Balıkçı Emin',
        subject: 'Pazar yemeği',
        letter:
          'Emin, tavaya dört sardalya sığıyor diye sofraya dört kişi oturacak sanma. Küçük kızın taburesini onardım, beşinci balığı da ben çeviririm.',
      },
      {
        title: 'Milin sesi',
        recipient: 'Değirmenci Suna',
        subject: 'Yeni değirmen mili',
        letter:
          'Suna, döktüğün mil yatağı tam oturdu. Taş bu sabah bir kez bile ötmedi. İlk sıkımın yeşil şişesi pencerenin önünde seni bekliyor.',
      },
      {
        title: 'Sarı önlük',
        recipient: 'Aşçı Vefa',
        subject: 'Hasat sofrası',
        letter:
          'Vefa usta, geçen hasatta önlüğünde kalan safran lekesini çıkaramadım. Üstüne iki küçük yaprak işledim. Cumartesi sofrayı o önlükle kurar mısın?',
      },
    ],
  },
  {
    name: 'Ayna Tuzlası',
    description:
      'Sığ havuzlar rüzgâr dinince göğü tutar. Tuz işçileri dönüş yolunu beyaz yığınların tepesine sapladıkları renkli küreklerden bulur.',
    ports: ['Kırık Ayna', 'Kızıl Kürek', 'Çifte Havuz', 'Sedef Seti', 'Ak Elek'],
    jobs: [
      {
        title: 'Mavi çizik',
        recipient: 'Ustabaşı Remzi',
        subject: 'Ölçü direği',
        letter:
          'Remzi amca, su direğindeki mavi çizik bu sabah sandalımın bordasıyla aynı hizadaydı. Beni o çentiğe kadar kucakta taşıdığın yazı hatırladım.',
      },
      {
        title: 'Telli elek',
        recipient: 'Elekçi Elvan',
        subject: 'İnce gözlü elek',
        letter:
          'Elvan, ördüğün eleği bugün ilk kez kullandım. Avucuma elediğim tuz un kadar inceydi. Küçük bir kesesini ekmek yoğuracağın güne ayırdım.',
      },
      {
        title: 'Flamingo defteri',
        recipient: 'Öğretmen Gönül',
        subject: 'Havuzdaki sayım',
        letter:
          'Gönül öğretmenim, yeşil ayaklı ölçü direğinin çevresinde on iki flamingo vardı. Birini iki kez saymışım, defterdeki on üçün üstünü kendi kalemimle çizdim.',
      },
      {
        title: 'Gölgelik',
        recipient: 'Yelkenci Cem',
        subject: 'Eski keten yelken',
        letter:
          'Cem, yamalı yelkenin üç aileye öğle gölgesi oldu. Senin diktiğin kırmızı köşe tam çaydanlığın üstünde duruyor. İlk bardağı sana sakladık.',
      },
    ],
  },
  {
    name: 'Kara Sütunlar',
    description:
      'Bazalt sütunlar kıyıda yan yana koyu renkli basamaklar oluşturur. Dalgaların sesi, oyuklara göre her rıhtımda başka türlü yankılanır.',
    ports: ['Kara Basamak', 'Tokmak', 'Yarıktaş', 'Kül Gözü', 'Saz Çatlağı'],
    jobs: [
      {
        title: 'Üç vuruş',
        recipient: 'Fenerci İnci',
        subject: 'Onarılan sis çanı',
        letter:
          'İnci, çanın çatlağını dün kapattık. Akşam üç kez çalarsan karşı kıyıdan dinleyeceğim. Üçünü de duyarsam pencereme yeşil fener asarım.',
      },
      {
        title: 'Kırık fincan',
        recipient: 'Çömlekçi Rıza',
        subject: 'Kulpun ölçüsü',
        letter:
          'Rıza, çizdiğin iki kulptan başparmağımın izi küçük olana uydu. Fincanı ona göre yaparsan annemin her sabah tuttuğu yeri ben de tutacağım.',
      },
      {
        title: 'Bir basamak daha',
        recipient: 'Taşçı Umut',
        subject: 'İskele merdiveni',
        letter:
          'Umut, alçak su çekilince eklediğin son basamağı bugün ilk kez gördük. Dedem kimsenin koluna girmeden sandala indi. Sana bir kese ceviz yolluyor.',
      },
      {
        title: 'Oyukta bir ezgi',
        recipient: 'Kavalcı Leyla',
        subject: 'Yankı provası',
        letter:
          'Leyla, kıyıdaki küçük oyuk son notanı iki kez geri veriyor. Pazar günü ezginin sonunu orada biraz uzat. En arkaya oturan kardeşin sana eşlik edecek.',
      },
    ],
  },
  {
    name: 'Reçine Koyları',
    description:
      'Çam kökleri kayalardan denize doğru uzanır. Kalafatçıların ısıttığı reçine, akşam serinliğinde kıyıdaki evlere kadar kokar.',
    ports: ['Çam Gölü', 'Kozalak', 'Eğri Direk', 'Tahta Pabuç', 'Fıstık Dili'],
    jobs: [
      {
        title: 'Omurgadaki tarih',
        recipient: 'Tersaneci Duru',
        subject: 'Eski sandalın adı',
        letter:
          'Duru, omurganın altındaki boyayı kazıyınca babamın yazısını buldum. Sandalın adı Kiraz, son harfi denize bakıyor. Yeni tahtayı çakmadan önce sen de gör.',
      },
      {
        title: 'Kozalak terazi',
        recipient: 'Bakkal Fikret',
        subject: 'Dükkânın kefesi',
        letter:
          'Fikret amca, dükkân terazisinin minyatürünü iki kozalakla yaptım. Şimdilik yalnız fındık tartıyor. Cumartesi senin pirinç kefenin yanına koyabilir miyim?',
      },
      {
        title: 'Kuş penceresi',
        recipient: 'Marangoz Esma',
        subject: 'Çatı arasındaki yuva',
        letter:
          'Esma, çatıdaki parmak kadar pencereyi açık bıraktığın iyi olmuş. Sabah martının gölgesi geçince içerden üç kırlangıç başını uzattı.',
      },
      {
        title: 'Yedek kürek',
        recipient: 'Feribotçu Batu',
        subject: 'Kırmızı sap',
        letter:
          'Batu, küreğin sapını kırmızıya boyadım, döşeme tahtasının altında hemen seçersin. Boyu yine çocukken ikimizin birden tutabildiği kadar uzun.',
      },
    ],
  },
  {
    name: 'Aşı Boyası',
    description:
      'Eski lav akıntısının üstüne hardal renkli evler kurulmuş. Yağmurdan sonra yamaçtan akan toprak, küçük koyları bir süre bakıra boyar.',
    ports: ['Bakır Oluk', 'Sarı Kemer', 'Kızıl Tarak', 'Kiremit', 'Ilık Pınar'],
    jobs: [
      {
        title: 'Üçüncü kiremit',
        recipient: 'Kiremitçi Asım',
        subject: 'Fırının ilk sırası',
        letter:
          'Asım, üçüncü kiremidin altında kedinin patisi kalmış. Çatıyı dizerken onu kapının üstüne koy. Eve gelen herkes kimin önce taşındığını bilsin.',
      },
      {
        title: 'Boyalı mendil',
        recipient: 'Boyacı Nehir',
        subject: 'Aşı boyasının tonu',
        letter:
          'Nehir, yolladığın toprakla ketenin bir ucunu boyadım. Kuruyunca iskeledeki paslı halkayla aynı renge döndü. Düğünde o mendili cebime koyacağım.',
      },
      {
        title: 'Kuyu serinliği',
        recipient: 'Hancı Melda',
        subject: 'Su testileri',
        letter:
          'Melda, testilerin boynuna sardığın keçeler bütün gün ıslak kaldı. Yokuşu çıkıp ilk yudumu içtiğimizde su hâlâ kuyudan yeni çekilmiş gibiydi.',
      },
      {
        title: 'Fırının sıcağı',
        recipient: 'Fırıncı Şakir',
        subject: 'Nar kabuklu tepsi',
        letter:
          'Şakir, közün sönmesine yakın tepsiyi içeri sür demiştin. Nar kabukları yanmadan kıvrıldı. Atölyede herkes şimdi senin kırmızı mürekkebinle yazıyor.',
      },
    ],
  },
  {
    name: 'Sis Kandilleri',
    description:
      'Sis inceyken fenerler su üstünde çift görünür. Açık gecelerde göğe yayılan yeşil ışık, karanlık pencerelere perde gibi asılır.',
    ports: ['Sis Çanı', 'Yeşil Fitil', 'Soluk İp', 'Gece Camı', 'Son Kandil'],
    jobs: [
      {
        title: 'Çift ışık',
        recipient: 'Gözcü Meryem',
        subject: 'İlk gece nöbeti',
        letter:
          'Meryem, iki fener gördüm diye telaşlanmıştım, meğer alttaki seninkinin sudaki yansımasıymış. Bu akşam deftere kendi elimle tek fener yazdım.',
      },
      {
        title: 'Eksik ilmek',
        recipient: 'Örgücü Selim',
        subject: 'Yeşil atkı',
        letter:
          'Selim, atkının tam ortasında bıraktığın küçük deliği buldum. Pencereden bakınca yeşil ışık o ilmeğin içinden de geçiyor. Sakın tamamlayayım deme.',
      },
      {
        title: 'Gece negatifi',
        recipient: 'Fotoğrafçı Ayla',
        subject: 'Çekim defteri',
        letter:
          'Ayla, cam levhayı üç nefes açık tuttuğumuzu defterden kontrol ettim. Fotoğrafta denizin üstüne uzanan çizgi bizim yelkenin ışığı. İlk kopya sende kalsın.',
      },
      {
        title: 'Eve bir sandal',
        recipient: 'Postacı Zehra',
        subject: 'Nöbet değişimi',
        letter:
          'Zehra, sen yıllarca bizim zarfları taşıdın, bugün bu zarfı senin adına kapattım. Çay iki bardak, sandal kıyıda bağlı. Eve dönerken bu kez dümeni ben tutacağım.',
      },
    ],
  },
];
