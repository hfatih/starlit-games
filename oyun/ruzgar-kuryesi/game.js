(() => {
  'use strict';
  const roofs = [];
  const widths = [346,244,205,226,210,250,230,203,224,300];
  const heights = [318,298,317,291,306,282,304,285,309,294];
  const gaps = [78,94,91,111,84,104,97,110,100];
  const facades = ['#b67761','#ad775f','#cc916b','#958d7c','#bb8870'];
  let edge = 0;
  widths.forEach((w,i) => {
    roofs.push({x:edge,w,y:heights[i]});
    edge += w + (gaps[i] || 0);
  });
  function poly(c,color,points) {
    c.fillStyle=color;c.beginPath();c.moveTo(points[0],points[1]);
    for(let n=2;n<points.length;n+=2)c.lineTo(points[n],points[n+1]);
    c.closePath();c.fill();
  }
  function line(c,color,width,points) {
    c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(points[0],points[1]);
    for(let n=2;n<points.length;n+=2)c.lineTo(points[n],points[n+1]);c.stroke();
  }
  function oval(c,x,y,rx,ry,color) {
    c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill();
  }
  function box(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h);}
  function text(c,label,x,y,size,color,weight='700') {
    c.font=weight+' '+size+'px system-ui, sans-serif';c.fillStyle=color;c.fillText(label,x,y);
  }
  function horizon(c,camera,t) {
    const g=c.createLinearGradient(0,0,0,404);
    g.addColorStop(0,'#72aaa9');g.addColorStop(.48,'#c7d6b4');g.addColorStop(1,'#f6c89c');
    box(c,0,0,720,450,g);oval(c,530,92,38,38,'#fce3a4');
    for(let i=0;i<6;i++){
      const x=((i*156+60-camera*.06)%890+890)%890-95,y=53+(i*47)%111;
      oval(c,x,y,30,5,'#ebead1');oval(c,x+15,y-3,17,6,'#ebead1');
    }
    for(let j=0;j<2;j++){
      const factor=j?.21:.10, spacing=j?39:27,off=camera*factor;
      for(let n=Math.floor(off/spacing)-1;n<Math.ceil((720+off)/spacing)+1;n++){
        const x=n*spacing-off, peak=205+j*44-20*Math.sin(n*.39)-9*Math.cos(n*1.7);
        const h=22+21*(1+Math.cos(n*2.62));
        box(c,x,peak,spacing+1,450-peak,j?'#9caa94':'#aabdaa');
        if(n%4===0) poly(c,j?'#9caa94':'#aabdaa',[x,peak,x+spacing*.56,peak-h*.3,x+spacing,peak]);
        if(j && n%3!==0){
          for(let k=0;k<4;k++)box(c,x+5+k*8,peak+7,3,5,'#b7b9a0');
        }
        if(n%13===5){
          box(c,x+3,peak-31,10,31,j?'#9caa94':'#aabdaa');
          poly(c,j?'#9caa94':'#aabdaa',[x+1,peak-31,x+8,peak-47,x+15,peak-31]);
        }
      }
    }
    for(let i=0;i<8;i++){
      const x=(i*137+900-(t*21)%900)%900-80,y=76+i*37%115;
      line(c,'#d9e5c9',1.2,[x,y,x+13+i%3*8,y]);
    }
    for(let i=0;i<4;i++){
      const x=(38+i*101-camera*.07+870)%870-30, y=122+(i*19)%41+2*Math.sin(t+i);
      line(c,'#628982',1.7,[x-5,y-2,x,y,x+5,y-3]);
    }
  }
  function drawRoof(c,r,i,camera,clock){
    const x=r.x-camera,y=r.y;
    if(x>740||x+r.w<-20)return;
    const wall=facades[i%facades.length];
    box(c,x,y,r.w,450-y,wall);
    for(let j=0;j<Math.ceil((440-y)/13);j++){
      const yy=y+19+j*13;
      for(let k=0;k<Math.floor(r.w/34);k++)
        if((j*3+k)%5===1)line(c,'#795e5155',1,[x+8+k*33,yy,x+17+k*33,yy]);
    }
    for(let wx=x+18;wx<x+r.w-24;wx+=43){
      for(let wy=y+26;wy<465;wy+=42){
        box(c,wx-2,wy-2,22,26,'#d3a486');
        box(c,wx,wy,18,22,'#4d6868');
        box(c,wx+1,wy+1,7,7,'#a3b5a0');box(c,wx+10,wy+1,6,7,'#829d94');
        line(c,'#a99176',1,[wx+9,wy,wx+9,wy+21]);box(c,wx-3,wy+22,24,3,'#805e50');
      }
    }
    box(c,x,y+5,r.w,8,'#855e53');box(c,x-2,y-1,r.w+4,7,'#4b5755');
    box(c,x-2,y-3,r.w+4,3,'#f1d3a1');
    if(i%2===0) {
      const bx=x+r.w*.70;
      box(c,bx,y-21,14,19,'#b07f65');box(c,bx-2,y-24,18,5,'#785c52');
      line(c,'#d9b397',2,[bx+3,y-18,bx+8,y-18]);
    }else{
      const bx=x+r.w*.67;
      line(c,'#826c5c',2,[bx,y-3,bx,y-40]);line(c,'#806c60',1.3,[bx-11,y-35,bx+13,y-39]);
      line(c,'#806c60',1.3,[bx-7,y-39,bx-5,y-31]);line(c,'#806c60',1.3,[bx+4,y-40,bx+6,y-33]);
    }
    if(i!==roofs.length-1){
      const p=x+r.w-15;
      line(c,'#5a6760',1.5,[p,y-3,p,y-22]);
      poly(c,'#e99352',[p,y-22,p+14,y-20+2*Math.sin(clock*4+i),p,y-16]);
    } else {
      const door=x+116;
      box(c,door-18,y-53,43,51,'#a87159');
      poly(c,'#6e6257',[door-22,y-52,door+4,y-70,door+30,y-52]);
      box(c,door-4,y-38,20,35,'#486e63');box(c,door-1,y-34,14,9,'#e3c08e');
      oval(c,door+10,y-19,2,2,'#dfbc82');
      box(c,door+24,y-24,14,12,'#bd533e');
    }
  }
  function drawEnvelope(c,x,y){
    c.save();c.translate(x,y);c.rotate(-.14);
    oval(c,0,0,18,18,'#ffe1a64d');box(c,-11,-7,22,14,'#965936');box(c,-10,-6,20,12,'#ffdc94');
    line(c,'#b77947',1.2,[-10,-6,0,1,10,-6]);oval(c,0,.5,1.8,1.8,'#c46047');c.restore();
  }
  function courier(c,x,y,t,ground){
    c.save();c.translate(x,y);
    const n=ground?Math.sin(t*16):.7;
    line(c,'#304953',4.6,[-2,-15,-5+n*5,-7,-7+n*9,-2]);
    line(c,'#485864',4.5,[2,-15,3-n*6,-8,4-n*9,-2]);
    line(c,'#34434a',3.4,[-7+n*9,-1,-3+n*9,-1]);
    line(c,'#34434a',3.4,[4-n*9,-1,9-n*9,-1]);
    poly(c,'#387c7c',[-5,-30,3,-32,7,-17,3,-13,-5,-15,-7,-24]);
    line(c,'#285e63',3.3,[2,-26,7,-21,11,-25]);oval(c,12,-26,2.4,2.4,'#bb825b');
    line(c,'#965f3d',2.4,[2,-30,-4,-16]);box(c,-9,-21,9,7,'#c59353');
    poly(c,'#dc7b42',[3,-31,-4,-27,-13,-29,-20,-26,-17,-31,-9,-32,-4,-30]);
    oval(c,1,-36,6.5,7.5,'#c58c68');poly(c,'#c58c68',[5,-38,10,-35,6,-34]);
    oval(c,-.4,-39,7,4.5,'#34484c');box(c,-7,-39,16,2.8,'#486e68');
    oval(c,5,-36,1,1,'#393f3e');c.restore();
  }
  window.makeGame = api => {
    let x=105,y=roofs[0].y,vy=0,ground=true,jumps=0,t=0,roofIndex=0,done=false,count=0;
    const notes=roofs.slice(1,9).map((r,i)=>({x:r.x+28,y:r.y-52-(i%3)*9,taken:false}));
    let score=-1;
    function jump(){
      if(done||jumps===2)return;
      vy=jumps===0?-403:-335;jumps++;ground=false;
    }
    function finish(won){
      done=true;api.end(won,won?'Zarfları son çatıdaki dağıtım evine ulaştırdın.':'Çatıların arasına düştün. Kenardaki turuncu bayrakta zıpla.');
    }
    return {
      update(dt){
        if(done)return;
        t+=dt;
        const oldY=y, speed=206+roofIndex*2;
        x+=speed*dt;
        vy+=1050*dt; y+=vy*dt;ground=false;
        for(let i=0;i<roofs.length;i++) {
          const r=roofs[i];
          if(x+5>=r.x && x-5<=r.x+r.w && oldY<=r.y+.1 && y>=r.y && vy>=0){
            y=r.y;vy=0;ground=true;jumps=0;roofIndex=i;break;
          }
        }
        if(!ground && vy>80 && jumps===0)jumps=1;
        for(const note of notes){
          if(!note.taken && Math.hypot(note.x-x,(y-25)-note.y)<28){note.taken=true;count++;}
        }
        const result=roofIndex*100+count*40+Math.floor((x-105)/10);
        if(result!==score){score=result;api.score(score);}
        if(y>499)finish(false);else if(x>=roofs.at(-1).x+120 && ground)finish(true);
      },
      press:jump,key(k){if([' ','arrowup','w','enter'].includes(k))jump();},
      draw(c){
        const camera=Math.max(0,x-153);
        horizon(c,camera,t);
        roofs.forEach((r,i)=>drawRoof(c,r,i,camera,t));
        for(const n of notes) if(!n.taken && n.x-camera>-25 && n.x-camera<745)drawEnvelope(c,n.x-camera,n.y+2*Math.sin(t*3));
        courier(c,x-camera,y,t,ground);
        box(c,17,16,173,47,'#244c49ed');text(c,'DAĞITIM ROTASI',28,33,10,'#ead697');
        text(c,'Çatı '+(roofIndex+1)+' / 10',28,53,16,'#fff0cc');
        text(c,'✉  '+count,143,51,14,'#ffe098');
        box(c,17,61,173,3,'#50716a');box(c,17,61,173*(x/Math.max(x,roofs.at(-1).x+120)),3,'#f2ae69');
        if(t<4){
          c.textAlign='right';text(c,'Dokun veya ↑ ile zıpla',700,36,14,'#294f4c');c.textAlign='left';
        }
      }
    };
  };
})();
