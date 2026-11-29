const stats = ([speed, acceleration, handling, weight, traction, drift, turbo, offroad]) =>
  ({speed, acceleration, handling, weight, traction, drift, turbo, offroad});

const driverSpecs = [
  ['nova','Nova','Dengeli','Turkuaz kasklı bir tilki pilot. Son viraja kadar çizgisini korur.','#5ce7cf','#fc826b','fox','pointed','amber',0,[7,7,7,5,7,7,6,5]],
  ['piko','Piko','Hızlanma','Şakacı bir çöl faresi. Kalkıştaki boşluğu hiç kaçırmaz.','#f5a06c','#fae1aa','mouse','round','clear',0,[6,10,7,3,6,6,6,7]],
  ['mera','Mera','Yol tutuş','Kıyıdan gelen su samuru, dar geçitlerin ustası.','#539fba','#f4dec0','otter','round','clear',0,[5,7,10,4,9,8,4,6]],
  ['tor','Tor','Ağır sıklet','Uysal bir bazalt devi. Temas yarışlarında yerini korur.','#797993','#e9aa6b','golem','flat','amber',0,[8,4,4,10,9,5,6,7]],
  ['volta','Volta','Hız','Yörünge kuryesi. Düzlüklerde cesur seçimler yapar.','#926fe0','#b4efe6','android','antenna','mint',110,[10,6,5,5,5,7,7,4]],
  ['misk','Misk','Arazi','Gözü pek bir dağ keçisi. Çamurlu kestirmeleri seçer.','#bc8a72','#e6df9b','ibex','horns','amber',120,[6,6,6,7,8,6,5,10]],
  ['luma','Luma','Yol tutuş','Kristal pilot, dönüşlerde küçük düzeltmelerle parıldar.','#b798ef','#a2f7e3','crystal','spikes','mint',155,[6,6,9,4,8,10,5,4]],
  ['kora','Kora','Ağır sıklet','Mekanik bir kaplumbağa. Rakiplerine yer bırakmaz.','#63ac8b','#f0c36c','turtle','flat','amber',165,[8,3,5,10,8,6,8,6]],
  ['zenit','Zenit','Hız','Dikkatli bir şahin. Geçiş için uzun düzlükleri bekler.','#d88f7c','#fff1c4','hawk','crest','dark',180,[10,5,6,5,5,8,6,4]],
  ['tika','Tika','Hızlanma','Anteni sürekli titreşen bir pit robotu. Hızla toparlanır.','#77b9ce','#f4cb78','robot','antenna','mint',190,[6,9,8,3,6,6,9,4]],
  ['poyraz','Poyraz','Arazi','Kutup tavşanı. Buzda bile dengeli bir çizgi çizer.','#a6d5e0','#d8b0cb','hare','long','clear',205,[6,7,6,4,10,6,4,10]],
  ['vega','Vega','Dengeli','Gece vardiyası kaptanı. Hızını doğru ana saklar.','#e886a0','#7fddd1','pilot','fins','gold',225,[7,6,7,6,6,8,8,5]]
];
export const DRIVERS = driverSpecs.map(([id,name,className,description,color,accent,shape,ears,visor,price,values],i) => ({
  id,name,className,description,color,accent,shape,ears,visor,price,stats:stats(values),
  fur: ['#c67b4c','#a97e54','#886c52','#797993','#777d98','#a28164','#b798ef','#7d9d77','#a07157','#90a2af','#e6e8d9','#bf8b77'][i],
  pose:i, victory:i, defeat:i, voice:285+(i*67)%410,
  ai:{aggression:0.28+((i*19)%61)/100,risk:0.25+((i*31)%67)/100,usage:0.32+((i*13)%55)/100,
      overtake:i%2?-1:1,style:['smooth','attack','technical','power','patient','explorer'][i%6]}
}));

const kartSpecs = [
  ['apex-gt','Apex GT','Standart','Alçak ağırlık merkeziyle dengeli bir yarış şasisi.','#5ed6bc','#fb8569','racer','slick',3.05,1.86,0,[7,7,7,5,7,7,6,5]],
  ['minik-jet','Minik Jet','Hafif','Kısa dingil aralığıyla keskin dönüşlere girer.','#ffc778','#e87a64','compact','small',2.65,1.58,0,[6,10,9,3,6,7,5,4]],
  ['tundra','Tundra 4X','Arazi','Uzun süspansiyon ve dişli arazi lastikleri.','#a6af83','#e4bb89','buggy','knobby',3.35,2.04,0,[6,6,5,8,9,5,5,10]],
  ['akim','Akım S','Elektrikli','Geniş akü tabanı ve sessiz, ani hızlanma.','#769dc9','#aafad5','electric','slick',3.02,1.90,0,[6,9,7,6,8,5,8,5]],
  ['mercan','Mercan R','Ralli','Geniş çamurluklarıyla bozuk zeminde dengeli.','#ed967c','#faf0d0','rally','knobby',3.14,1.82,100,[6,7,7,6,8,7,5,8]],
  ['kuyruklu','Kuyruklu','Hız','Ok biçimli gövde, düzlüğün sonunda en yüksek hıza çıkar.','#b5a0d9','#e7f4c2','needle','slick',3.58,1.64,130,[10,6,5,4,5,6,8,4]],
  ['duba','Duba XL','Ağır','Köprü bakımı için üretilmiş güçlü bir taşıyıcı.','#e7ad64','#8b5545','truck','wide',3.38,2.10,145,[8,4,4,10,9,5,6,8]],
  ['spektrum','Spektrum','Hava yastıklı','Manyetik kızaklarla pürüzlerin üzerinde süzülür.','#917bd7','#7cf2d9','hover','hover',3.20,1.95,165,[8,7,6,4,4,10,7,7]],
  ['festival','Festival 72','Retro','Açık kokpit ve uzun, yuvarlak bir burun.','#d77790','#f3dd99','retro','thin',3.28,1.72,170,[7,6,8,5,6,9,6,5]],
  ['pençe','Pençe MX','Canavar','Dev tekerleklere ve geniş iz açıklığına sahip.','#6daba5','#e9a677','monster','monster',3.40,2.25,180,[7,4,4,10,9,4,6,10]],
  ['delta','Delta V','Yarış','Ters kanatları ve geniş gövdesi pist için tasarlandı.','#719dc6','#ffe49a','formula','slick',3.62,1.95,195,[9,7,7,5,7,6,5,3]],
  ['filiz','Filiz','Deneysel','Esnek gövdesiyle virajda enerji depolar.','#99c67b','#e2a4b2','pod','small',2.91,1.75,205,[6,8,8,4,6,8,10,4]],
  ['buzkiran','Buzkıran','Ralli','Kutup testlerinden çıkan ağır, tutuş odaklı model.','#9bc9da','#e6e8b8','wagon','knobby',3.45,2.02,215,[6,5,6,9,10,5,6,9]],
  ['uydu','Uydu RX','Hava yastıklı','İki iticisiyle dönüşten çıkarken hız toplar.','#a697c1','#ffd187','twinpod','hover',3.42,2.03,230,[8,8,6,4,5,8,8,6]],
  ['karmin','Karmin X','Hız','Tek kişilik kapalı kokpitli bir rekor aracı.','#d76669','#9de1cc','streamliner','wide',3.72,1.76,250,[10,5,5,6,6,6,9,3]]
];
export const KARTS = kartSpecs.map(([id,name,className,description,color,accent,shape,wheelStyle,length,width,price,values]) =>
  ({id,name,className,description,color,accent,shape,wheelStyle,length,width,price,stats:stats(values)}));

const part = (id,name,price,other = {}) => ({id,name,price,...other});
export const PARTS = {
  wheels:[part('stock','Fabrika',0),part('ring','Halka jant',45),part('chunky','Geniş taban',65)],
  spoiler:[part('stock','Fabrika',0),part('wing','Yüksek kanat',55),part('fin','Denge yüzgeci',70)],
  engine:[part('stock','Standart',0),part('rotary','Döner motor',70),part('ion','İyon çekirdeği',95)],
  paint:[part('stock','Orijinal',0),part('lagoon','Lagün',0,{color:'#59e1c7'}),part('coral','Mercan',35,{color:'#f78b78'}),
    part('lilac','Leylak',35,{color:'#b699ec'}),part('citrus','Turunç',45,{color:'#ffbf64'}),part('polar','Buz mavisi',45,{color:'#91cfec'})],
  decal:[part('stock','Desensiz',0),part('stripes','Çift şerit',40),part('checks','Dama',60)],
  exhaust:[part('stock','Tek çıkış',0),part('twin','Çift çıkış',45),part('flare','Geniş ağız',65)],
  neon:[part('stock','Kapalı',0),part('mint','Nane ışığı',60,{color:'#58ffcd'}),part('rose','Gül ışığı',65,{color:'#ff72a8'})],
  horn:[part('stock','Kısa sinyal',0),part('chime','Çan',40),part('fanfare','Fanfare',85)],
  trail:[part('stock','Standart iz',0),part('comet','Kuyruklu yıldız',75,{color:'#c793ff'}),part('sun','Güneş izi',75,{color:'#ffaf69'})]
};
