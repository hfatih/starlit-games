window.makeGame = function makeNightMarket(api) {
  'use strict';
  const goods = [
    { name: 'Nar', tone: '#f36a6c', shadow: '#b43950' },
    { name: 'Armut', tone: '#c5cf76', shadow: '#809750' },
    { name: 'Mandalina', tone: '#ffab55', shadow: '#cd713c' }
  ];
  const prices = [[5,11,8],[11,7,9],[9,15,5],[7,13,14],[13,6,11],[15,14,7]];
  const stock = [0,0,0];
  let evening = 0, coins = 60, selected = 0, finished = false, time = 0;
  let notice = 'Yarın değer kazanacak meyveyi seç.';
  function units() {return stock.reduce((sum, n) => sum + n, 0);}
  function value() {return coins + stock.reduce((sum, n, i) => sum + n * prices[evening][i], 0);}
  function trade(index, buy) {
    if (finished) return;
    selected = index;
    const price = prices[evening][index];
    if (buy && units() >= 6) {notice = 'Kasa dolu. Önce meyve sat.'; return;}
    if (buy && coins < price) {notice = 'Bu alış için yeterli akçen yok.'; return;}
    if (!buy && stock[index] === 0) {notice = 'Bu meyveden kasanda yok.'; return;}
    stock[index] += buy ? 1 : -1;
    coins += buy ? -price : price;
    notice = goods[index].name + (buy ? ' alındı.' : ' satıldı.');
  }
  function advance() {
    if (finished) return;
    if (evening === prices.length - 1) {
      const finalValue = value();
      api.score(finalValue);
      finished = true;
      api.end(finalValue >= 130, 'Son satışlarla birlikte kasan ' + finalValue + ' akçe. Hedef 130 akçeydi.');
    } else {
      evening++;
      notice = evening === 5 ? 'Son gece. Kapatınca tüm meyveler bugünkü fiyata satılır.' : 'Yeni fiyatlar geldi. Yarınki talebi incele.';
      api.score(value());
    }
  }
  const left = i => 22 + 230 * i;
  function draw(c) {
    function box(x,y,w,h,col,r=0) {
      c.fillStyle = col;
      if (!r) c.fillRect(x,y,w,h);
      else {c.beginPath(); c.roundRect(x,y,w,h,r); c.fill();}
    }
    function disc(x,y,r,col) {
      c.fillStyle = col; c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill();
    }
    function words(s,x,y,size,color,align='left',weight=650) {
      c.fillStyle=color; c.font=weight+' '+size+'px system-ui,sans-serif'; c.textAlign=align; c.textBaseline='middle'; c.fillText(s,x,y);
    }
    function fruit(kind,x,y,s) {
      c.save(); c.translate(x,y); c.scale(s,s);
      const f=goods[kind];
      if (kind===1) {
        disc(0,7,15,f.shadow); disc(-1,5,15,f.tone); disc(-1,-4,9,f.tone);
      } else {
        disc(0,3,15,f.shadow); disc(-1,0,15,f.tone);
        if (kind===0) {c.fillStyle=f.tone; c.beginPath(); c.moveTo(-6,-13); c.lineTo(-8,-22); c.lineTo(-2,-18); c.lineTo(4,-22); c.lineTo(5,-13); c.fill();}
      }
      box(0,-18,2,7,'#593e44'); c.fillStyle='#81b58b'; c.beginPath(); c.ellipse(5,-17,6,3,-.5,0,Math.PI*2); c.fill();
      disc(-6,0,2.4,'#fff1be'); c.restore();
    }
    const sky=c.createLinearGradient(0,0,0,450); sky.addColorStop(0,'#292546'); sky.addColorStop(.54,'#58445c'); sky.addColorStop(1,'#292b3d');
    box(0,0,720,450,sky);
    for(let i=0;i<28;i++) disc((i*97+11)%719,(i*37+5)%130,1+(i%4===0)*.4,'#ffe4b8');
    disc(618,60,27,'#f4cb9a'); disc(629,53,25,'#302848');
    for(let i=0;i<16;i++){const x=i*49, h=16+(i*19)%29;box(x,92-h,43,h,'#393448'); box(x+11,93-h,3,6,'#a48676');}
    for(let i=0;i<9;i++){
      const x=i*88+10,y=33+13*Math.sin(i*.55), glow=.6+.1*Math.sin(time*2+i);
      box(x,y-32,1,35,'#8d7374'); c.globalAlpha=glow; disc(x,y,9,'#eb986a'); c.globalAlpha=1; disc(x,y,4,'#ffe4a7');
    }
    box(17,9,300,42,'#202036ee',9); words('GECE PAZARI',29,29,20,'#ffdfad'); words((evening+1)+'/6. gece',300,29,15,'#f8d4ba','right');
    box(17,85,686,44,'#23243beb',8);
    words('Cüzdan  '+coins+' akçe',31,107,18,'#ffdf9e'); words('Kasa  '+units()+' / 6',337,107,17,'#e6e1dd','center');words('Hedef  130 akçe',688,107,17,'#f1ddd6','right');
    goods.forEach((item,i)=>{
      const x=left(i), w=215, price=prices[evening][i];
      box(x,143,w,204,'#352d41',10);box(x+2,145,w-4,200,selected===i?'#725462':'#504151',8);
      for(let j=0;j<8;j++){const width=(w-6)/8;box(x+3+j*width,147,width,13,j%2?'#d48376':'#f5c8a2');}
      for(let j=0;j<5;j++)fruit(i,x+54+j*27,186+(j%2)*3,.9);
      box(x+24,195,w-48,13,'#876149',2);
      words(item.name,x+12,226,21,'#fff0da');words(price+' akçe',x+w-12,227,17,'#ffdda0','right');
      const change=evening===5?'Pazar kapanıyor':prices[evening+1][i]>price?'Yarın ↑ artacak':'Yarın ↓ düşecek';
      words(change,x+12,256,15,'#f1d6bf');words('×'+stock[i],x+w-12,255,16,'#ffe9d5','right');
      box(x+9,285,95,48,'#bee2c3',6); box(x+111,285,95,48,'#e3aa8f',6);
      words('Al',x+56,309,18,'#2a393e','center');words('Sat',x+158,309,18,'#493442','center');
    });
    box(17,359,686,72,'#242438',9);
    words(notice,27,378,13,'#ffdfaf');words('1–3 seç  ·  A al  ·  S sat  ·  Enter ilerle',27,409,14,'#d6c8d8');
    box(505,379,186,43,'#f3ca86',7);words(evening===5?'Pazarı kapat':'Sonraki gece',598,400,16,'#382e36','center',780);
  }
  api.score(60);
  return {
    draw, update(dt){time+=dt;},
    press(x,y){
      if(finished)return;
      if(x>=505&&x<=691&&y>=379&&y<=422){advance();return;}
      for(let i=0;i<3;i++){const dx=x-left(i);if(dx>=0&&dx<215&&y>=143&&y<=347){selected=i;if(y>=285&&y<=333){if(dx>=9&&dx<=104)trade(i,true);if(dx>=111&&dx<=206)trade(i,false);}return;}}
    },
    key(k){if(/^[1-3]$/.test(k))selected=Number(k)-1; else if(k==='a')trade(selected,true);else if(k==='s')trade(selected,false);else if(k==='enter')advance();}
  };
};
