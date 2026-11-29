import {TRACKS,CUPS,ARENAS,ITEMS} from '../data/index.js';
import {ACHIEVEMENTS} from '../profile/profile.js';
import {html,byId,fmt,icon,timer,tiles,empty,color} from './components.js';
import {keyNames} from './preferences.js';
import {MODES} from './setup.js';

const trophies={platinum:'Platin',gold:'Altın',silver:'Gümüş',bronze:'Bronz'};
const columns=(names,rows)=>'<div class="tv-table-wrap"><table class="tv-table"><thead><tr>'+names.map(t=>'<th scope="col">'+html(t)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(v=>'<td>'+html(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
function recordPage(ctx) {
  const {stats:s,records,cups,history}=ctx.profile.data;
  const top=tiles([['Yarış',fmt(s.races)],['Galibiyet',fmt(s.wins)],['Podyum',fmt(s.podiums)],['Tamamlanan pist',s.completedTracks.length+' / '+TRACKS.length]]);
  const nav='<nav class="tv-tabs" aria-label="İstatistik kategorileri">'+Object.entries({records:'Pist rekorları',career:'Kariyer',cups:'Kupalar',history:'Son yarışlar'}).map(([key,label])=>'<button data-stats-tab="'+key+'" aria-pressed="'+(ctx.statsTab===key)+'">'+label+'</button>').join('')+'</nav>';
  let body='';
  if(ctx.statsTab==='records') body=columns(['Pist','En iyi tur','En iyi yarış','Zamana karşı','Madalya'],TRACKS.map(t=>{const r=records[t.id];return [t.name,timer(r?.bestLap),timer(r?.bestTime),timer(r?.timeTrial),trophies[r?.medal]||'—'];}));
  if(ctx.statsTab==='career') body=tiles([['Sürüş süresi',Math.floor((s.playTime||0)/3600)+' sa '+Math.floor((s.playTime||0)%3600/60)+' dk'],['En yüksek hız',fmt(Math.round(s.bestSpeed))+' km/sa'],['Drift mesafesi',fmt(Math.round(s.driftDistance))+' m'],['Toplanan jeton',fmt(s.coins)],['Kullanılan eşya',fmt(s.itemsUsed)],['İsabet',fmt(s.hits)],['Kestirme',fmt(s.shortcuts)],['Akrobasi',fmt(s.tricks)]]);
  if(ctx.statsTab==='cups') body=columns(['Kupa','Tamamlama','Puan','Sıra','Kupa derecesi'],CUPS.map(c=>{const r=cups[c.id];return[c.name,fmt(r?.completed),r?.points??'—',r?.position?r.position+'.':'—',trophies[r?.trophy]||'—'];}));
  if(ctx.statsTab==='history') body=history.length?columns(['Pist / arena','Mod','Sıra','Süre','Kazanç'],history.slice(-20).reverse().map(r=>[[...TRACKS,...ARENAS].find(t=>t.id===r.trackId)?.name||'Pist',MODES[r.mode]?.[0] || 'Yarış',r.position+'.',timer(r.time),fmt(r.reward)])):empty('Bir yarışı tamamladığında sonuçların burada görünür.');
  return {body:top+nav+body};
}
function achievementPage(ctx) {
  const d=ctx.profile.data;
  const missions='<section><h3 class="tv-subheading">Günlük görevler</h3><div class="tv-missions">'+d.daily.missions.map(m=>{
    const progress=Math.min(m.goal,m.progress);
    return '<article><small>'+fmt(progress)+' / '+fmt(m.goal)+'</small><strong>'+html(m.name)+'</strong><progress value="'+progress+'" max="'+m.goal+'"></progress><span>'+icon(m.claimed?'check':'coin',15)+' '+(m.claimed?'Ödül alındı':fmt(m.reward)+' jeton')+'</span></article>';
  }).join('')+'</div></section>';
  const badges='<h3 class="tv-subheading">Başarımlar <small>'+d.achievements.length+' / '+ACHIEVEMENTS.length+'</small></h3><div class="tv-achievements">'+ACHIEVEMENTS.map(a=>{
    const unlocked=d.achievements.includes(a.id);
    return '<article class="'+(unlocked?'is-earned':'')+'"><i>'+icon(unlocked?'trophy':'lock',22)+'</i><div><h4>'+html(a.name)+'</h4><p>'+html(a.description)+'</p><small>'+icon(unlocked?'check':'coin',13)+' '+(unlocked?'Kazanıldı':fmt(a.reward)+' jeton')+'</small></div></article>';
  }).join('')+'</div>';
  return {body:missions+badges};
}
function tutorialPage(ctx) {
  const s=ctx.profile.data.settings;
  const steps=[
    ['Gaz ve kalkış','Geri sayımda son saniyeyi bekle. Gazı doğru anda açarsan başlangıç turbosu kazanırsın.','throttle'],
    ['Viraj çizgisi','Viraja dışarıdan yaklaş, iç noktaya yönel ve çıkışta yolu geniş kullan.','left','right'],
    ['Fren ve geri vites','Keskin dönüşten önce yavaşla. Durduktan sonra freni basılı tutarak geri git.','brake'],
    ['Drift','Yeterli hızda direksiyonu çevirirken drift tuşunu basılı tut. Kart kayarken direksiyonla açını ayarla.','drift','left','right'],
    ['Mini turbo','Kaymayı sürdürdükçe kıvılcımların seviyesi yükselir. Çıkışta drift tuşunu bırak ve turboyu kullan.','drift'],
    ['Eşya kullanımı','Pistteki parlayan kutulardan geç. Çark durunca eşyayı uygun anda kullan.','item'],
    ['Kestirmeler','Pistin kenarındaki alternatif şeritleri ara. Gevşek zeminde hız kaybını turbo ile azalt.'],
    ['Sıçrama ve akrobasi','Rampaya hızlı gir. Havada drift tuşuna yeniden basarak bir hareket yap ve iniş turbosu kazan.','drift'],
  ];
  const step=steps[ctx.tutorialStep];
  const body='<div class="tv-guide"><nav aria-label="Sürüş dersleri">'+steps.map((row,i)=>'<button data-lesson="'+i+'" aria-current="'+(i===ctx.tutorialStep?'step':'false')+'"><span>'+String(i+1).padStart(2,'0')+'</span>'+html(row[0])+'</button>').join('')+'</nav><article><small class="tv-overline">Sürüş dersi '+(ctx.tutorialStep+1)+' / '+steps.length+'</small><h3>'+html(step[0])+'</h3><p>'+html(step[1])+'</p><div class="tv-lesson-keys">'+step.slice(2).map(k=>'<kbd>'+html(keyNames(s,k))+'</kbd>').join('')+'</div>'+(ctx.tutorialStep<steps.length-1?'<button class="tv-secondary" data-lesson="'+(ctx.tutorialStep+1)+'">Sonraki ders</button>':'')+'</article></div><details class="tv-disclosure"><summary>Eşya rehberi</summary><div class="tv-item-guide">'+ITEMS.map(i=>'<div><i style="color:'+color(i.color)+'">'+html(i.icon)+'</i><span><b>'+html(i.name)+'</b><small>'+html(i.description)+'</small></span></div>').join('')+'</div></details>';
  return {body,action:'<button class="tv-primary" data-go="practice">'+icon('race',18)+' Antrenmana geç</button>'};
}
export function paddockContent(ctx) {
  if(ctx.page==='stats')return recordPage(ctx);
  if(ctx.page==='achievements')return achievementPage(ctx);
  if(ctx.page==='tutorial')return tutorialPage(ctx);
  return {body:'<article class="tv-credits"><div class="tv-credits-stamp" aria-hidden="true">'+icon('race',74)+'</div><h3>Turboverse Grand Prix</h3><p>Starlit Games için geliştirilen özgün bir tarayıcı kart yarışı.</p><dl class="tv-details"><div><dt>Oyun dünyası</dt><dd>Özgün pistler, pilotlar ve kart tasarımları</dd></div><div><dt>Görüntü</dt><dd>Three.js · WebGL</dd></div><div><dt>Ses ve müzik</dt><dd>Web Audio ile üretilen özgün sesler</dd></div><div><dt>Kayıt</dt><dd>Bu tarayıcıda yerel oyuncu profili</dd></div></dl></article>'};
}
