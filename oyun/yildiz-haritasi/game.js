(() => {
  "use strict";
  const maps = [
    { name:"Uçurtma", points:[[249,107],[149,190],[342,190],[246,267],[192,320]], trail:"DBACDE" },
    { name:"Kırlangıç", points:[[72,122],[170,153],[248,202],[318,153],[428,122],[344,223],[248,310],[151,223]], trail:"GHABCDEF GCH".replace(/ /g,"") },
    { name:"Yelken", points:[[70,248],[209,248],[317,248],[431,248],[350,315],[142,315],[209,106],[317,142]], trail:"AGBCEBAFEDHCD" },
    { name:"Fener", points:[[247,98],[157,148],[247,147],[339,148],[174,224],[247,195],[318,224],[144,315],[350,315]], start:0,
      edges:["AB","BC","CA","AD","DC","CF","BE","EF","FG","DG","EH","HI","IG","BF","DF","EG"] }
  ];
  const letter = n => String.fromCharCode(65+n);
  const id = c => c.charCodeAt(0)-65;
  function prepare(map) {
    const pairs = map.edges || Array.from(map.trail.slice(1),(c,i)=>map.trail[i]+c);
    return pairs.map(pair => [id(pair[0]),id(pair[1])]);
  }
  function word(ctx, value, x, y, size, color, weight=600, align="left", face="system-ui, sans-serif") {
    ctx.font=weight+" "+size+"px "+face;ctx.fillStyle=color;ctx.textAlign=align;ctx.textBaseline="middle";ctx.fillText(value,x,y);
  }
  function rounded(ctx,x,y,w,h,r,color) {
    ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();
  }
  function star(ctx,x,y,r,color) {
    ctx.fillStyle=color;ctx.beginPath();
    for (let i=0;i<8;i++) {
      const a=i*Math.PI/4-Math.PI/2,rad=i%2 ? r*.32 : r;
      const px=x+Math.cos(a)*rad,py=y+Math.sin(a)*rad;
      if(i===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);
    }
    ctx.closePath();ctx.fill();
  }
  function circle(ctx,x,y,r,color,fill=true) {
    ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);
    if(fill){ctx.fillStyle=color;ctx.fill()}else{ctx.strokeStyle=color;ctx.stroke()}
  }
  window.makeGame = api => {
    let level=0,edges=[],route=[],used=[],focus=0,hinted=-1,hints=0,earned=0,clock=0,done=false,ended=false,message="";
    const board=()=>maps[level];
    const current=()=>route[route.length-1];
    const value=()=>Math.max(80,280+edges.length*8-hints*20);
    const finished=()=>used.every(Boolean);
    function reset() {
      edges=prepare(board());
      route=[board().start ?? id(board().trail[0])];used=edges.map(()=>false);focus=current();
      hinted=-1;hints=0;done=false;message="Işıklı yıldızdan başla.";
    }
    function neighbour(i,n) {
      const [a,b]=edges[i];return a===n?b:b===n?a:-1;
    }
    function canFinish(n,taken) {
      if(taken.every(Boolean))return true;
      for(let i=0;i<edges.length;i++) {
        const dest=neighbour(i,n);
        if(dest<0||taken[i])continue;
        taken[i]=true;const works=canFinish(dest,taken);taken[i]=false;
        if(works)return true;
      }
      return false;
    }
    function undo() {
      if(done||route.length===1)return;
      const last=route.pop(),prev=current();
      const i=edges.findIndex((_,j)=>used[j]&&neighbour(j,prev)===last);
      used[i]=false;focus=prev;hinted=-1;message="Son çizgi silindi.";
    }
    function hint() {
      if(done)return;
      for(let i=0;i<edges.length;i++){
        const dest=neighbour(i,current());if(dest<0||used[i])continue;
        const trial=used.slice();trial[i]=true;
        if(canFinish(dest,trial)){
          if(hinted!==dest)hints++;
          hinted=dest;focus=dest;message="Sırada "+letter(dest)+" yıldızı var.";return;
        }
      }
      message="Bu yol kapalı. Geri al.";
    }
    function advance(){
      if(!done||ended)return;
      if(level===maps.length-1){ended=true;api.end(true,"Dört takımyıldızın izini çıkardın!");return}
      level++;reset();
    }
    function select(dest){
      if(ended||done||dest<0||dest>=board().points.length)return;
      focus=dest;
      if(dest===current()){message="Komşu bir yıldız seç.";return}
      const i=edges.findIndex((_,j)=>neighbour(j,current())===dest);
      if(i<0||used[i]){message=i<0?"Bu iki yıldız bağlı değil.":"Bu çizgiden geçtin.";return}
      route.push(dest);used[i]=true;hinted=-1;
      if(finished()){
        done=true;earned+=value();api.score(earned);message="Harita tamamlandı.";
      } else if(!edges.some((_,j)=>!used[j]&&neighbour(j,dest)>=0))message="Çıkmaz. Son çizgiyi geri al.";
      else message="Bir sonraki yıldızı seç.";
    }
    function button(ctx,x,y,w,h,label,active=true,accent=false) {
      rounded(ctx,x,y,w,h,8,accent?"#e8b977":active?"#35465c":"#223045");
      word(ctx,label,x+w/2,y+h/2,15,accent?"#241d27":active?"#e2e8f2":"#94a1b4",720,"center");
    }
    function draw(ctx){
      const map=board(),point=map.points,h=450,w=720;
      ctx.save();
      const bg=ctx.createLinearGradient(0,0,w,h);bg.addColorStop(0,"#0c1729");bg.addColorStop(.57,"#17243c");bg.addColorStop(1,"#242238");
      ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
      const haze=ctx.createRadialGradient(180,196,2,180,196,240);haze.addColorStop(0,"#253f51");haze.addColorStop(1,"#14213700");ctx.fillStyle=haze;ctx.fillRect(0,54,479,310);
      for(let i=0;i<118;i++){
        const x=(i*137+19)%720, y=(i*i*11+i*23+11)%449,r=i%9===0?1.25:.7;
        circle(ctx,x,y,r,i%11===0?"#cdaad2":"#586b85");
      }
      word(ctx,"YILDIZ ATLASI",26,22,11,"#a7bdcb",650,"left","monospace");
      word(ctx,map.name,24,52,31,"#f8e6cc",750);
      word(ctx,"HARİTA  "+String(level+1).padStart(2,"0")+" / 04",694,35,15,"#d9ccb3",650,"right","monospace");
      ctx.strokeStyle="#41516a";ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(19,77,456,274,12);ctx.stroke();
      ctx.save();ctx.beginPath();ctx.roundRect(20,78,454,272,12);ctx.clip();
      ctx.strokeStyle="#345064";ctx.globalAlpha=.43;ctx.lineWidth=.8;
      for(let i=0;i<4;i++){ctx.beginPath();ctx.ellipse(243,212,80+i*60,56+i*39,-.21,0,Math.PI*2);ctx.stroke()}
      ctx.restore();
      edges.forEach(([a,b],i)=>{
        ctx.beginPath();ctx.moveTo(...point[a]);ctx.lineTo(...point[b]);
        ctx.lineWidth=used[i]?4:2.5;ctx.strokeStyle=used[i]?"#fbc77b":"#6e879d";ctx.setLineDash(used[i]?[]:[5,5]);ctx.stroke();
      });ctx.setLineDash([]);
      point.forEach(([x,y],i)=>{
        const live=i===current(),has=route.includes(i),hintedHere=i===hinted;
        if(live||hintedHere){
          const r=23+Math.sin(clock*2.7)*2;
          ctx.lineWidth=1.7;circle(ctx,x,y,r,hintedHere?"#95e6ce":"#eab97a",false);
        }
        if(focus===i&&!live&&!hintedHere){ctx.lineWidth=1.5;ctx.setLineDash([3,3]);circle(ctx,x,y,19,"#a8d6ec",false);ctx.setLineDash([])}
        circle(ctx,x,y,14,live?"#f9ca81":has?"#705c49":"#263a50");
        ctx.lineWidth=1.4;circle(ctx,x,y,14,live?"#ffe7ae":hintedHere?"#9be6ce":has?"#e3ba85":"#a3c0cf",false);
        word(ctx,letter(i),x,y+.6,15,live?"#302b27":"#eff1e8",750,"center","monospace");
      });
      rounded(ctx,489,77,211,274,12,"#202e43");
      star(ctx,513,102,10,"#f7c981");
      word(ctx,done?"HARİTA HAZIR":"GÖZLEM DEFTERİ",531,102,12,"#e8c89d",700,"left","monospace");
      word(ctx,String(route.length-1).padStart(2,"0")+" / "+String(edges.length).padStart(2,"0"),506,144,32,"#fcf0d9",750,"left","monospace");
      word(ctx,"çizgi birleştirildi",508,170,14,"#b7c8d5");
      rounded(ctx,507,191,173,6,3,"#475368");
      if(route.length>1)rounded(ctx,507,191,173*(route.length-1)/edges.length,6,3,"#f3c682");
      word(ctx,"Bulunduğun yıldız",508,221,13,"#b9cbd4");word(ctx,letter(current()),678,221,20,"#f5d08e",800,"right","monospace");
      if(done)button(ctx,505,249,179,78,level===3?"Atlası bitir":"Sonraki harita",true,true);
      else {button(ctx,505,247,179,40,"↶  Geri al",route.length>1);button(ctx,505,295,179,40,"İpucu",true)}
      word(ctx,message,25,378,18,"#f8dfb6",720);
      word(ctx,"Her çizgiden bir kez geç. Aynı yıldıza tekrar dönebilirsin.",25,408,15,"#c4d3df",520);
      word(ctx,"Yıldıza dokun veya harfine bas.  •  Z geri alır, J ipucu verir.",25,431,13,"#a9baca",520);
      ctx.restore();
    }
    function key(k){
      if(ended)return;
      if(done){if(["enter"," "].includes(k))advance();return}
      if(k==="backspace"||k==="z"){undo();return}
      if(k==="?"||k==="j"){hint();return}
      if(k==="enter"||k===" "){select(focus);return}
      if(/^[a-i]$/.test(k)){select(id(k.toUpperCase()));return}
      const d={arrowleft:[-1,0],arrowright:[1,0],arrowup:[0,-1],arrowdown:[0,1]}[k];if(!d)return;
      const p=board().points,base=p[focus];
      let best=Infinity;
      p.forEach(([x,y],i)=>{
        const dx=x-base[0],dy=y-base[1],along=dx*d[0]+dy*d[1];
        if(along<=0)return;
        const rating=Math.abs(dx*d[1]-dy*d[0])*3+Math.hypot(dx,dy);
        if(rating<best){best=rating;focus=i}
      });
    }
    function press(x,y){
      if(ended)return;
      if(done){if(x>=505&&x<=684&&y>=249&&y<=327)advance();return}
      if(x>=505&&x<=684){if(y>=247&&y<=287)undo();else if(y>=295&&y<=335)hint();return}
      let nearest=-1,dist=28;
      board().points.forEach(([a,b],i)=>{const delta=Math.hypot(a-x,b-y);if(delta<dist){dist=delta;nearest=i}});
      if(nearest>=0)select(nearest);
    }
    reset();
    return {draw,press,key,update(dt){clock=(clock+Math.min(dt,.1))%100}};
  };
})();
