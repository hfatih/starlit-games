export const CHUNK = 32;
export const MAP_X = 192;
export const MAP_Z = 144;
export const HAVEN = { x: -63, z: -11 };
export const DAY = 360;
export const REGION_COLORS = [0x8d927d,0x707b55,0x948d72,0x848c82,0x897e66,0x81916c,0x7d8173,0x7a8b82,0xa0a075,0x758d71,0x938b75,0x82816d];

export const regions = [
  ['mountain','Kül Sırtı','Dağlık bölge',-144,-96,6],
  ['forest','Körçam','Yoğun orman',-48,-96,14],
  ['outpost','Kule 9','Askerî karakol',48,-96,16],
  ['airport','Kuzey Pisti','Havalimanı',144,-96,17],
  ['industrial','Dökümhane','Sanayi bölgesi',-144,0,17],
  ['suburb','Söğüt Evleri','Terk edilmiş banliyö',-48,0,18],
  ['downtown','Merkez','Şehir merkezi',48,0,19],
  ['research','Atlas','Araştırma tesisi',144,0,16],
  ['farm','Kavak Ovası','Tarım arazisi',-144,96,20],
  ['river','Suyaka','Nehir yerleşimi',-48,96,17],
  ['market','Çınar Çarşısı','Alışveriş bölgesi',48,96,18],
  ['bunker','Yankı Sığınağı','Yeraltı sığınağı',144,96,13],
] as const;
export type Region = typeof regions[number][0];
export type Vec = { x: number; z: number };
export type V3 = Vec & { y: number };
export type Stock = Record<string, number>;
export type Difficulty = { label: string; density: number; abundance: number; hunger: number; thirst: number; infection: number; day: number; raid: number; death: 'keep'|'drop'|'hardcore' };
export const presets: Difficulty[] = [
  { label:'Gezgin', density:.68, abundance:1.25, hunger:.72, thirst:.72, infection:.55, day:1, raid:.65, death:'keep' },
  { label:'Hayatta Kalan', density:1, abundance:1, hunger:1, thirst:1, infection:1, day:1, raid:1, death:'keep' },
  { label:'Kıdemli', density:1.24, abundance:.82, hunger:1.22, thirst:1.20, infection:1.32, day:1, raid:1.24, death:'drop' },
  { label:'Kâbus', density:1.5, abundance:.68, hunger:1.42, thirst:1.41, infection:1.65, day:1, raid:1.55, death:'drop' },
];
export const weatherNames = ['Açık','Bulutlu','Yağmur','Sağanak','Sis','Gök Gürültülü Fırtına','Rüzgâr','Kar'];
export const weaponIds = ['fists','knife','axe','spear','crowbar','pistol','shotgun','rifle','bow','crossbow'] as const;
export type WeaponId = typeof weaponIds[number];
export type Weapon = { name:string; damage:number; range:number; interval:number; size:number; ammo?:string; reload?:number; shots?:number; speed?:number; kick:number; noise:number; wear:number; model:string };
export const weapons: Record<WeaponId, Weapon> = {
  fists:{ name:'Yumruk',damage:11,range:1.82,interval:.46,size:0,kick:.17,noise:3,wear:0,model:'fists' },
  knife:{ name:'Çakı',damage:24,range:1.93,interval:.39,size:0,kick:.18,noise:4,wear:.48,model:'knife' },
  axe:{ name:'Taş Balta',damage:39,range:2.39,interval:.72,size:0,kick:.25,noise:7,wear:.75,model:'axe' },
  spear:{ name:'Hurda Mızrak',damage:31,range:3.24,interval:.60,size:0,kick:.17,noise:5,wear:.62,model:'spear' },
  crowbar:{ name:'Levye',damage:45,range:2.36,interval:.76,size:0,kick:.28,noise:9,wear:.45,model:'crowbar' },
  pistol:{ name:'Kırlangıç 8',damage:29,range:59,interval:.32,size:8,ammo:'round',reload:1.25,kick:.12,noise:37,wear:.36,model:'pistol' },
  shotgun:{ name:'Sazlık Çiftesi',damage:18,range:29,interval:.92,size:2,ammo:'shell',reload:1.75,shots:7,kick:.29,noise:54,wear:.7,model:'shotgun' },
  rifle:{ name:'Doruk Tüfeği',damage:42,range:86,interval:.27,size:12,ammo:'rifleAmmo',reload:1.66,speed:115,kick:.105,noise:47,wear:.51,model:'rifle' },
  bow:{ name:'Söğüt Yayı',damage:53,range:49,interval:.82,size:1,ammo:'arrow',reload:.68,speed:30,kick:.08,noise:6,wear:.59,model:'bow' },
  crossbow:{ name:'Atölye Arbaleti',damage:77,range:61,interval:.93,size:1,ammo:'arrow',reload:1.12,speed:47,kick:.065,noise:8,wear:.69,model:'crossbow' },
};
export type Item = { name:string; icon:string; weight:number; group:string; desc:string; cap?:number; rarity?:number; slot?:string; comfort?:number; armor?:number };
const item = (name:string, icon:string, weight:number, group:string, desc:string, extra:Partial<Item> = {}): Item =>
  ({ name, icon, weight, group, desc, ...extra });
export const items: Record<string, Item> = {
  wood:item('Odun','╱',.43,'Malzeme','Yapılar, araç gereç ve ateş için.'),
  stone:item('Taş','◆',.59,'Malzeme','Temeller ve el aletleri için.'),
  scrap:item('Hurda Metal','▧',.54,'Malzeme','Atölye, zırh ve takviye için.'),
  cloth:item('Kumaş','▤',.14,'Malzeme','Sargı, kıyafet ve çatı örtüsü için.'),
  plastic:item('Plastik','▱',.17,'Malzeme','Depo sandığı ve su toplayıcı için.'),
  glass:item('Cam','◇',.24,'Malzeme','Sera ve pencere için.'),
  parts:item('Elektronik Parça','▣',.26,'Malzeme','Radyo, enerji aksamı ve onarım için.',{rarity:1}),
  battery:item('Pil','▮',.19,'Malzeme','Feneri doldurur. Aydınlatma yapımında da kullanılır.'),
  fuel:item('Yakıt','▥',.90,'Malzeme','Araçlara ve jeneratöre konur.'),
  chemical:item('Kimyasal','◈',.28,'Malzeme','Arıtma, tıbbi üretim ve mühimmat için.'),
  nails:item('Çivi','⁝',.09,'Malzeme','Duvar ve dayanıklı yapı bağlantıları için.'),
  canned:item('Konserve','◉',.29,'Yiyecek','Açlığı 30 puan giderir.'),
  fruit:item('Yaban Meyvesi','●',.13,'Yiyecek','Açlığı 14, susuzluğu 7 puan giderir.'),
  ration:item('Acil Durum Payı','▰',.4,'Yiyecek','Açlığı 47 puan giderir.',{rarity:1}),
  raw:item('Çiğ Et','◒',.36,'Yiyecek','Pişirme istasyonunda hazırlanır. Çiğ tüketim enfeksiyon riski taşır.'),
  cooked:item('Pişmiş Et','◓',.29,'Yiyecek','Açlığı 39 puan giderir.'),
  dried:item('Kurutulmuş Erzak','▨',.22,'Yiyecek','Açlığı 27 puan giderir.'),
  water:item('İçme Suyu','◍',.49,'İçecek','Susuzluğu 41 puan giderir.'),
  dirty:item('Arıtılmamış Su','◌',.49,'İçecek','Susuzluğu giderir. Kimyasalla arıtılabilir.'),
  bandage:item('Sargı','✚',.13,'Tıbbi','Kanamayı durdurur.'),
  antiseptic:item('Antiseptik','⨯',.20,'Tıbbi','Yeni bulaşmayı azaltır, yarayı temizler.'),
  antibiotics:item('Antibiyotik','✦',.11,'Tıbbi','Enfeksiyon yükünü 51 puan düşürür.',{rarity:2}),
  painkiller:item('Ağrı Kesici','⁙',.08,'Tıbbi','Ağrıyı 40 puan düşürür.'),
  medkit:item('İlk Yardım Çantası','✛',.58,'Tıbbi','Sağlığı 54 puan iyileştirir ve kanamayı durdurur.',{rarity:1}),
  round:item('Tabanca Fişeği','·',.03,'Mühimmat','Kırlangıç 8 ile kullanılır.'),
  shell:item('Tüfek Kartuşu','∶',.06,'Mühimmat','Sazlık Çiftesi ile kullanılır.'),
  rifleAmmo:item('Doruk Fişeği','⁝',.04,'Mühimmat','Doruk Tüfeği ile kullanılır.'),
  arrow:item('Ok','↑',.08,'Mühimmat','Yay ve arbaletle kullanılır.'),
  jacket:item('Yalıtımlı Mont','▩',1.15,'Kıyafet','Soğukta vücut ısısını korur.',{slot:'Mont',comfort:3}),
  helmet:item('Koruyucu Kask','◠',.64,'Kıyafet','Alınan hasarı azaltır.',{slot:'Baş',armor:.09}),
  pants:item('İş Pantolonu','║',.63,'Kıyafet','Hafif ısı ve darbe koruması sağlar.',{slot:'Pantolon',comfort:1,armor:.03}),
  gloves:item('Eldiven','✥',.22,'Kıyafet','Elleri soğuktan korur.',{slot:'Eldiven',comfort:1.1}),
  boots:item('Arazi Botu','▟',.81,'Kıyafet','Isı ve darbe koruması sağlar.',{slot:'Bot',comfort:1.2,armor:.04}),
  mask:item('Filtreli Maske','◈',.38,'Kıyafet','Bulaşma riskini azaltır.',{slot:'Maske',rarity:1}),
  armor:item('Hurda Yeleği','▦',1.93,'Kıyafet','Alınan hasarı azaltır.',{slot:'Zırh',armor:.21,rarity:1}),
  pack:item('Sefer Çantası','▣',.88,'Kıyafet','Taşıma sınırını 12 kg artırır.',{slot:'Çanta',rarity:1}),
  binocular:item('Dürbün','◉',.57,'Araç','Uzak noktaları keşfetmek için Z tuşuyla kullan.',{rarity:1}),
  documents:item('Atlas Saha Dosyası','≡',.21,'Görev','Atlas’taki olayın kaydı. Çınar vericisine götür.',{cap:1,rarity:2}),
};
for (const [index, id] of weaponIds.entries()) {
  if (id === 'fists') continue;
  const w = weapons[id];
  items[id] = item(w.name, w.ammo ? '▰' : '╱', w.ammo ? 1.37 + index * .22 : .45 + index * .28, 'Silah', 'Hasar ' + w.damage + ' · Menzil ' + w.range + ' m', {cap:1,rarity:index > 6 ? 2 : index > 4 ? 1 : 0});
}
export const crops = [
  { id:'potato', name:'Patates', time:105, yield:4, cost:1 },
  { id:'carrot', name:'Havuç', time:92, yield:3, cost:1 },
  { id:'corn', name:'Mısır', time:159, yield:5, cost:2 },
  { id:'tomato', name:'Domates', time:118, yield:4, cost:2 },
  { id:'bean', name:'Fasulye', time:130, yield:5, cost:1 },
  { id:'wheat', name:'Buğday', time:137, yield:5, cost:1 },
  { id:'herb', name:'Şifalı Ot', time:87, yield:3, cost:1 },
];
for (const c of crops) {
  items[c.id + 'Seed'] = item(c.name + ' Tohumu','⁙',.03,'Tohum','Ekim yatağında ekilir.');
  items[c.id] = item(c.name,'♧',.15,'Yiyecek', c.id === 'herb' ? 'Antiseptik yapımında veya yemek olarak kullanılır.' : 'Taze ürün. Açlığı 18 puan giderir.');
}
export type BuildSpec = { name:string; cost:Stock; size:[number,number,number]; hp:number; mat:string; tech?:string; utility?:boolean; pass?:boolean; support?:boolean };
export const buildings: Record<string, BuildSpec> = {
  floor:{ name:'Ahşap Zemin',cost:{wood:4},size:[3,.16,3],hp:80,mat:'wood',pass:true },
  stoneFloor:{ name:'Taş Temel',cost:{stone:5,wood:1},size:[3,.26,3],hp:170,mat:'stone',pass:true },
  reinforced:{ name:'Takviyeli Zemin',cost:{stone:5,scrap:3},size:[3,.28,3],hp:235,mat:'metal',pass:true,tech:'build' },
  wall:{ name:'Tahta Duvar',cost:{wood:3,nails:1},size:[3,2.55,.18],hp:100,mat:'wood' },
  metalWall:{ name:'Metal Duvar',cost:{scrap:5,nails:2},size:[3,2.55,.19],hp:260,mat:'metal',tech:'build' },
  window:{ name:'Pencereli Duvar',cost:{wood:3,glass:2},size:[3,2.55,.18],hp:108,mat:'wood' },
  door:{ name:'Kapı',cost:{wood:3,nails:2},size:[2.1,2.16,.22],hp:110,mat:'wood',utility:true },
  gate:{ name:'Takviyeli Kapı',cost:{scrap:5,parts:1},size:[3,2.35,.25],hp:225,mat:'metal',tech:'build',utility:true },
  roof:{ name:'Çatı',cost:{wood:4,cloth:2},size:[3,.19,3],hp:88,mat:'metal',support:true },
  stairs:{ name:'Merdiven',cost:{wood:5,nails:2},size:[1.45,2.55,3],hp:100,mat:'wood',pass:true },
  tower:{ name:'Gözetleme Kulesi',cost:{wood:8,nails:4},size:[2.7,3,3],hp:150,mat:'wood',pass:true,tech:'build' },
  chest:{ name:'Depo Sandığı',cost:{wood:4,plastic:2},size:[1.27,.63,.73],hp:60,mat:'wood',utility:true },
  bench:{ name:'Tezgâh',cost:{wood:5,scrap:2},size:[1.65,.95,.80],hp:90,mat:'wood',utility:true },
  forge:{ name:'Ocak',cost:{stone:6,scrap:2},size:[1.2,1.02,1.1],hp:125,mat:'stone',utility:true,tech:'build' },
  collector:{ name:'Yağmur Toplayıcı',cost:{scrap:3,plastic:4},size:[1.16,1.42,1.17],hp:100,mat:'metal',utility:true },
  generator:{ name:'Jeneratör',cost:{scrap:5,parts:3},size:[1.3,.95,1],hp:130,mat:'metal',utility:true,tech:'power' },
  solar:{ name:'Güneş Paneli',cost:{scrap:4,glass:3,parts:2},size:[1.55,1.12,1.12],hp:106,mat:'solar',utility:true,tech:'power' },
  lamp:{ name:'Projektör',cost:{parts:2,battery:1,scrap:1},size:[.63,2.1,.63],hp:76,mat:'metal',utility:true,tech:'power' },
  fire:{ name:'Kamp Ateşi',cost:{stone:3,wood:2},size:[1.04,.29,1.04],hp:60,mat:'ember',utility:true,pass:true },
  medic:{ name:'Medikal Tezgâh',cost:{wood:3,scrap:2,cloth:3},size:[1.3,1,.73],hp:84,mat:'medical',utility:true,tech:'medicine' },
  spikes:{ name:'Dikenli Barikat',cost:{wood:4,scrap:2},size:[2.15,.84,.73],hp:95,mat:'wood' },
  alarm:{ name:'Alarm Direği',cost:{scrap:3,parts:2},size:[.62,1.77,.62],hp:76,mat:'metal',utility:true,tech:'power' },
  bed:{ name:'Uyku Tulumu',cost:{cloth:4,plastic:1},size:[.83,.15,1.92],hp:62,mat:'cloth',utility:true,pass:true },
  plot:{ name:'Ekim Yatağı',cost:{wood:2},size:[1.62,.16,1.62],hp:62,mat:'soil',utility:true,pass:true,tech:'farm' },
  greenhouse:{ name:'Sera Yatağı',cost:{wood:3,glass:3},size:[1.75,1.65,1.75],hp:76,mat:'glass',utility:true,pass:true,tech:'farm' },
};
export const technology: Record<string,{name:string;cost:Stock;desc:string}> = {
  build:{name:'İnşaat',cost:{wood:4,scrap:2},desc:'Metal duvar, taş ocak, kule ve zırhlı kapı.'},
  medicine:{name:'Tıp',cost:{cloth:4,chemical:1},desc:'Medikal tezgâh ve ileri tedavi reçeteleri.'},
  power:{name:'Elektrik',cost:{parts:2,scrap:3},desc:'Jeneratör, güneş paneli, ışık ve alarm.'},
  farm:{name:'Tarım',cost:{wood:3,potatoSeed:1},desc:'Yedi ürünü yetiştirebileceğin yatak ve sera.'},
  combat:{name:'Savunma',cost:{scrap:4,stone:2},desc:'Arbalet ve gelişmiş mühimmat.'},
  survival:{name:'Hayatta Kalma',cost:{cloth:2,plastic:2},desc:'İleri kıyafet ve yiyecek üretimi.'},
  logistics:{name:'Lojistik',cost:{parts:1,plastic:3},desc:'Daha hafif çanta üretimi ve bakım seti.'},
};
export type Recipe = { out:Stock; cost:Stock; station?:string; tech?:string; time:number };
export const recipes: Recipe[] = [
  {out:{axe:1},cost:{wood:2,stone:2},time:.65},
  {out:{knife:1},cost:{scrap:2,cloth:1},time:.65},
  {out:{spear:1},cost:{wood:2,scrap:1},time:.8},
  {out:{bow:1},cost:{wood:3,cloth:2},time:1.2},
  {out:{arrow:6},cost:{wood:2,stone:1},time:.75},
  {out:{bandage:2},cost:{cloth:2},time:.5},
  {out:{water:2},cost:{dirty:2,chemical:1},time:.7},
  {out:{nails:5},cost:{scrap:1},time:.55},
  {out:{cooked:2},cost:{raw:2,wood:1},station:'fire',time:1.3},
  {out:{dried:2},cost:{cooked:1,cloth:1},station:'fire',tech:'survival',time:1},
  {out:{jacket:1},cost:{cloth:5,plastic:1},station:'bench',tech:'survival',time:1.1},
  {out:{mask:1},cost:{cloth:2,chemical:2},station:'medic',tech:'medicine',time:.9},
  {out:{antiseptic:2},cost:{herb:1,chemical:1},station:'medic',tech:'medicine',time:.9},
  {out:{medkit:1},cost:{antiseptic:1,bandage:2},station:'medic',tech:'medicine',time:.9},
  {out:{crossbow:1},cost:{wood:4,scrap:4,cloth:1},station:'bench',tech:'combat',time:1.4},
  {out:{round:8},cost:{scrap:2,chemical:1},station:'forge',tech:'combat',time:1.1},
  {out:{shell:4},cost:{scrap:1,plastic:1,chemical:1},station:'forge',tech:'combat',time:1.1},
  {out:{rifleAmmo:6},cost:{scrap:2,chemical:1},station:'forge',tech:'combat',time:1.1},
  {out:{armor:1},cost:{scrap:4,cloth:3},station:'bench',tech:'combat',time:1.1},
  {out:{pack:1},cost:{cloth:4,plastic:2},station:'bench',tech:'logistics',time:1.1},
];

export const infected = [
  ['Gezgin',40,1.46,8,17,17,0x6c7060,'walk',1],
  ['Koşucu',39,4.48,9,24,25,0x9a705b,'run',.96],
  ['Çığlıkçı',47,2.43,7,21,38,0x837448,'call',.98],
  ['Kütle',145,1.46,28,25,19,0x6a6759,'heavy',1.27],
  ['Pusucu',58,3.19,13,24,16,0x465653,'flank',.94],
  ['Püskürtücü',52,2.05,15,27,21,0x80924c,'spit',1],
  ['Sürüngen',31,2.47,9,13,14,0x89665f,'crawl',.77],
  ['Zırhlı',98,1.92,16,21,19,0x405446,'armor',1.08],
  ['Uğultucu',72,2.04,11,20,48,0x887686,'howl',1.14],
  ['Gece Avcısı',75,4.12,19,30,23,0x4f586e,'night',1.03],
  ['Zehirli',60,2.03,11,19,18,0x788046,'toxic',1.03],
  ['Sürübaşı',230,2.85,30,34,47,0x6b3f45,'alpha',1.36],
] as const;
export const vehicleStats = {
  sedan:{name:'Duru Sedan',speed:14.2,reverse:4.1,r:.92,color:0x8a7770,storage:16,burn:.65},
  pickup:{name:'Kavak Pikap',speed:13.3,reverse:4.4,r:1,color:0x7d6448,storage:27,burn:.81},
  offroad:{name:'Doruk Arazi Aracı',speed:15.2,reverse:4.6,r:.99,color:0x54624d,storage:20,burn:.74},
  van:{name:'Suyaka Servis Minibüsü',speed:12.4,reverse:3.9,r:1.02,color:0xa29676,storage:35,burn:.88},
  bike:{name:'Serçe Motosiklet',speed:17,reverse:2,r:.61,color:0x945946,storage:8,burn:.44},
};
export type VehicleType = keyof typeof vehicleStats;
export const jobs: Record<string,{name:string;desc:string;output:Stock;station?:string}> = {
  guard:{name:'Muhafız',desc:'Devriye gezer ve saldırılarda ateş eder.',output:{}},
  farmer:{name:'Çiftçi',desc:'Her vardiyada erzak üretir.',output:{fruit:3},station:'plot'},
  builder:{name:'İnşaatçı',desc:'Hasarlı yapıları onarır.',output:{}},
  medic:{name:'Sağlıkçı',desc:'Tıbbi malzeme hazırlar.',output:{bandage:2},station:'medic'},
  cook:{name:'Aşçı',desc:'Kampta sıcak yemek hazırlar.',output:{dried:2},station:'fire'},
  scout:{name:'Toplayıcı',desc:'Çevreden odun ve erzak getirir.',output:{wood:3,canned:2}},
  engineer:{name:'Mühendis',desc:'Elektronik parça toplar ve alarmı etkin tutar.',output:{parts:1},station:'bench'},
  mechanic:{name:'Tamirci',desc:'Hurda ve yakıt tedarik eder.',output:{scrap:3,fuel:1}},
  researcher:{name:'Araştırmacı',desc:'Arıtma ve tıbbi kimyasallar getirir.',output:{chemical:2},station:'medic'},
  trader:{name:'Tüccar',desc:'Ticaret ağına erzak ve su getirir.',output:{water:3,canned:1}},
};
export const people = [
  {id:'ada',name:'Ada Ergin',personality:'Temkinli',skill:'medic',x:-58,z:9,want:'bandage',text:'Geceyi arabada geçirdim. Bir sargın varsa birlikte güneye güvenli bir hat kurabiliriz.'},
  {id:'efe',name:'Efe Koral',personality:'Atılgan',skill:'guard',x:52,z:107,want:'canned',text:'Çarşının arkasında mahsur kaldım. Usulca gelirsen bizi fark etmezler.'},
  {id:'leyla',name:'Leyla Tan',personality:'İnatçı',skill:'farmer',x:-150,z:103,want:'water',text:'Tarladan hâlâ ürün alınıyor. Bana su getir, sana toprağı nasıl ele alacağını göstereyim.'},
  {id:'ozan',name:'Ozan Kılıç',personality:'Meraklı',skill:'engineer',x:-137,z:10,want:'scrap',text:'Dökümhanenin rölesi elimde kaldı. Bir parça hurda ver, yeni kampına katılayım.'},
  {id:'mira',name:'Mira Akın',personality:'Yardımsever',skill:'scout',x:-45,z:-84,want:'water',text:'Ormanın içinde bir tedarik kulübesi buldum. Önce suya ihtiyacım var.'},
  {id:'baran',name:'Baran Yel',personality:'Şüpheci',skill:'mechanic',x:150,z:-84,want:'fuel',text:'Pistten araç çıkarmak artık kolay. Başka bir üsle iş birliği kurmadan yola çıkamam.'},
  {id:'duru',name:'Duru Aksu',personality:'Sakin',skill:'researcher',x:134,z:11,want:'antiseptic',text:'Atlas’tan kalan notlarda güvenli bir rota var. Önce yarayı temizlememe yardım et.'},
];
export const traders = [
  { id:'suyaka', name:'Suyaka Kooperatifi', x:-36,z:103, base:0, stock:{water:1,fruit:2,potatoSeed:2,beanSeed:2,fuel:3,cooked:2} },
  { id:'kule', name:'Kule 9 Nöbetçileri', x:58,z:-86, base:1, stock:{rifle:10,rifleAmmo:1,helmet:3,antibiotics:3,binocular:4,shell:1} },
  { id:'atlas', name:'Atlas Gözlemcileri', x:152,z:10, base:2, stock:{crossbow:8,chemical:2,medkit:4,mask:4,parts:3} },
];
export type Mission = { name:string; text:string; reward:Stock };
export const story: Mission[] = [
  {name:'İlk Işık',text:'Sığınaktaki kutuyu ara. İlk su şişeni ve konserveni kullan.',reward:{cloth:2}},
  {name:'Havadaki Ses',text:'Ormanın güney girişindeki vericiye iki elektronik parça getir.',reward:{ration:2,parts:1}},
  {name:'Çarşıdaki Ses',text:'Çınar Çarşısı’nda Efe’yi bul ve yerleşime katılmasına yardım et.',reward:{shell:6,scrap:3}},
  {name:'Atlas Dosyası',text:'Atlas araştırma tesisinden saha dosyasını alıp Körçam vericisine götür.',reward:{antibiotics:2,parts:3}},
  {name:'Son Sığınak',text:'Kampındaki radyodan savunma işaretini ver ve sürü saldırısını atlat.',reward:{fuel:2,medkit:2,ration:4}},
];
export const titleFor = (id:string) => items[id]?.name || id;
