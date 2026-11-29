import { createCircuit } from './circuit.js';

const palettes = {
  coast: ['#6883bf','#ffbb89','#dfac79','#45465c','#f58d7e','#68e6cb','#3298a6','#edab98'],
  city: ['#191b45','#aa527b','#353448','#383856','#fe609b','#53e6f3','#41598a','#665882'],
  volcano: ['#54375b','#e88561','#604448','#383640','#f48557','#ffba51','#fa5e32','#a36361'],
  crystal: ['#232343','#6976a9','#424460','#48485f','#8cafdf','#b99afe','#598fce','#66628c'],
  garden: ['#70aac6','#f8dfbf','#96bb7c','#b49b85','#fad791','#f398a7','#76cada','#b6d9cf'],
  desert: ['#7ab6c3','#ffe3a8','#e6b477','#b48263','#fff1b3','#d97254','#92bfc5','#e5bc8a'],
  ice: ['#578aac','#d3ecdc','#c0dedc','#77a6be','#e5f8e7','#60c9c5','#7497bb','#a8cfda'],
  cyber: ['#172f4d','#3c7798','#274257','#334b60','#43e5bd','#fa8abd','#37a8c3','#447f95'],
  carnival: ['#412d50','#cd828a','#635061','#4b4355','#ffc66d','#ea83ae','#79728e','#9b7889'],
  forest: ['#639ba7','#ecce99','#65895e','#8a7666','#e4bd90','#abe27e','#57938c','#9cbb95'],
  space: ['#101331','#664b81','#515467','#484963','#e2b875','#b2b0ff','#704f85','#5d5579'],
  stadium: ['#526284','#f5a897','#618b7b','#41485b','#f17d78','#68e6cb','#518d94','#b098a2']
};

function palette(theme) {
  const [sky,horizon,ground,road,curb,accent,water,fog] = palettes[theme];
  return {sky,horizon,ground,road,curb,accent,water,fog};
}

// Coordinates are [x,z,elevation] in metres. The first span in each circuit
// provides a broad grid and a straight approach to the finish line.
const routes = [
  ['coast','Günbatımı Sahili','Palmiyeler arasından fener burnuna çıkan sahil yolu.',1,17,
    [[-76,-52,4],[-76,7,4],[-56,53,5],[-5,74,8],[48,69,11],[83,44,10],[86,8,6],[53,-9,4],[36,-38,4],[69,-72,7],[46,-100,8],[-22,-108,5],[-67,-88,4]],
    'asphalt','sand','water','water',0.455,0.61,0.79,0.41],
  ['city','Işık Bulvarı','Gökdelenlerin arasındaki üst geçitlerde trafiği solla.',3,16,
    [[-101,-46,10],[-101,28,12],[-90,76,18],[-54,94,20],[-26,69,19],[-30,31,15],[4,27,13],[63,45,22],[102,27,22],[100,-37,16],[73,-76,12],[27,-80,10],[-21,-61,10],[-68,-78,9]],
    'asphalt','asphalt','asphalt','traffic',0.685,0.27,0.84,0.48],
  ['volcano','Kızıl Kaldera','Lav bacalarını geçip krater sırtına tırman.',4,15,
    [[-94,-55,8],[-84,3,11],[-66,52,22],[-27,84,34],[18,75,37],[42,44,31],[81,52,26],[105,21,15],[86,-23,10],[49,-35,6],[31,-62,15],[-2,-96,20],[-62,-102,11]],
    'asphalt','dirt','dirt','lava',0.375,0.72,0.49,0.20],
  ['crystal','Prizma Mağaraları','Kristal sütunlar arasındaki dar şikanı çöz.',4,14,
    [[-82,-55,5],[-78,-1,5],[-89,45,7],[-61,76,12],[-28,67,9],[-9,33,5],[18,37,4],[42,79,10],[79,72,12],[96,22,8],[65,-11,4],[84,-53,6],[42,-82,14],[-1,-65,11],[-53,-87,7]],
    'asphalt','dirt','water','rock',0.425,0.18,0.75,0.62],
  ['garden','Bulut Bahçesi','Asma köprülerden çiçekli gök adalarına sıçra.',2,17,
    [[-79,-41,18],[-74,18,20],[-45,72,31],[4,96,32],[38,69,22],[69,76,25],[96,41,32],[69,6,22],[38,-6,18],[30,-41,18],[55,-68,27],[28,-97,28],[-36,-90,21],[-71,-70,18]],
    'asphalt','grass','grass','wind',0.585,0.21,0.75,0.39],
  ['desert','Kehribar Kumları','Geniş kum virajlarında taş kemerlerin izini sür.',2,20,
    [[-111,-50,6],[-110,23,7],[-72,74,15],[-15,99,23],[59,92,17],[94,54,11],[112,0,8],[76,-39,12],[29,-21,15],[-1,-39,10],[-4,-83,8],[-62,-107,11],[-99,-87,8]],
    'dirt','sand','dirt','barrier',0.370,0.65,0.79,0.50],
  ['ice','Buzul Zirvesi','Buz gölüne inmeden önce yüksek dağ firketesini dön.',4,16,
    [[-90,-60,18],[-82,5,24],[-46,68,40],[-3,92,46],[23,75,43],[12,45,32],[-10,23,23],[4,0,15],[44,12,9],[78,41,8],[102,10,7],[82,-50,8],[33,-87,11],[-36,-100,18]],
    'asphalt','ice','ice','ice',0.575,0.36,0.82,0.46],
  ['cyber','Akı Halkası','Manyetik platformların ritmini yakala.',5,16,
    [[-96,-50,13],[-96,18,15],[-76,62,20],[-48,70,22],[-24,48,15],[11,54,18],[40,86,24],[82,75,22],[103,33,14],[82,-14,16],[55,-45,24],[73,-75,26],[42,-101,18],[-7,-80,12],[-59,-83,12]],
    'asphalt','asphalt','anti-gravity','platform',0.175,0.70,0.49,0.58],
  ['carnival','Ayışığı Panayırı','Dönme dolabın gölgesinde dönen engelleri zamanla.',3,16,
    [[-89,-41,5],[-82,21,6],[-62,72,8],[-16,83,8],[12,55,7],[48,78,10],[87,61,9],[91,11,5],[65,-17,5],[72,-61,8],[36,-82,10],[5,-55,7],[-28,-77,6],[-72,-81,5]],
    'asphalt','grass','dirt','spinner',0.295,0.61,0.84,0.47],
  ['forest','Yosun Vadisi','Dev ağaçlar ve şelaleler arasındaki köprüleri geç.',3,16,
    [[-97,-46,7],[-88,11,9],[-58,39,13],[-41,82,18],[-5,98,15],[32,64,8],[67,58,10],[97,22,14],[80,-15,17],[42,-22,15],[24,-48,10],[33,-82,7],[-9,-98,10],[-57,-84,13]],
    'dirt','grass','mud','water',0.265,0.66,0.82,0.20],
  ['space','Yörünge İstasyonu','Gezegen manzaralı halkada yerçekimi geçitlerini kullan.',5,15,
    [[-104,-51,13],[-104,22,15],[-70,73,23],[-22,91,27],[15,64,19],[5,30,13],[27,9,14],[68,35,23],[105,18,25],[108,-37,20],[68,-76,13],[17,-72,12],[-13,-105,20],[-66,-97,18]],
    'asphalt','asphalt','anti-gravity','gate',0.750,0.32,0.84,0.52],
  ['stadium','Şampiyonlar Stadı','Tribünlerin önünde son şikanı kes ve finişe uzan.',3,19,
    [[-112,-54,5],[-112,21,5],[-91,74,9],[-41,89,10],[18,86,8],[69,73,8],[103,38,10],[107,-2,8],[83,-28,6],[52,-16,5],[34,-41,5],[67,-72,7],[38,-99,8],[-20,-97,6],[-77,-90,5]],
    'asphalt','grass','asphalt','barrier',0.610,0.69,0.78,0.30]
];

// Keep the tightest inside curbs wide enough for a kart to turn without
// folding the road strip back on itself. The finish line stays at ground scale.
const planScale = {coast:1.15,city:1.57,volcano:1,crystal:1,garden:1.45,desert:1,ice:1.25,cyber:1.45,carnival:1.32,forest:1.35,space:1,stadium:1.90};
const insideSide = {coast:1,city:1,volcano:-1,crystal:1,garden:-1,desert:1,ice:1,cyber:1,carnival:-1,forest:1,space:-1,stadium:-1};
const zoneSurface = {coast:'sand',city:'asphalt',volcano:'dirt',crystal:'water',garden:'grass',desert:'sand',ice:'ice',cyber:'anti-gravity',carnival:'asphalt',forest:'mud',space:'anti-gravity',stadium:'asphalt'};

export const TRACKS = routes.map(([id,name,description,difficulty,width,nodes,surface,verge,shortcutSurface,hazardKind,shortcutT,rampT,secondRamp,zoneT], index) => {
  const sign = index % 2 ? -1 : 1;
  const lane = width * 0.27;
  const boosts = [0.115 + (index % 3)*0.01, 0.53 + (index % 4)*0.015, 0.89].map((t,i) =>
    ({t,end:t+0.011,lane:(i===1?-1:1)*sign*lane,width:width*0.33}));
  const ramps = [rampT,secondRamp].map((t,i) => ({t,end:t+0.012,lane: lane*sign*(i?-1:1),width:width*0.35,height:2.3}));
  const boxes = [0.076,0.355 + (index%3)*0.01,0.718 + (index%4)*0.012]
    .flatMap(t => [-1,0,1].map(k => ({t,lane:k*lane})));
  const coins = Array.from({length:5}, (_, k) => {
    const t = 0.16 + k * 0.167, side = (k % 2 ? -1 : 1)*sign;
    return [0,1,2,3].map(j => ({t:t + j*0.007,lane:side*(lane*0.5 + j*0.38)}));
  }).flat();
  const hazards = [zoneT+0.02,0.905 - (index%3)*0.027].map((t,i) => ({
    t, end: t+0.012, lane: lane*sign*(i?-1:1)*0.72,width:2.8+(index%3)*0.4,
    kind:hazardKind,amplitude:hazardKind==='traffic'?1.8:lane*0.67,period:3.6+((index+i)%6)*0.5,phase:i*1.6+index*0.43
  }));
  return createCircuit({
    id,name,description,difficulty,width,nodes:nodes.map(([x,z,y]) => [x*planScale[id],z*planScale[id],y]),
    surface,verge,shortcutSurface,theme:id,palette:palette(id),
    music:index,tempo:[116,132,145,104,124,120,109,144,118,106,128,136][index],
    zones:[{t:zoneT,end:zoneT+0.075,lane: (id==='ice'||id==='space'||id==='cyber')?0:lane*sign,width:(id==='ice'||id==='space'||id==='cyber')?width:width*0.48,surface:zoneSurface[id]}],
    ramps,boosts,coins,boxes,hazards,
    shortcuts:[{t:shortcutT,end:shortcutT+0.049,lane:insideSide[id]*(width*0.54),width: width*0.42, speedFactor:1.20}],
    tokens:[{t:shortcutT+0.027,lane:insideSide[id]*(width*0.6)}],
    spectators:[{t:0.014,lane:width*0.72},{t:0.48,lane:-width*0.72},{t:0.963,lane:width*0.72}]
  });
});

const arenaSpecs = [
  ['quay','Fener Meydanı','Sahil konteynerlerinin arasındaki açık meydan.', 'coast', 64, [[-19,-17,5],[19,17,5],[-17,21,4],[17,-21,4],[0,0,6]]],
  ['reactor','Akı Reaktörü','Karşılıklı reaktör kuleleri çevresinde düello.', 'cyber', 58, [[0,22,4],[0,-22,4],[22,0,4],[-22,0,4],[-10,-10,3],[10,10,3]]],
  ['observatory','Ay Rasathanesi','Ay üslerinin çevresinde geniş bir çarpışma alanı.', 'space', 70, [[-24,-13,6],[24,-13,6],[0,27,6],[0,0,4],[-31,21,3],[31,21,3]]]
];
export const ARENAS = arenaSpecs.map(([id,name,description,theme,radius,points],i) => {
  const ring = (count,r,offset) => Array.from({length:count}, (_, k) => {
    const a = k*2*Math.PI/count + offset;
    return {x:Math.cos(a)*r,z:Math.sin(a)*r};
  });
  return {id,name,description,theme,palette:palette(theme),radius,width:radius*2,music:12+i,tempo:140+i*4,
    obstacles:points.map(([x,z,r])=>({x,z,r,radius:r})),boxes:ring(9,radius*0.62,i*0.19),
    coins:ring(12,radius*0.79,0.2),spawns:ring(12,radius*0.84,Math.PI/2)};
});
