import {icon} from './icons.js';
import {raceTime} from './hud.js';
import {html} from './components.js';

export function createSeries(cup){return {cup,stage:0,table:new Map(),closed:false}}
export function advanceSeries(series,standings){
  for(const row of standings){
    const entry=series.table.get(row.id)||{id:row.id,name:row.name,points:0,isPlayer:row.id===0};
    entry.points+=row.points;series.table.set(row.id,entry);
  }
  return [...series.table.values()].sort((a,b)=>b.points-a.points);
}
const medals={bronze:'Bronz',silver:'Gümüş',gold:'Altın',platinum:'Platin'};
function resultTable(rows,label){
  return '<div class="result-board"><table class="results-table"><thead><tr><th>Sıra</th><th>Pilot</th><th>'+label+'</th></tr></thead><tbody>'+rows.map(([pos,name,value,self])=>'<tr class="'+(self?'self':'')+'"><td>'+pos+'</td><td>'+html(name)+(self?' · Sen':'')+'</td><td>'+html(value)+'</td></tr>').join('')+'</tbody></table></div>';
}
export function resultDialog(race,reward,series,cupAward){
  const r=race.result,battle=r.mode==='battle',trial=r.mode==='time';
  const title=cupAward?cupAward.position+'. sıra · Kupa finali':r.eliminated?'Elendin':trial?'Zamana karşı':r.mode==='practice'?'Antrenman tamamlandı':r.position+'. sıra';
  const caption=series?series.cup.name+' · '+(series.stage+1)+' / 4':battle?race.layout.arena.name:race.track.name;
  const badges=[['Süre',raceTime(r.time)],...(r.bestLap?[['En iyi tur',raceTime(r.bestLap)]]:[]),...(battle?[['İsabet',r.battleScore]]:[]),['Jeton','+'+(reward.reward+(cupAward?.reward||0))]];
  let message='';
  if(r.mode==='challenge')message=r.challengeSuccess?'Görev tamamlandı.':'Görev hedefi tamamlanmadı.';
  if(trial)message=(reward.newRecord?'Yeni kişisel rekor. ':'')+(r.medal?medals[r.medal]+' madalya.':'');
  if(cupAward)message=(cupAward.trophy?medals[cupAward.trophy]+' kupa. ':'')+cupAward.points+' puan.';
  const finishRows=r.standings.map(row=>[row.position,row.name,battle?row.score:series?row.points:(row.time?raceTime(row.time):row.eliminated?'Elendi':'Pistte'),row.id===0]);
  const cupRows=cupAward?.standings.map((s,i)=>[i+1,s.name,s.points,s.isPlayer]);
  const achievements=[...(reward.achievements||[]),...(cupAward?.achievements||[])];
  return '<section class="race-dialog" role="dialog" aria-modal="true" aria-labelledby="result-title"><div class="result-trophy">'+icon(r.position<=3?'cup':'flag')+'</div><div class="eyebrow">'+html(caption)+'</div><h2 id="result-title">'+html(title)+'</h2>'+(message?'<p>'+html(message)+'</p>':'')+
  '<div class="result-badges">'+badges.map(([k,v])=>'<span>'+k+' <b>'+v+'</b></span>').join('')+'</div>'+
  ((r.racers>1)?resultTable(cupRows||finishRows,series?'Puan':battle?'İsabet':'Finiş'):'')+
  (achievements.length?'<p>Başarım · '+html(achievements.join(', '))+'</p>':'')+
  '<div class="race-actions"><button class="race-action primary" data-race-action="'+(series&&!cupAward?'next':'retry')+'">'+icon('flag')+(series&&!cupAward?'Sonraki etap':cupAward?'Yeni kupa':'Tekrar yarış')+'</button><button class="race-action" data-race-action="home">'+icon('home')+'Yarış merkezi</button></div></section>';
}
