import {icon} from './icons.js';

const modes = [
  ['gp','Grand Prix','Dört pistte kupaya yarış.','cup','cup','#ffca71'],
  ['quick','Hızlı Yarış','Pistini seç, start çizgisine geç.','quick','bolt','#86eed2'],
  ['time','Zamana Karşı','Kendi tur rekorunu geç.','time','clock','#9dcaff'],
  ['battle','Savaş Arenası','Güçlendirmeleri topla, puan kazan.','battle','target','#e9a7fa'],
  ['versus','Özel Yarış','Turları, rakipleri ve kuralları belirle.','versus','flag','#9dcaff'],
  ['challenge','Mücadele','Özel yarış görevlerini tamamla.','challenge','star','#ffca71'],
  ['practice','Antrenman','Direksiyon ve drift çalış.','practice','road','#86eed2'],
  ['tutorial','Sürüş Rehberi','Kontrolleri ve yarış tekniklerini öğren.','guide','gamepad','#e9a7fa'],
];
export function setupModeGrid(){
  let page=0;
  const draw=()=>{
    document.querySelector('#page-num').textContent=String(page+1).padStart(2,'0');
    document.querySelector('#mode-grid').innerHTML=modes.slice(page*4,page*4+4).map(([key,title,detail,pic,symbol,tint])=>
      '<button class="mode-card" data-open="'+key+'" style="--tint:'+tint+'"><span class="mode-pic"><img src="./art/'+pic+'.webp" alt=""><span class="mode-icon">'+icon(symbol)+'</span></span><span class="mode-caption"><strong>'+title+'</strong><span>'+detail+'</span></span></button>'
    ).join('');
  };
  document.querySelector('#mode-prev').onclick=document.querySelector('#mode-next').onclick=()=>{page=1-page;draw()};
  draw();
}
