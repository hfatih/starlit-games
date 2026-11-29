const itemSpecs = [
 ['rocket','Roket Küresi','◉','#ff896e','Öndeki pilota doğru pistin çizgisini izler.',4.0],
 ['wave','Şok Dalgası','◎','#82e8dc','Yakınındaki rakipleri dışarı iter.',0.7],
 ['turbo','Turbo Kapsülü','➤','#ffd071','Kısa süreli hız artışı verir.',2.4],
 ['mine','Yapışkan Mayın','✹','#fba268','Arkanda ilk temasta patlayan bir tuzak bırakır.',12],
 ['shield','Enerji Kalkanı','⬡','#77d5ff','Gelen bir saldırıyı soğurur.',9],
 ['veil','Hayalet Örtüsü','◌','#c0adff','Rakiplerin hedef almasını geçici olarak engeller.',4],
 ['gravity','Kütle Atımı','⊛','#d58afb','Yakındaki rakiplerin dengesini bozar.',2],
 ['hook','Manyetik Kanca','∩','#ff95ad','Seni öndeki rakibe doğru çeker.',1.8],
 ['trail','Nitro İzi','≋','#f6ad68','Arkanda kısa ömürlü, tehlikeli bir iz bırakır.',3.2],
 ['decoy','Sahte Kutu','◇','#e382a8','Arkana yanıltıcı bir eşya kutusu bırakır.',14],
 ['disc','Yıldırım Diski','ϟ','#ffe276','Öne doğru giden disk, temas ettiği pilotu sarsar.',3],
 ['repair','Onarım Dronu','✚','#91e6a1','Hasardan toparlanmayı ve tutuşu iyileştirir.',4],
 ['portal','Cep Geçidi','◈','#8eaffb','İzin verilen pist kesiminde kısa bir sıçrama sağlar.',0.4],
 ['bubble','Zaman Balonu','◷','#a9d2fa','Yakındaki rakiplerin hareketini yavaşlatır.',3.0]
];
export const ITEMS = itemSpecs.map(([id,name,icon,color,description,duration],index) =>
  ({id,name,icon,color,description,duration,index,frequency:240+index*31}));

const cupSpecs = [
 ['rookie','Çaylak Kupası','İlk kupan için sahilden stada uzanan dört etap.',['coast','desert','garden','stadium']],
 ['tide','Gelgit Kupası','Kıyı yollarından dağ göllerine uzan.',['coast','forest','ice','crystal']],
 ['afterglow','Neon Kupası','Şehir ışıkları altında yüksek hızlı bir seri.',['city','carnival','cyber','stadium']],
 ['wild','Yaban Kupası','Değişken zeminler ve yüksek geçitler.',['desert','forest','garden','volcano']],
 ['extreme','Kıyamet Kupası','En sert virajlarda soğukkanlı kal.',['volcano','ice','crystal','cyber']],
 ['cosmic','Kozmik Kupa','Yeryüzünün üstünde çekişmeli dört yarış.',['garden','city','cyber','space']],
 ['champion','Şampiyonlar Kupası','Dört dünya ve şampiyonluk için son düzlük.',['ice','volcano','space','stadium']]
];
export const CUPS = cupSpecs.map(([id,name,description,tracks],index) =>
  ({id,name,description,tracks,level:index+1,reward:70+index*10}));

const challengeSpecs = [
 ['quiet-winner','Sade Zafer','Eşya kullanmadan birinci ol.','noItems',0,80],
 ['clean','Temiz Tur','Bir turu çarpışmadan bitir.','cleanLap',1,55],
 ['marksman','Tam İsabet','Bir yarışta üç rakibe eşya ile isabet ettir.','hits',3,80],
 ['drift','Yanlama Ustası','Bir yarışta 100 metre drift yap.','driftDistance',100,65],
 ['gold','Altın Hat','Bir yarışta 8 jeton topla.','coins',8,60],
 ['clock','Zamana Karşı','Yarışı iki dakika içinde tamamla.','time',120,75],
 ['original','Fabrika Ayarı','Apex GT ile yarışı birinci tamamla.','stockKart',1,90]
];
export const CHALLENGES = challengeSpecs.map(([id,name,description,kind,target,reward]) =>
  ({id,name,description,kind,target,reward}));
