export const seasons = [
  ['spring', 'İlkbahar'], ['summer', 'Yaz'], ['autumn', 'Sonbahar'], ['winter', 'Kış'],
]
const seasonGroups = { a: [0,1,2,3], p: [0], s: [1], f: [2], ps: [0,1], pf: [0,2], sf: [1,2], fw: [2,3], u: [0,1,2] }
const cropRows = [
  // id, name, days, seasonal group, water, soil, nutrient demand, market value, seed cost, appearance
  ['wheat','Buğday',2,'u',35,'tınlı',1,9,4,'#e4bc56','grain'],
  ['corn','Mısır',4,'sf',56,'tınlı',2,24,10,'#efc62c','stalk'],
  ['barley','Arpa',2,'pf',28,'kumlu',1,10,4,'#d9ab50','grain'],
  ['rice','Pirinç',4,'s',80,'killi',2,33,13,'#a7bf64','grain'],
  ['potato','Patates',3,'pf',42,'kumlu',1,16,7,'#be8e54','root'],
  ['tomato','Domates',3,'ps',48,'tınlı',2,21,8,'#d95539','fruit'],
  ['carrot','Havuç',2,'pf',35,'kumlu',1,12,5,'#e98b31','root'],
  ['onion','Soğan',2,'ps',33,'kumlu',1,13,6,'#c99761','root'],
  ['garlic','Sarımsak',3,'fw',37,'tınlı',1,21,9,'#eee1bc','root'],
  ['lettuce','Marul',1,'pf',43,'tınlı',1,7,3,'#8fb744','leaf'],
  ['cabbage','Lahana',3,'pf',48,'killi',2,20,9,'#91b96a','leaf'],
  ['pumpkin','Balkabağı',5,'sf',62,'tınlı',3,41,16,'#ec8a31','fruit'],
  ['strawberry','Çilek',3,'ps',44,'kumlu',2,22,9,'#d8484d','berry'],
  ['blueberry','Yaban mersini',4,'s',53,'tınlı',2,33,12,'#6466aa','berry'],
  ['raspberry','Ahududu',3,'sf',47,'kumlu',2,26,10,'#c24a71','berry'],
  ['grape','Üzüm',5,'sf',32,'kumlu',2,36,14,'#765687','berry'],
  ['apple','Elma',6,'pf',38,'tınlı',2,42,16,'#c85446','tree'],
  ['pear','Armut',6,'pf',39,'tınlı',2,44,17,'#b4b958','tree'],
  ['peach','Şeftali',6,'ps',43,'kumlu',2,46,19,'#df9070','tree'],
  ['cherry','Kiraz',5,'ps',41,'tınlı',2,41,17,'#bd4943','tree'],
  ['watermelon','Karpuz',5,'s',67,'kumlu',3,44,17,'#66a75e','fruit'],
  ['melon','Kavun',4,'s',60,'kumlu',2,36,14,'#d3ad52','fruit'],
  ['sunflower','Ayçiçeği',4,'sf',35,'tınlı',2,27,10,'#ebbd35','flower'],
  ['cotton','Pamuk',5,'s',45,'killi',2,39,15,'#ebe5cd','flower'],
  ['soy','Soya',3,'ps',42,'tınlı',1,20,8,'#aeb46a','bean'],
  ['beet','Şeker pancarı',3,'pf',49,'killi',2,21,8,'#c08a87','root'],
  ['pepper','Biber',3,'s',49,'tınlı',2,27,10,'#d35939','fruit'],
  ['eggplant','Patlıcan',4,'s',53,'tınlı',2,34,14,'#875477','fruit'],
  ['broccoli','Brokoli',3,'pf',46,'killi',2,23,9,'#658f49','leaf'],
  ['coffee','Kahve',6,'s',57,'tınlı',3,58,24,'#a65338','berry'],
  ['kale','Kara lahana',2,'fw',36,'killi',1,15,6,'#5d8c59','leaf'],
  ['pea','Bezelye',2,'p',37,'tınlı',1,14,5,'#7aa652','bean'],
  ['rye','Çavdar',3,'fw',30,'kumlu',1,18,7,'#bca05c','grain'],
  ['mint','Nane',2,'u',42,'tınlı',1,13,6,'#70a668','leaf'],
  ['mushroom','İstiridye mantarı',3,'a',70,'tınlı',2,28,12,'#d6bfa2','leaf'],
]
const crops = Object.fromEntries(cropRows.map(([id,name,days,group,water,soil,nutrients,base,seedPrice,color,shape]) =>
  [id,{id,name,days,water,soil,nutrients,seasons:seasonGroups[group].map(i=>seasons[i][0]),base,seedPrice,color,shape}]))

const animalRows = [
  ['chicken','Tavuk',55,'egg',1,'#cc9346'], ['duck','Ördek',80,'duck_egg',1,'#518275'],
  ['goose','Kaz',105,'feather',2,'#e6dfc6'], ['cow','İnek',300,'milk',1,'#d9c6a4'],
  ['goat','Keçi',150,'goat_milk',1,'#b9a28a'], ['sheep','Koyun',180,'wool',2,'#e0d9bc'],
  ['pig','Domuz',240,'truffle',3,'#d69d85'], ['horse','At',340,'manure',1,'#9b6744'],
  ['rabbit','Tavşan',95,'fiber',2,'#b5a595'], ['bee','Arı kovanı',165,'honey',2,'#e9bc3a'],
]
const animals = Object.fromEntries(animalRows.map(([id,name,cost,produce,days,color])=>[id,{id,name,cost,produce,days,color}]))
const cropsItems = cropRows.flatMap(([id,name])=>[
  [id,{id,name,category:'Ürün',base:crops[id].base,weight:1,description: name+' hasadı. Mevsim ve talep satış fiyatını etkiler.'}],
  ['seed_'+id,{id:'seed_'+id,name:name+' tohumu',category:'Tohum',base:crops[id].seedPrice,weight:.1,buyable:true,description:crops[id].days+' günde olgunlaşır. Uygun toprak: '+crops[id].soil+'.'}],
])
const goods = [
  ['wood','Kereste',5,'Malzeme',1.2,1],['stone','Taş',5,'Malzeme',1.5,1],['ore','Demir cevheri',14,'Malzeme',1.8,0],
  ['feed','Hayvan yemi',4,'Malzeme',.6,1],['fertilizer','Gübre',6,'Malzeme',.5,1],
  ['egg','Yumurta',9,'Hayvansal',.3,0],['duck_egg','Ördek yumurtası',13,'Hayvansal',.3,0],
  ['feather','Kaz tüyü',27,'Hayvansal',.2,0],['milk','Süt',23,'Hayvansal',1,0],
  ['goat_milk','Keçi sütü',19,'Hayvansal',1,0],['wool','Yün',36,'Hayvansal',.8,0],
  ['truffle','Trüf mantarı',52,'Hayvansal',.3,0],['manure','Ahır gübresi',15,'Hayvansal',1,0],
  ['fiber','Angora lifi',29,'Hayvansal',.2,0],['honey','Bal',34,'Hayvansal',.5,0],
  ['flour','Un',25,'Mamül',.8,0],['bread','Köy ekmeği',45,'Mamül',.6,0],['cheese','Peynir',78,'Mamül',.7,0],
  ['yogurt','Yoğurt',37,'Mamül',.7,0],['juice','Üzüm suyu',93,'Mamül',.8,0],
  ['malt','Arpa şırası',38,'Mamül',.8,0],['jam','Çilek reçeli',62,'Mamül',.5,0],
  ['cloth','Kumaş',87,'Mamül',.5,0],['shirt','Dokuma gömlek',116,'Mamül',.5,0],['oil','Ayçiçek yağı',72,'Mamül',.7,0],
  ['preserves','Domates konservesi',58,'Mamül',.8,0],['fuel','Biyoyakıt',45,'Mamül',1,0],
  ['chair','Ahşap sandalye',42,'Mamül',3,0],['perch','Levrek',16,'Balık',.7,0],
  ['trout','Alabalık',25,'Balık',.9,0],['carp','Sazan',19,'Balık',1.1,0],['char','Göl alası',55,'Balık',1.2,0],
  ['relic','Eski değirmen jetonu',85,'Buluntu',.1,0],
]
const items = Object.fromEntries([...cropsItems,...goods.map(([id,name,base,category,weight,buyable])=>[id,{id,name,base,category,weight,buyable:!!buyable,description:name+' · '+category}])])
for (const item of Object.values(items)) item.buyable ??= false
const buildingRows = [
  ['coop','Kümes',90,6,1,'Hayvan kapasitesini dört artırır.'],
  ['barn','Ahır',180,10,4,'Sekiz hayvana daha yer açar.'],
  ['warehouse','Depo',130,10,2,'Depo arayüzünde eşya saklar. Her depo 150 kg taşır.'],
  ['greenhouse','Sera',230,10,6,'Yanındaki beş metre içinde bitkileri her mevsim korur.'],
  ['irrigation','Sulama kulesi',125,4,6,'Yedi metre içindeki toprağa sürekli su verir.','irrigation'],
  ['mill','Un değirmeni',130,7,5,'Un öğütmeyi hızlandırır ve üretim kapasitesini artırır.'],
  ['bakery','Fırın',175,6,8,'Ekmek pişirmeyi hızlandırır ve üretim kapasitesini artırır.'],
  ['dairy','Mandıra',235,12,6,'Peynir ve yoğurt üretimine erişim verir.'],
  ['winery','Şırahane',210,12,4,'Üzüm suyunu ve arpa şırasını üretir.'],
  ['preserver','Konserve atölyesi',170,8,4,'Reçel ve konserve hazırlar.'],
  ['textile','Dokuma atölyesi',230,16,4,'Yün, kumaş ve kıyafet üretim zincirini açar.'],
  ['press','Yağ presi',190,8,6,'Ayçiçeğini yağa, yağı biyoyakıta dönüştürür.'],
  ['workshop','Marangozhane',170,12,3,'Keresteden mobilya yapar.'],
  ['fishpond','Balık havuzu',170,6,8,'Yem ve sazandan ticari balık yetiştirir.','aquaculture'],
  ['field','Yeni tarla',95,5,1,'Yanyana dört ekilebilir parsel açar.'],
  ['composter','Kompost alanı',85,5,1,'Gübreyi daha hızlı üretir.'],
]
const buildings = Object.fromEntries(buildingRows.map(([id,name,cost,wood,stone,description,requires])=>[id,{id,name,cost,materials:{wood,stone},description,requires}]))
const researchRows = [
  ['soil','Toprak bilimi',65,'Doğru toprak ve dengeli besleme ürün kalitesini yükseltir.'],
  ['irrigation','Otomatik sulama',115,'Otomatik sulama kulelerinin yapımını açar.','soil'],
  ['botany','Seçme tohumlar',150,'Büyüme hızı %15 artar.','soil'],
  ['husbandry','Hayvan genetiği',110,'Yetişkin hayvanları eşleştirerek yavru alırsın.'],
  ['nutrition','Besleme bilimi',130,'Yem, hayvanların ihtiyaçlarını daha uzun süre karşılar.','husbandry'],
  ['logistics','Ticari ağ',160,'Satış getirisi %12, taşıma kapasitesi 40 kg artar.'],
  ['engineering','Makine ustalığı',190,'Traktör bakımını ucuzlatır ve sahada daha geniş bir alanı işler.'],
  ['aquaculture','Su ürünleri',100,'Balık havuzu kurma ve balık üretme tarifini açar.'],
  ['organics','Organik tarım',145,'Gübre uygulaması toprağı daha çok besler.','soil'],
]
const research = Object.fromEntries(researchRows.map(([id,name,cost,description,requires])=>[id,{id,name,cost,description,requires:requires||null}]))
const recipeRows = [
  ['flour','Buğday öğüt', {wheat:2}, {flour:1},75,null,'mill'],
  ['bread','Köy ekmeği pişir',{flour:1},{bread:1},100,null,'bakery'],
  ['feed','Yem karıştır',{wheat:1},{feed:3},45,null],
  ['compost','Kompost hazırla',{manure:1},{fertilizer:4},65,null,'composter'],
  ['cheese','Peynir mayala',{milk:2},{cheese:1},200,'dairy'],['yogurt','Yoğurt mayala',{goat_milk:1},{yogurt:1},110,'dairy'],
  ['juice','Üzüm sık',{grape:2},{juice:1},140,'winery'],['malt','Arpa şırası hazırla',{barley:2},{malt:1},100,'winery'],
  ['jam','Reçel kaynat',{strawberry:2},{jam:1},110,'preserver'],['preserves','Konserve hazırla',{tomato:2},{preserves:1},120,'preserver'],
  ['cloth','Kumaş doku',{wool:2},{cloth:1},140,'textile'],['shirt','Gömlek dik',{cloth:1},{shirt:1},130,'textile'],
  ['oil','Yağ sık',{sunflower:2},{oil:1},120,'press'],['fuel','Biyoyakıt hazırla',{oil:1},{fuel:2},100,'press'],
  ['chair','Sandalye yap',{wood:4},{chair:1},100,'workshop'],['fishpond','Sazan yetiştir',{carp:1,feed:3},{carp:4},860,'fishpond'],
]
const recipes = Object.fromEntries(recipeRows.map(([id,name,input,output,time,facility,boost])=>[id,{id,name,input,output,time,facility,boost}]))
const npcRows = [
  ['leyla','Leyla','Pazar esnafı','strawberry','Gün açarken tezgâhları kurarız. Bugün ilk neyi satacaksın?',12,-18,18,-27,'#c79450'],
  ['cem','Cem','Değirmenci','bread','Rüzgâr iyi esiyor. İki demet buğdayı değirmene getir, un yapalım.',-11,-19,-17,-28,'#739c9c'],
  ['deniz','Deniz','Veteriner','milk','Hayvanların suyunu her gün tazele. Sağlıklı bir sürü sabır ister.',-18,12,-6,-26,'#aa7b70'],
  ['ipek','İpek','Ormancı','honey','Derede sis varsa sırt yolunu dene. Çamların dibinde eski izlere rastlarsın.',-29,19,3,-28,'#799865'],
  ['arda','Arda','Usta tamirci','ore','Pullukla çalışırken yakıt göstergesine bir göz at.',-9,14,8,-27,'#9a858b'],
]
const npcs = Object.fromEntries(npcRows.map(([id,name,role,likes,line,x,z,hx,hz,color])=>[id,{id,name,role,likes,line,x,z,hx,hz,color}]))
const vehicleRows = [
  ['tractor','Tarla traktörü',260,7.4,45,'cultivator','Dar parseller için çok amaçlı traktör.'],
  ['heavyTractor','Ağır traktör',540,8.2,75,'cultivator','Daha geniş bir alanda tarla ekipmanı çalıştırır.'],
  ['harvester','Biçerdöver',680,6.2,90,'harvester','Hasada hazır parselleri aynı geçişte biçer.'],
  ['seeder','Ekim makinesi',375,7.3,50,'seeder','Seçilen tohumu sürülmüş parsellere eker.'],
  ['waterTruck','Sulama aracı',395,7.8,65,'sprayer','Yakındaki parselleri bir seferde sular.'],
  ['pickup','Çiftlik pikabı',325,11,95,null,'Tarladan köye hızlı ürün taşır.'],
  ['truck','Dağıtım kamyonu',590,9.6,180,null,'Büyük teslimatlar için geniş yük kasası.'],
  ['forklift','Forklift',275,5,115,null,'İstiflenmiş malları kısa mesafede taşır.'],
]
const vehicles = Object.fromEntries(vehicleRows.map(([id,name,cost,speed,cargo,attachment,description])=>[id,{id,name,cost,speed,cargo,attachment,description}]))
export const catalog = {crops,animals,items,buildings,research,recipes,npcs,vehicles}
