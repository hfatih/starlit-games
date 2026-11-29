export const ACHIEVEMENTS = [
  ['first-win','Damalı Bayrak','İlk yarışını kazan.',100,s=>s.wins>=1],
  ['clean-lap','Kusursuz Tur','Çarpışmadan bir tur tamamla.',60,s=>s.cleanLaps>=1],
  ['drift-master','Viraj Ustası','Toplam 1.000 metre drift yap.',140,s=>s.driftDistance>=1000],
  ['items','Cephanelik','Yarışlarda 14 eşya kullan.',85,s=>s.itemsUsed>=14],
  ['comeback','Geri Dönüş','En az altı pilotlu bir yarışı son sıradan başlayıp kazan.',140,s=>s.comebacks>=1],
  ['shortcut','Gizli Geçit','Bir kestirme keşfet.',60,s=>s.shortcuts>=1],
  ['cup','Kupa Şampiyonu','Bir Grand Prix kupası kazan.',180,s=>s.cupWins>=1],
  ['time-gold','Altın Kronometre','Zamana karşı altın madalya al.',150,s=>s.goldMedals>=1],
  ['battle','Arena Ustası','Bir arena mücadelesinde en yüksek skoru al.',120,s=>s.battleWins>=1],
  ['tracks','Dünya Turu','On iki pistin her birinde yarış bitir.',240,s=>s.completedTracks.length>=12],
  ['collector','Hazine Avcısı','Pistte bir gizli jeton bul.',75,s=>s.tokens>=1],
  ['trick','Hava Gösterisi','Sıçrayışta bir hareket tamamla.',60,s=>s.tricks>=1]
].map(([id,name,description,reward,check])=>({id,name,description,reward,check}));

const missions = [
  {id:'coins',name:'Pistte 12 kredi topla',goal:12,reward:70},
  {id:'races',name:'İki yarışı bitir',goal:2,reward:85},
  {id:'hits',name:'Üç isabet kaydet',goal:3,reward:100},
  {id:'driftDistance',name:'180 metre drift yap',goal:180,reward:90},
  {id:'boosts',name:'Dört turbo kullan',goal:4,reward:80},
  {id:'itemsUsed',name:'Beş eşya kullan',goal:5,reward:80},
  {id:'podiums',name:'Podyuma çık',goal:1,reward:100},
  {id:'tricks',name:'İki hava hareketi yap',goal:2,reward:95}
];
export function dailyMissions(saved, now=new Date()) {
  const date = [now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
  const day = Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/864e5);
  return {date,missions:[0,1,2].map((offset)=>{
    const spec = missions[(day*3+offset*3)%missions.length];
    const last = saved?.date===date && Array.isArray(saved.missions) ? saved.missions.find(m=>m?.id===spec.id) : null;
    const progress = Math.min(spec.goal,Math.max(0,Number(last?.progress)||0));
    return {...spec,progress,claimed:progress>=spec.goal && last?.claimed===true};
  })};
}
export function applyAwards(save, increments={}) {
  let bonus = 0;
  const achievements = [];
  for (const a of ACHIEVEMENTS) {
    if (!save.achievements.includes(a.id) && a.check(save.stats)) {
      save.achievements.push(a.id);
      achievements.push(a.name);
      bonus+=a.reward;
    }
  }
  save.daily = dailyMissions(save.daily);
  const missions = [];
  for (const mission of save.daily.missions) {
    mission.progress = Math.min(mission.goal,mission.progress+(increments[mission.id]||0));
    if (!mission.claimed && mission.progress>=mission.goal) {
      mission.claimed = true;
      missions.push(mission.name);
      bonus+=mission.reward;
    }
  }
  return {bonus,achievements,missions};
}
