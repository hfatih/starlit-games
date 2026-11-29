(() => {
  "use strict";
  const side=57, left=67, top=92, cols=7, rows=5;
  const levels=[
    {name:"İlk yansıma",start:3,goal:1,mirrors:[[2,3,0],[2,1,0],[5,4,1]]},
    {name:"Kırık mercek",start:0,goal:2,mirrors:[[1,0,1],[1,3,1],[4,3,0],[4,2,0],[5,1,1]]},
    {name:"Geri dönüş",start:4,goal:2,mirrors:[[3,4,0],[3,1,1],[1,1,1],[1,0,0],[5,0,1],[5,2,1],[6,3,1]]},
    {name:"Uzun tayf",start:2,goal:1,mirrors:[[2,2,1],[2,4,1],[5,4,0],[5,0,1],[3,0,0],[3,3,1],[6,3,0],[6,1,0]]}
  ];
  const dx=[1,0,-1,0], dy=[0,1,0,-1];
  const cx=x=>left+(x+.5)*side, cy=y=>top+(y+.5)*side;
  function box(c,x,y,w,h,rad,fill,stroke){
    c.beginPath();c.roundRect(x,y,w,h,rad);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=1.6;c.stroke()}
  }
  function line(c,ax,ay,bx,by,color,width){
    c.beginPath();c.moveTo(ax,ay);c.lineTo(bx,by);c.strokeStyle=color;c.lineWidth=width;c.stroke();
  }
  function text(c,str,x,y,n,color,weight=600,align="left"){
    c.fillStyle=color;c.font=weight+" "+n+"px system-ui,sans-serif";c.textBaseline="middle";c.textAlign=align;c.fillText(str,x,y);
  }
  function circle(c,x,y,r,color){
    c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();
  }
  window.makeGame=api=>{
    let stage=0, mirrors, focusX=0,focusY=0, trace, note="", completed=false, t=0;
    function ray(){
      const s=levels[stage], points=[[left-18,cy(s.start)]], seen=new Set();
      let x=-1,y=s.start,d=0;
      for(;;){
        x+=dx[d];y+=dy[d];
        if(x<0||y<0||x>=cols||y>=rows){
          points.push([Math.max(left-18,Math.min(cx(x),left+cols*side+18)),Math.max(top-10,Math.min(cy(y),top+rows*side+10))]);
          return {points,success:x===cols&&y===s.goal&&d===0};
        }
        const id=x+","+y+","+d;
        if(seen.has(id))return {points,success:false};
        seen.add(id);
        const mirror=mirrors.find(m=>m[0]===x&&m[1]===y);
        if(mirror){points.push([cx(x),cy(y)]);d=mirror[2] ? d^1 : 3-d}
      }
    }
    function load(){
      mirrors=levels[stage].mirrors.map(([x,y,dir],i)=>[x,y,i%3===2?dir:1-dir]);
      focusX=mirrors[0][0];focusY=mirrors[0][1];trace=ray();note="";
    }
    function rotate(){
      if(completed)return;
      const m=mirrors.find(m=>m[0]===focusX&&m[1]===focusY);
      if(!m){note="Bu karede ayna yok.";return}
      m[2]=1-m[2];trace=ray();note="";
    }
    function send(){
      if(completed)return;
      if(!trace.success){note="Işın merceğe ulaşmadı.";return}
      api.score(100*(stage+1));
      if(stage===levels.length-1){completed=true;api.end(true,"Dört mercek de ışığı yakaladı.");return}
      stage++;load();note="Mercek yandı. Yeni düzenek hazır.";
    }
    load();
    return{update(dt){t+=Math.max(0,dt)},draw(c){
      const s=levels[stage], edge="#514c68", pale="#eee6fa", muted="#b8aeca";
      const wash=c.createLinearGradient(0,0,720,450);wash.addColorStop(0,"#292438");wash.addColorStop(1,"#171a28");
      c.fillStyle=wash;c.fillRect(0,0,720,450);
      text(c,"PRİZMA ATÖLYESİ",20,29,22,pale,850);text(c,"DÜZENEK  0"+(stage+1)+" / 04",698,29,16,"#eeb993",750,"right");
      box(c,10,62,500,337,12,"#383248",edge);box(c,left-3,top-3,cols*side+6,rows*side+6,5,"#151b2b","#82738e");
      for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
        const px=left+x*side,py=top+y*side;
        c.fillStyle=(x+y)%2 ? "#282940" : "#24273b";c.fillRect(px+1,py+1,side-2,side-2);
        circle(c,px+5,py+5,1.1,"#65536e");
      }
      const sy=cy(s.start),gy=cy(s.goal);
      box(c,21,sy-13,29,26,5,"#705947","#d0a277");box(c,40,sy-9,14,18,2,"#e5ad75");
      circle(c,30,sy,4,"#ffdc9b");
      box(c,481,gy-18,19,36,6,"#33515a","#98dacd");box(c,477,gy-11,8,22,3,trace.success?"#b5ffe1":"#87b9b2");
      for(const [x,y,d] of mirrors){
        const mx=cx(x),my=cy(y);
        circle(c,mx,my,19,"#393950");circle(c,mx,my,13,"#48415b");
        line(c,mx-15,my+(d?-15:15),mx+15,my+(d?15:-15),"#14222d",8);
        line(c,mx-15,my+(d?-15:15),mx+15,my+(d?15:-15),"#a5dcd8",5);
      }
      const points=trace.points;
      c.lineJoin="round";c.lineCap="round";c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
      c.strokeStyle="#e58a4937";c.lineWidth=10;c.stroke();c.strokeStyle="#ffc988";c.lineWidth=2.2;c.stroke();
      c.save();c.setLineDash([2,20]);c.lineDashOffset=-(t*35)%22;c.strokeStyle="#fff9cc";c.lineWidth=3;c.stroke();c.restore();c.lineCap="butt";
      c.strokeStyle="#dcabff";c.lineWidth=2;c.strokeRect(left+focusX*side+3,top+focusY*side+3,side-6,side-6);
      box(c,521,62,188,337,12,"#302b3e",edge);
      text(c,"OPTİK MASA",537,87,13,"#c1a2d2",800);
      text(c,s.name,537,120,20,pale,800);
      ["Aynalara dokun,","ışığı sağdaki","merceğe yönelt."].forEach((a,i)=>text(c,a,537,158+i*22,17,muted));
      line(c,537,224,692,224,edge,1);
      text(c,"← ↑ ↓ →   Seç",537,248,15,pale);text(c,"Enter   Döndür",537,271,15,pale);
      box(c,535,303,159,48,8,trace.success?"#b6e4c1":"#edb684");
      text(c,"Işını gönder",614,326,19,"#332f36",750,"center");
      text(c,"G tuşu",614,369,14,muted,600,"center");
      text(c,note||(trace.success?"Mercek hizalandı. Işını gönder.":"Altın ışının izini takip et."),20,424,17,"#f3d8b5");
    },press(x,y){
      if(completed)return;
      if(x>=535&&x<=694&&y>=303&&y<=351){send();return}
      const gx=Math.floor((x-left)/side),gy=Math.floor((y-top)/side);
      if(gx>=0&&gx<cols&&gy>=0&&gy<rows){focusX=gx;focusY=gy;rotate()}
    },key(k){
      if(completed)return;
      if(k==="arrowleft")focusX=Math.max(0,focusX-1);else if(k==="arrowright")focusX=Math.min(cols-1,focusX+1);
      else if(k==="arrowup")focusY=Math.max(0,focusY-1);else if(k==="arrowdown")focusY=Math.min(rows-1,focusY+1);
      else if(k==="enter"||k===" ")rotate();else if(k==="g")send();
    }};
  };
})();
