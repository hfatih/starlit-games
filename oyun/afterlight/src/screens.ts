import { buildings, crops, items, jobs, people, recipes, regions, story, technology, titleFor, traders, vehicleStats, weapons, type Stock, type WeaponId } from './data';
import type { Game } from './game';
import { addToBag, capacity, has, pay, put, take, takeFromBag, weight } from './inventory';
import type { Spot } from './locations';
import { infectionName } from './player';
import { consumeOrPlant, contractFor, craftAllowed, defenseAt, delivery, foodAt, harvest, maxHP, powerAt, recruit, repair, research, salvage, trade, tradePrice, upgrade } from './settlement';
import type { Build } from './state';
import { button, el, field, input, ledger, mapView, panel, prefs, row, select, stockLabel, tile, worldForm, type Action } from './ui';

export class Screens {
  private category=0;
  private filter=0;
  constructor(readonly game:Game){}
  private get run(){return this.game.run;}
  private back:Action=['Oyuna Dön',()=>this.game.lock(),true];
  private show(tag:string,name:string,body:Node|string,actions:Action[]=[this.back],wide=false){
    this.game.overlay(()=>this.game.pause());
    panel(tag,name,body,actions,wide);
  }
  newWorld(){
    const g=this.game,f=worldForm((name,seed,d)=>g.newWorld(name,seed,d));
    g.overlay(()=>g.home());
    panel('AFTERLIGHT / YENİ KAYIT','Yeni Dünya',f.body,[['Dünyayı Başlat',f.begin,true],['Geri',()=>g.home()]]);
  }
  worlds(){
    const g=this.game;
    g.overlay(()=>g.home());
    const box=el('div'),records=el('div','rows'),status=el('p','status-line','Dünyalar yükleniyor…');
    const upload=el('label','file-button','JSON İçe Aktar'),file=input('file');
    file.accept='.json,application/json';upload.append(file);
    box.append(records,upload,status);
    panel('AFTERLIGHT / KAYITLAR','Dünyalar',box,[['Yeni Dünya',()=>this.newWorld(),true],['Geri',()=>g.home()]]);
    const fill=async()=>{
      const saved=await g.saves.list();g.saved=saved;records.replaceChildren();
      status.textContent=g.saves.persisted?'':'Kalıcı kayıt kısıtlı. JSON ile yedek alabilirsin.';
      if(!saved.length)records.append(el('p','','Henüz kayıtlı dünya yok.'));
      for(const run of saved){
        const timestamp=new Date(run.updated).toLocaleString('tr-TR');
        records.append(row(run.name,(run.dead?'ÖLÜ · ':'')+run.difficulty.label+' · '+run.seed+' · '+timestamp,[
          ['Aç',()=>g.load(run),true],['Dışa Aktar',()=>g.saves.download(run)],
          ['Sil',()=>{
            g.overlay(()=>this.worlds());
            panel('AFTERLIGHT / KAYITLAR','Dünya silinsin mi?',run.name+' ve yerel yedeği silinecek.',[
              ['Sil',()=>{void g.saves.remove(run.id).then(()=>this.worlds());},true],['Vazgeç',()=>this.worlds()],
            ]);
          }],
        ]));
      }
    };
    file.onchange=async()=>{
      const f=file.files?.[0];if(!f)return;
      try{await g.saves.import(f);await fill();status.textContent='Dünya ayrı bir yuvaya içe aktarıldı.';}
      catch(e){status.textContent=e instanceof Error?e.message:'Dosya içe aktarılamadı.';}
      file.value='';
    };
    void fill();
  }
  settings(back:()=>void){
    this.game.overlay(back);
    panel('AFTERLIGHT / SİSTEM','Ayarlar',prefs(this.game.options,()=>this.game.optionsChanged()),[
      ['Geri',back,true],['Katkılar',()=>{
        this.game.overlay(()=>this.settings(back));
        panel('AFTERLIGHT / KATKILAR','Oyun Hakkında','Afterlight, Starlit Games için özgün olarak hazırlandı. Dünya, karakterler ve sesler çalışma sırasında üretilir. Three.js, MIT lisansıyla dağıtılır.',[['Geri',()=>this.settings(back),true]]);
      }],
    ]);
  }
  pause(message:string){
    const g=this.game,b=el('div'),status=el('p','status-line');b.append(el('p','',message),status);
    panel('AFTERLIGHT / DURAKLATILDI','Oyun duraklatıldı',b,[
      ['Devam Et',()=>g.lock(),true],
      ['Kaydet',()=>{void g.save().then(()=>status.textContent=g.saves.persisted?'Dünya kaydedildi.':'Bu sekmede kayıt var. JSON yedeği alabilirsin.');}],
      ['JSON Yedek',()=>{void g.save().then(()=>g.saves.download(g.run));}],
      ['Ayarlar',()=>this.settings(()=>g.pause())],['Ana Menü',()=>{void g.save().then(()=>g.home());}],
    ]);
  }
  inventory(){
    const g=this.game,p=this.run.player,body=el('div');
    if(!p.bag[g.selected])g.selected=Object.keys(p.bag)[0]||'';
    const groups=['Tümü','Malzeme','Yiyecek','İçecek','Tıbbi','Silah','Mühimmat','Kıyafet','Tohum','Araç','Görev'];
    body.append(field('Eşyaları süz',select(groups,this.filter,i=>{this.filter=i;this.inventory();})),
      el('p','',weight(p.bag).toFixed(1)+' / '+capacity(p)+' kg'));
    const grid=el('div','grid');
    const ids=Object.keys(p.bag).filter(id=>items[id]&&(!this.filter||items[id].group===groups[this.filter])).sort((a,b)=>items[a].name.localeCompare(items[b].name,'tr'));
    for(const id of ids)grid.append(tile(id,p.bag[id],id===g.selected,()=>{g.selected=id;this.inventory();}));
    body.append(grid);
    const id=g.selected,item=items[id];
    if(item){
      const d=el('div','details');
      d.append(el('p','',item.name+' · '+item.weight.toFixed(2)+' kg/adet'),el('p','',item.desc));
      const actions=el('div','row-actions');
      if(['Tıbbi','Yiyecek','İçecek'].includes(item.group)||id==='battery'){
        actions.append(button('Kullan',()=>{g.consume(id);this.inventory();},true));
      }
      if(id in weapons){
        actions.append(button(p.active===id?'Kuşanıldı':'Kuşan',()=>{g.equip(id as WeaponId);this.inventory();},true,p.active===id));
        actions.append(button('Onar · 1 Hurda',()=>{
          if(take(p.bag,'scrap',1)){p.condition[id]=Math.min(100,(p.condition[id]??100)+42);g.mark();this.inventory();}
        },false,(p.condition[id]??100)>=100||!p.bag.scrap));
      }
      if(item.slot){
        actions.append(button(p.gear[item.slot]===id?'Çıkar':'Giy',()=>{
          if(p.gear[item.slot!]===id)delete p.gear[item.slot!];else p.gear[item.slot!]=id;
          g.mark();this.inventory();
        },true));
      }
      actions.append(button('1 Bırak',()=>{g.drop(id,1);this.inventory();}),button('Yarısını Bırak',()=>{g.drop(id,Math.floor(p.bag[id]/2));this.inventory();},false,p.bag[id]<2));
      d.append(actions);body.append(d);
    }
    const hot=el('div','row-actions');
    hot.append(el('p','','Silahı bir kısayola sürükle'));
    for(let i=0;i<6;i++){
      const s=button(String(i+1)+' · '+(weapons[p.hotbar[i]]?.name||'Boş'),()=>{
        if(g.selected in weapons&&p.bag[g.selected])assign(g.selected);
        else if(p.hotbar[i]){g.equip(p.hotbar[i]);this.inventory();}
      });
      const assign=(id:string)=>{
        if(!(id in weapons)||!p.bag[id])return;
        const old=p.hotbar.indexOf(id as WeaponId);
        if(old>=0&&i<p.hotbar.length)[p.hotbar[old],p.hotbar[i]]=[p.hotbar[i],p.hotbar[old]];
        else if(old<0)p.hotbar[Math.min(i,p.hotbar.length)]=id as WeaponId;
        g.mark();this.inventory();
      };
      s.ondragover=e=>e.preventDefault();
      s.ondrop=e=>{e.preventDefault();assign(e.dataTransfer?.getData('text/afterlight-item')||'');};hot.append(s);
    }
    body.append(hot);
    this.show('AFTERLIGHT / ENVANTER','Envanter',body,[this.back,['Donanım',()=>this.character()],['Üretim',()=>this.craft()]],true);
  }
  character(){
    const g=this.game,p=this.run.player,body=el('div');
    body.append(ledger([
      ['Sağlık',Math.ceil(p.hp)],['Vücut ısısı',p.temp.toFixed(1)+'°C'],['Enerji',Math.ceil(p.fatigue)+'%'],
      ['Kanama',Math.ceil(p.bleeding)+'%'],['Ağrı',Math.ceil(p.pain)+'%'],['Islaklık',Math.ceil(p.wet)+'%'],
      ['Enfeksiyon',infectionName(p)],['Maruziyet',Math.ceil(p.infection)+'%'],
    ]));
    for(const slot of ['Baş','Mont','Pantolon','Eldiven','Bot','Maske','Zırh','Çanta']){
      const id=p.gear[slot],options=Object.keys(p.bag).filter(i=>items[i]?.slot===slot&&i!==id);
      body.append(row(slot,id?titleFor(id):'Boş',[
        ...options.map(i=>[titleFor(i),()=>{p.gear[slot]=i;g.mark();this.character();}] as Action),
        ['Çıkar',()=>{delete p.gear[slot];g.mark();this.character();},false,!id],
      ]));
    }
    this.show('AFTERLIGHT / SAĞLIK VE DONANIM','Karakter',body,[this.back,['Envanter',()=>this.inventory()]]);
  }
  craft(){
    const g=this.game,body=el('div'),list=el('div','rows');
    const tabs=['Tümü','Silah','Mühimmat','Tıbbi','Yiyecek','Kıyafet','Malzeme','İçecek'];
    body.append(field('Tarifler',select(tabs,this.category,i=>{this.category=i;this.craft();})),list);
    for(const [i,recipe] of recipes.entries()){
      const item=items[Object.keys(recipe.out)[0]];
      if(this.category&&item.group!==tabs[this.category])continue;
      const block=craftAllowed(this.run,recipe),station=recipe.station?(buildings[recipe.station]?.name||'Tezgâh'):'Elle';
      list.append(row(stockLabel(recipe.out),stockLabel(recipe.cost)+' · '+station+(recipe.tech?' · '+technology[recipe.tech].name:''),[
        [block||'Üret',()=>g.startCraft(i),true,!!block],
      ]));
    }
    this.show('AFTERLIGHT / ÜRETİM','Üretim',body,[this.back,['Teknoloji',()=>this.technology()],['Envanter',()=>this.inventory()]]);
  }
  technology(){
    const g=this.game,list=el('div','rows');
    for(const [id,t] of Object.entries(technology)){
      const unlocked=this.run.tech.includes(id);
      list.append(row(t.name,t.desc+' Gerekenler: '+stockLabel(t.cost),[
        [unlocked?'Öğrenildi':'Araştır',()=>{
          if(research(this.run,id)){g.mark();this.technology();}
          else {g.tell('Bir tezgâha yaklaş ve malzemeyi kontrol et.');this.game.lock();}
        },true,unlocked||!has(this.run.player.bag,t.cost)],
      ]));
    }
    this.show('AFTERLIGHT / ATÖLYE','Teknoloji',list,[this.back,['Üretim',()=>this.craft()]]);
  }
  build(){
    const g=this.game,body=el('div'),list=el('div','rows');
    body.append(el('p','','Parçayı seç. Oyun alanında gölgeyi yerleştir ve E’ye bas.'),list);
    for(const [id,b] of Object.entries(buildings)){
      const locked=b.tech&&!this.run.tech.includes(b.tech);
      list.append(row(b.name,stockLabel(b.cost)+(locked?' · '+technology[b.tech!].name:''),[
        [locked?'Araştırma gerekli':'Seç',()=>g.chooseBuild(id),true,!!locked||!has(this.run.player.bag,b.cost)],
      ]));
    }
    this.show('AFTERLIGHT / YERLEŞİM','İnşa',body,[this.back,['Teknoloji',()=>this.technology()]]);
  }
  map(){
    const body=el('div');body.append(mapView(this.run,()=>this.game.mark()),el('p','','Açık yeşil nokta konumun, kare yatağın. İşaret eklemek veya silmek için haritaya tıkla.'));
    this.show('AFTERLIGHT / KEŞİF','Vadi Haritası',body,[this.back,['Günlük',()=>this.journal()]],true);
  }
  journal(){
    const run=this.run,body=el('div');
    for(const [i,mission] of story.entries()){
      const active=i===run.plotStory;
      body.append(row(mission.name,run.storyDone.includes(i)?'Tamamlandı':active?mission.text:'Radyo zincirinde ilerle.',[]));
    }
    if(run.contract){
      const r=regions.find(a=>a[0]===run.contract!.region);
      body.append(el('p','','Tedarik · '+r?.[1]+' · '+titleFor(run.contract.item)+' × '+run.contract.count+' · '+(run.contract.received?'Radyoya dön':'Bölgeyi ziyaret et')));
    }
    if(run.plotStory===story.length)body.append(el('p','','Ana görev zinciri tamamlandı. Radyo tedarik çağrıları, yeni keşifler ve sürü saldırıları sürüyor.'));
    this.show('AFTERLIGHT / KAYIT DEFTERİ','Görev Günlüğü',body,[this.back,['Harita',()=>this.map()]]);
  }
  container(spot:Spot,stock:Stock,dropped=false){
    const g=this.game,body=el('div'),name=spot.label||'Bulunan Malzemeler',status=el('p','status-line');
    const load=(id:string,n:number,refresh=true)=>{
      const picked=g.moveToBag(stock,id,n);
      if(!picked){status.textContent='Bu eşya için çantada yer yok.';return false;}
      if(spot.id==='starter')this.run.flags.starter=true;
      if(!dropped){
        this.run.containers[spot.id]=stock;
        if(!Object.keys(stock).length)g.world.consume({...spot,y:spot.y||0});
      }
      this.run.drops=this.run.drops.filter(d=>Object.keys(d.stock).length);
      if(refresh){g.world.sync();g.checkPrologue();this.container(spot,stock,dropped);}
      return true;
    };
    body.append(el('p','','Çanta '+weight(this.run.player.bag).toFixed(1)+' / '+capacity(this.run.player)+' kg'));
    const list=el('div','rows');
    for(const [id,n] of Object.entries(stock)){
      list.append(row(titleFor(id)+' × '+n,items[id]?.desc||'',[['1 Al',()=>load(id,1)],['Tümünü Al',()=>load(id,n),true]]));
    }
    if(!Object.keys(stock).length)list.append(el('p','','Kutu boş.'));
    body.append(list,status);
    this.show('AFTERLIGHT / MALZEME',name,body,[this.back,['Hepsini Al',()=>{
      let moved=false;
      for(const [id,n] of Object.entries(stock))if(load(id,n,false))moved=true;
      if(moved){g.world.sync();g.checkPrologue();this.container(spot,stock,dropped);}
    },false,!Object.keys(stock).length]]);
  }
  stash(name:string,stock:Stock,max=Infinity,back?:()=>void){
    const g=this.game,p=this.run.player,body=el('div');
    const cols=el('div','columns'),left=el('div'),right=el('div');
    left.append(el('h3','','Depo'));right.append(el('h3','','Çanta'));
    const rebuild=()=>{g.world.sync();g.mark();this.stash(name,stock,max,back);};
    const deposit=(id:string,n:number)=>{
      const given=put(stock,id,Math.min(n,p.bag[id]||0),max);
      if(given){takeFromBag(p,id,given);rebuild();}
    };
    const withdraw=(id:string,n:number)=>{if(g.moveToBag(stock,id,n))rebuild();};
    for(const [id,n] of Object.entries(stock))left.append(row(titleFor(id)+' × '+n,'',[[n>1?'1 Al':'Al',()=>withdraw(id,1)],['Tümü',()=>withdraw(id,n)]]));
    for(const [id,n] of Object.entries(p.bag))right.append(row(titleFor(id)+' × '+n,'',[['Koy',()=>deposit(id,1)],['Tümü',()=>deposit(id,n)]]));
    const bindDrop=(el:HTMLElement,move:(id:string,n:number)=>void)=>{
      el.ondragover=e=>e.preventDefault();el.ondrop=e=>{e.preventDefault();move(e.dataTransfer?.getData('text/afterlight-item')||'',1);};
    };
    bindDrop(left,deposit);bindDrop(right,withdraw);
    const makeDraggable=(el:HTMLElement,values:string[])=>[...el.querySelectorAll<HTMLDivElement>('.row')].forEach((r,i)=>{
      r.draggable=true;r.ondragstart=e=>e.dataTransfer?.setData('text/afterlight-item',values[i]);
    });
    makeDraggable(left,Object.keys(stock));makeDraggable(right,Object.keys(p.bag));
    cols.append(left,right);body.append(el('p','',weight(stock).toFixed(1)+' kg depoda · '+weight(p.bag).toFixed(1)+' kg çantada'),cols);
    this.show('AFTERLIGHT / DEPO',name,body,back?[['Geri',back,true],this.back]:[this.back],true);
  }
  structure(b:Build){
    const g=this.game,p=this.run.player,spec=buildings[b.type],body=el('div'),actions:Action[]=[this.back];
    body.append(ledger([['Dayanıklılık',Math.ceil(b.hp)+' / '+maxHP(b)],['Seviye',b.level]]));
    const utility=el('div','row-actions');
    const doOne=(name:string,fn:()=>boolean,disabled=false)=>utility.append(button(name,()=>{
      if(fn()){g.world.sync();g.mark();this.structure(b);}else{g.tell('Gerekli malzemeleri kontrol et.');g.lock();}
    },false,disabled));
    if(b.type==='door'||b.type==='gate'){
      doOne(b.open?'Kapat':'Aç',()=>{
        if(b.open&&Math.hypot(b.x-p.x,b.z-p.z)<1.1)return false;
        b.open=!b.open;g.audio.cue('door',b.x,b.z);return true;
      });
    }
    if(b.type==='chest'){
      utility.append(button('Sandığı Aç',()=>this.stash('Depo Sandığı',b.stock??={},70,()=>this.structure(b)),true));
    }
    if(['bench','forge','medic','fire'].includes(b.type))utility.append(button('Üretim',()=>this.craft()));
    if(b.type==='fire'||b.type==='generator'){
      const fuel=b.type==='fire'?'wood':'fuel';
      body.append(el('p','',b.charge?'Kalan süre '+Math.ceil(b.charge)+' sn':'Enerji kapalı.'));
      doOne(b.type==='fire'?'Odun ekle':'Yakıt ekle',()=>{
        if(!take(p.bag,fuel,1))return false;
        b.charge=(b.charge||0)+(b.type==='fire'?110:210);return true;
      },!p.bag[fuel]);
    }
    if(b.type==='collector'){
      body.append(el('p','','Toplanan su '+Math.floor(b.charge||0)+' / 8'));
      doOne('Suyu Al',()=>{
        const count=addToBag(p,'dirty',Math.floor(b.charge||0));
        b.charge=(b.charge||0)-count;return count>0;
      },(b.charge||0)<1);
    }
    if(b.type==='bed')utility.append(button('Uyu',()=>this.bed(b.x,b.z),true));
    if(b.type==='plot'||b.type==='greenhouse'){
      if(!b.crop)for(const c of crops)doOne(c.name+' ek',()=>consumeOrPlant(this.run,b,c.id),!p.bag[c.id+'Seed']);
      else {
        const c=crops.find(c=>c.id===b.crop!.id)!;
        const age=Math.min(1,(this.run.elapsed-b.crop.planted)/(c.time*(b.type==='greenhouse'?.77:1)));
        body.append(ledger([['Ürün',c.name],['Büyüme',Math.round(age*100)+'%'],['Su',Math.round(b.crop.water)+'%']]));
        doOne('Sula',()=>{
          const id=p.bag.dirty?'dirty':'water';
          if(!take(p.bag,id,1))return false;
          b.crop!.water=Math.min(100,b.crop!.water+43);return true;
        },(!p.bag.water&&!p.bag.dirty)||b.crop.water>89);
        doOne('Hasat Et',()=>harvest(this.run,b)>0,age<1);
      }
    }
    doOne('Onar',()=>repair(this.run,b),b.hp>=maxHP(b));
    doOne('Güçlendir',()=>upgrade(this.run,b),b.level>=3||!this.run.tech.includes('build')||!has(p.bag,{scrap:2,wood:2}));
    actions.push(['Sök',()=>{
      this.show('AFTERLIGHT / İNŞA','Parça sökülsün mü?','Geri kazanılan malzeme yerleşim stoğuna aktarılır.',[
        ['Sök',()=>{salvage(this.run,b);g.world.sync();g.mark();g.lock();},true],['Geri',()=>this.structure(b)],
      ]);
    }]);
    body.append(utility);
    this.show('AFTERLIGHT / YAPI',spec.name,body,actions);
  }
  bed(x:number,z:number){
    const g=this.game;
    this.show('AFTERLIGHT / DİNLENME','Dinlen', 'Dinlenmek enerjiyi yeniler ve burayı doğma noktası yapar.',[
      ['2 Saat',()=>{g.sleep(x,z,2);g.lock();},true],['6 Saat',()=>{g.sleep(x,z,6);g.lock();}],this.back,
    ]);
  }
  note(s:Spot){
    this.run.flags['note_'+s.id]=true;this.game.mark();
    this.show('AFTERLIGHT / ARŞİV',s.label||'Bulunan Not',s.variant||'');
  }
  survivor(id:string){
    const g=this.game,def=people.find(p=>p.id===id);if(!def)return;
    const run=this.run,member=run.survivors.find(s=>s.id===id),p=run.player;
    if(member){this.member(id);return;}
    const trusted=Boolean(run.flags['talk_'+id]);
    const body=el('div');body.append(el('p','',def.text),el('p','',def.personality+' · '+jobs[def.skill].name+' · İhtiyaç '+titleFor(def.want)));
    if(id==='baran'&&run.reputation<1)body.append(el('p','','Önce başka bir grupla itibar kazan.'));
    this.show('AFTERLIGHT / KARŞILAŞMA',def.name,body,[
      ['Yardım teklif et',()=>{
        run.flags['talk_'+id]=true;run.trust[id]=13;g.mark();this.survivor(id);
      },false,trusted],
      ['Katılmaya Davet Et',()=>{
        if(recruit(run,id)){
          if(id==='efe')g.mission(2);
          g.world.sync();g.mark();g.tell(def.name+' kampa katıldı.');this.member(id);
        }
      },true,!p.bag[def.want]||id==='baran'&&run.reputation<1],this.back,
    ]);
  }
  member(id:string){
    const g=this.game,m=this.run.survivors.find(s=>s.id===id),def=people.find(p=>p.id===id);
    if(!m||!def)return;
    const keys=Object.keys(jobs),body=el('div');
    body.append(ledger([['Sağlık',m.hp],['Moral',m.morale],['Güven',m.trust],['Tokluk',m.hunger],['Enerji',m.fatigue]]),
      field('Görev',select(keys.map(k=>jobs[k].name),keys.indexOf(m.job),i=>{m.job=keys[i];g.world.sync();g.mark();this.member(id);})),el('p','',jobs[m.job].desc));
    this.show('AFTERLIGHT / YERLEŞİM',def.name,body,[this.back,['Yerleşim',()=>this.settlement()]]);
  }
  settlement(){
    const run=this.run,body=el('div'),count=run.survivors.length;
    const morale=count?Math.round(run.survivors.reduce((s,n)=>s+n.morale,0)/count):'—';
    body.append(ledger([['Nüfus',count],['Erzak',foodAt(run)],['Su',run.supply.water||0],['Tıbbi malzeme',(run.supply.bandage||0)+(run.supply.medkit||0)],['Enerji',powerAt(run)],['Savunma',defenseAt(run)],['Moral',morale],['Vardiya tüketimi',count+' + '+count]]));
    for(const member of run.survivors){
      const p=people.find(p=>p.id===member.id);
      body.append(row(p?.name||member.id,jobs[member.job]?.name+' · Moral '+member.morale,[['Görev Ver',()=>this.member(member.id)]]));
    }
    if(!count)body.append(el('p','','Vadi sakinlerini bulup kampa davet et. Ada, Söğüt’ün güney yolunda.'));
    this.show('AFTERLIGHT / KAMP','Yerleşim',body,[
      this.back,['Kamp Stoğu',()=>this.stash('Kamp Stoğu',run.supply,Infinity,()=>this.settlement()),false,Math.hypot(run.player.x-run.player.bed.x,run.player.z-run.player.bed.z)>22],
      ['Teknoloji',()=>this.technology()],
    ],true);
  }
  radio(s:Spot){
    const g=this.game,run=this.run,body=el('div'),actions:Action[]=[this.back],p=run.player;
    const text=()=>s.variant==='story'?'Gönderici: Körçam vericisi. Çarşı yönünden kesintili konuşmalar alınıyor.':'Frekans 17. Suyaka, Kule 9 ve Atlas arasında tedarik hatları açık.';
    body.append(el('p','',text()));
    if(s.variant==='story'&&run.plotStory===1)actions.push(['Vericiyi Onar · 2 Parça',()=>{
      if(pay(p.bag,{parts:2})){g.mission(1);run.radio=1;g.audio.cue('radio');this.radio(s);}
    },true,!has(p.bag,{parts:2})]);
    if(s.variant==='story'&&run.plotStory===3)actions.push(['Atlas Dosyasını İlet',()=>{
      if(take(p.bag,'documents',1)){g.mission(3);run.radio=2;g.audio.cue('radio');this.radio(s);}
    },true,!p.bag.documents]);
    if(s.variant==='camp'&&run.plotStory===4)actions.push(['Savunma İşaretini Ver',()=>{
      g.combat.prepareRaid(run,true);g.lock();
    },true,!!run.raidEnd||run.flags.raidWarning]);
    if(run.contract){
      const c=run.contract, r=regions.find(x=>x[0]===c.region);
      body.append(el('p','','Tedarik · '+r?.[1]+' · '+titleFor(c.item)+' × '+c.count));
      actions.push(['Tedariki Teslim Et',()=>{
        if(delivery(run)){g.mark();g.tell('Tedarik hattı açık. İtibar kazandın.');this.radio(s);}
      },true,!c.received||!has(p.bag,{[c.item]:c.count})]);
    }else actions.push(['Çağrı Tara',()=>{
      contractFor(run);g.audio.cue('radio');g.mark();this.radio(s);
    }]);
    actions.push(['Ticaret Ağını Dinle',()=>{
      for(const id of ['river','outpost','research'])if(!run.discovered.includes(id))run.discovered.push(id);
      g.audio.cue('radio');g.mark();this.map();
    }]);
    this.show('AFTERLIGHT / FREKANS 17',s.label||'Radyo',body,actions);
  }
  trade(id:string){
    const g=this.game,run=this.run,merch=traders.find(m=>m.id===id);
    if(!merch)return;
    const body=el('div'),list=el('div','rows'),status=el('p','status-line');
    body.append(ledger([['İtibar',run.reputation.toFixed(1)],['Hurda',run.player.bag.scrap||0]]),list,status);
    for(const [item,base] of Object.entries(merch.stock)){
      const price=tradePrice(run,base,merch.base);
      list.append(row(titleFor(item),items[item].desc,[[price+' Hurda',()=>{
        if(trade(run,id,item)){g.mark();this.trade(id);}
        else status.textContent='Stok, itibar veya çanta kapasitesini kontrol et.';
      },false,!has(run.player.bag,{scrap:price})]]));
    }
    if(merch.base&&run.reputation<merch.base*.5)body.append(el('p','','Bu grup ticaret için daha fazla itibar bekliyor.'));
    this.show('AFTERLIGHT / TAKAS',merch.name,body);
  }
  vehicle(id:string){
    const g=this.game,run=this.run,v=run.vehicles[id];
    if(!v)return;
    const spec=vehicleStats[v.type],p=run.player,body=el('div');
    body.append(ledger([['Yakıt',v.fuel.toFixed(1)+' L'],['Motor',Math.round(v.hp)+'%'],['Lastikler',Math.round(v.tires)+'%']]));
    this.show('AFTERLIGHT / ULAŞIM',spec.name,body,[
      ['Araca Bin',()=>g.enterVehicle(id),true,v.hp<=0],
      ['Yakıt Ekle',()=>{if(take(p.bag,'fuel',1)){v.fuel=Math.min(45,v.fuel+12);g.mark();this.vehicle(id);}},false,!p.bag.fuel||v.fuel>=45],
      ['Motoru Onar',()=>{if(pay(p.bag,{scrap:2,parts:1})){v.hp=Math.min(100,v.hp+38);g.mark();this.vehicle(id);}},false,v.hp>=100||!has(p.bag,{scrap:2,parts:1})],
      ['Lastikleri Onar',()=>{if(pay(p.bag,{plastic:2})){v.tires=Math.min(100,v.tires+36);g.mark();this.vehicle(id);}},false,v.tires>=100||!has(p.bag,{plastic:2})],
      ['Bagaj',()=>this.stash('Araç Bagajı',v.stock,spec.storage,()=>this.vehicle(id))],this.back,
    ]);
  }
  gameOver(){
    const g=this.game,hard=this.run.difficulty.death==='hardcore';
    panel('AFTERLIGHT / SİNYAL KESİLDİ','Vadi sessiz kaldı',hard?'Bu dünyanın zorluğunda kalıcı ölüm etkin.':'Kampına dönüp vadide hayatta kalmaya devam edebilirsin.',[
      ['Yeniden Doğ',()=>g.respawn(),true,hard],['Ana Menü',()=>g.home()],['JSON Yedek',()=>g.saves.download(this.run)],
    ]);
  }
}
