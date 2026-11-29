import {sign, seeded} from './world-mesh.js';

export function buildVillage(T, scene, kit, heightAt, addBox, addTree, addRock) {
  const {put, box, beam} = kit;
  const rng = seeded(7184);
  const choice = arr => arr[Math.floor(rng()*arr.length)];
  const timber = '#624b35', board = '#a78962', cream = '#e9d7ad', iron = '#40504c';
  const roofTones = ['#484d49','#555e55','#49534e','#5d6159'];
  const base = (x,z) => heightAt(x,z);
  function barrel(x,z,s = 1) {
    const y = base(x,z);
    put('tapered',x,y+.52*s,z,.4*s,1.04*s,.4*s,'#9d7851');
    for (const h of [.17,.85]) put('cylinder',x,y+h*s,z,.405*s,.08*s,.405*s,'#55574a');
    put('cylinder',x,y+1.05*s,z,.32*s,.018*s,.32*s,'#b49a6c');
  }
  function crate(x,y,z,w=.95,d=.7,h=.55) {
    box(x,y+h*.47,z,w*.90,h*.85,d*.9,'#65543b');
    for(let i=0;i<3;i++) {
      for(const k of [-1,1]) {
        box(x,y+h*(.19+i*.30),z+k*d*.49,w,h*.24,.055,board);
        box(x+k*w*.49,y+h*(.19+i*.30),z,.05,h*.24,d,board);
      }
    }
    for (const a of [-1,1]) for(const b of [-1,1]) box(x+a*w*.455,y+h*.52,z+b*d*.455,.07,h*1.02,.07,'#b99b6a');
  }
  function stoneFoot(x,z,w,d,y) {
    box(x,y+.15,z,w+.15,.34,d+.15,'#817c65');
    for(let i=0;i<Math.ceil(w);i++) {
      const n=Math.ceil(w);
      box(x-w/2+(i+.5)*w/n,y+.18,z+d/2+.09,w/n-.035,.28,.12,choice(['#86866e','#96917b','#797968']));
    }
  }
  function roof(x,z,w,d,eave,rise,wallColor,tone,detail=true) {
    put('roof',x,eave-.015,z,w,rise,d,wallColor);
    const half = w / 2 + .35, pitch = Math.atan2(rise, w/2);
    const span = half/Math.cos(pitch);
    for(const side of [-1,1]) {
      const middleX = x+side*(half/2-.015);
      const middleY=eave+rise-Math.tan(pitch)*half/2+.04;
      box(middleX,middleY,z,span,.20,d+.75,tone,0,0,-side*pitch);
      if(detail) {
        for(let t=.32; t<half; t+=.67) {
          const y=eave+rise-t*Math.tan(pitch)+.145;
          box(x+side*t,y,z,.060,.05,d+.78,roofTones[side===1?3:1],0,0,-side*pitch);
        }
        for(let j = -d/2+.6; j<d/2; j+=1.15) {
          box(middleX,middleY+.105,z+j,span,.022,.026,roofTones[0],0,0,-side*pitch);
        }
      }
      for(const sideZ of [-1,1]) {
        beam(x,eave+rise+.02,z+sideZ*(d/2+.39),x+side*half,eave-.16,z+sideZ*(d/2+.39),.16,.15,cream);
      }
      box(x+side*half,eave-.13,z,.15,.18,d+.79,'#53493a');
    }
    box(x,eave+rise+.13,z,.22,.19,d+.90,tone);
  }
  function windowFront(x,y,z,s=1) {
    const w=.98*s,h=1.15*s;
    box(x,y,z,w+.2,.18+h,.08,cream);
    box(x,y,z+.055,w,h,.07,'#476360');
    box(x,y,z+.099,w*.74,h*.83,.035,'#97b6ae');
    box(x,y,z+.12,.085,h,.035,'#e9dbb9');
    box(x,y+.04,z+.12,w,.075,.035,'#e9dbb9');
    box(x,y-h/2-.13,z+.08,w+.32,.13,.23,board);
    for(const k of [-1,1]) {
      box(x+k*(w/2+.23),y,z+.025,.30*s,h+.04,.07,'#516757');
      for(let j=-2;j<=2;j++) box(x+k*(w/2+.23),y+j*h*.175,z+.07,.25*s,.025,.025,'#839078');
    }
  }
  function house(x,z,w,d,h,wallColor,roofColor,opt={}) {
    const y=base(x,z),f=z+d/2;
    const rise=w*(opt.steep?.48:.35);
    stoneFoot(x,z,w,d,y);
    box(x,y+h/2+.27,z,w,h,d,wallColor);
    for(let yy=.56;yy<h+.22;yy+=.41) {
      box(x,y+yy,f+.008,w,.027,.03,opt.siding||'#9e967e');
      box(x-w/2-.01,y+yy,z,.035,.025,d,opt.siding||'#9e967e');
    }
    for(const sx of [-1,1]) for(const sz of [-1,1]) box(x+sx*(w/2-.06),y+h/2+.27,z+sz*(d/2-.05),.2,h+.08,.19,cream);
    roof(x,z,w,d,y+h+.27,rise,wallColor,roofColor,opt.detail!==false);
    const center = x+(opt.offset || 0);
    box(center,y+1.29,f+.08,1.39,2.30,.15,timber);
    box(center,y+1.25,f+.17,1.10,2.18,.08,opt.door||'#425f52');
    for(const sh of [.67,1.54]) box(center,y+sh,f+.225,.84,.67,.05,opt.door||'#4c695b');
    put('rock',center+.36,y+1.12,f+.28,.055,.055,.055,'#d5ac6c');
    box(center,y+.12,f+.37,1.87,.22,.7,'#a8a08a');
    for(const off of [-w*.33,w*.33]) if(Math.abs(x+off-center)>1.25) windowFront(x+off,y+1.89,f+.06,.83);
    const sideX=x-w/2-.025;
    for(const off of [-d*.24,d*.24]) {
      box(sideX,y+1.86,z+off,.11,1.20,1.07,cream);
      box(sideX-.066,y+1.86,z+off,.055,.95,.83,'#7e9a91');
      box(sideX-.10,y+1.86,z+off,.035,.95,.07,cream);
      box(sideX-.10,y+1.86,z+off,.035,.07,.83,cream);
    }
    if(opt.chimney!==false) {
      const cx=x+w*.28,cz=z-d*.27,cy=y+h+rise*.65+.5;
      box(cx,cy,cz,.62,1.9,.58,'#936e58');
      box(cx,cy+.94,cz,.77,.18,.71,'#66584c');
      for(let n=0;n<5;n++) box(cx,cy-.7+n*.32,cz,.63,.032,.59,'#ab8d75');
    }
    addBox(x,z,w/2+.10,d/2+.12);
    return {x,z,y,f,h:y+h+.27};
  }
  function fence(x1,z1,x2,z2,opt={}) {
    const length=Math.hypot(x2-x1,z2-z1), steps=Math.max(1,Math.ceil(length/(opt.span||2.65)));
    const col=opt.color||'#a2855a',rail=opt.rail||'#b4976a';
    for(let i=0;i<=steps;i++) {
      const t=i/steps,x=x1+t*(x2-x1),z=z1+t*(z2-z1),y=base(x,z),post=opt.low?.88:1.24;
      box(x,y+post/2,z,.17,post,.17,col);
      put('cone',x,y+post+.06,z,.122,.13,.122,col,0,Math.PI/4,0);
      if(i===steps)continue;
      const xx=x1+(i+1)/steps*(x2-x1),zz=z1+(i+1)/steps*(z2-z1),yy=base(xx,zz);
      for(const off of (opt.low?[.36,.68]:[.48,.98])) beam(x,y+off,z,xx,yy+off,zz,.085,.14,rail);
    }
    if(opt.collide!==false)addBox((x1+x2)/2,(z1+z2)/2,Math.abs(x1-x2)/2+.09,Math.abs(z1-z2)/2+.09);
  }

  // Gambrel-inspired board-and-batten barn with a ventilating cupola and hayloft.
  const bx=-18,bz=-4,bw=8.7,bd=8.2,bh=4.45, barnY=base(bx,bz),front=bz+bd/2;
  stoneFoot(bx,bz,bw,bd,barnY);
  box(bx,barnY+bh/2+.24,bz,bw,bh,bd,'#ad5342');
  for(let i=0;i<23;i++) {
    const x=bx-bw/2+(i+.5)*bw/23;
    box(x,barnY+bh/2+.25,front+.019,bw/23-.028,bh-.08,.052,choice(['#a54a39','#b15a43','#b55a45','#984a3d']));
  }
  for(const side of [-1,1]) {
    for(let i=0;i<18;i++) {
      const z=bz-bd/2+(i+.5)*bd/18;
      box(bx+side*(bw/2+.024),barnY+bh/2+.25,z,.055,bh-.03,.059,'#c36b52');
    }
    box(bx+side*(bw/2-.08),barnY+bh/2+.25,front+.04,.22,bh+.12,.17,cream);
  }
  roof(bx,bz,bw,bd,barnY+bh+.24,3.20,'#a65340','#485853');
  box(bx,barnY+1.75,front+.085,3.95,3.43,.15,cream);
  for(const side of [-1,1]) {
    const dx=bx+side*.87,z=front+.21;
    box(dx,barnY+1.71,z,1.69,3.16,.10,'#803f33');
    for(let n=-2;n<=2;n++)box(dx+n*.315,barnY+1.7,z+.064,.05,3.09,.04,'#a6523f');
    for(const x of [-.80,.80])box(dx+x,barnY+1.74,z+.103,.115,3.16,.065,cream);
    for(const y of [.21,3.27])box(dx,barnY+y,z+.104,1.66,.11,.07,cream);
    beam(dx-.75,barnY+3.17,z+.14,dx+.75,barnY+.30,z+.14,.123,.08,cream);
    beam(dx+.75,barnY+3.17,z+.14,dx-.75,barnY+.30,z+.14,.123,.08,cream);
  }
  box(bx,barnY+5.54,front+.11,1.46,1.41,.14,cream);
  box(bx,barnY+5.55,front+.196,1.23,1.18,.08,'#403c30');
  for(let i=0;i<4;i++)box(bx,barnY+5.16+i*.245,front+.254,1.14,.105,.1,'#886342',-.2);
  for(const off of [-3.07,3.07])windowFront(bx+off,barnY+2.24,front+.09,.79);
  const peak=barnY+bh+3.44;
  box(bx,peak+.48,bz-1.2,1.15,1.10,1.12,'#ddd4b6');
  for(let n=0;n<4;n++)box(bx,peak+.19+n*.18,bz-.62,.74,.07,.07,'#657066');
  put('cone',bx,peak+1.30,bz-1.2,1.15,.72,1.15,'#52665e',0,Math.PI/4);
  box(bx,peak+1.94,bz-1.2,.055,.76,.055,iron);
  box(bx,peak+2.11,bz-1.2,.65,.045,.05,iron);
  addBox(bx,bz,bw/2+.08,bd/2+.13);
  barrel(-13.0,-2.7); barrel(-13.1,-3.6,.83);
  for(const [x,z] of [[-23.2,-1.5],[-23.2,-3],[-24.15,-2.1]]) {
    put('cylinder',x,base(x,z)+.62,z,.62,1.1,.62,'#c6a05b',Math.PI/2,0,.05);
    for(const n of [-.32,.32])put('cylinder',x,base(x,z)+.63,z+n,.629,.056,.629,'#a38554',Math.PI/2);
  }

  // Loop bands and a weathered galvanised cap catch the light behind the barn.
  const siloX=-12.65,siloZ=-8.35,siloY=base(siloX,siloZ);
  put('cylinder',siloX,siloY+2.72,siloZ,1.57,5.44,1.57,'#a5aaa0');
  put('cone',siloX,siloY+5.90,siloZ,1.72,1.0,1.72,'#657771');
  put('cylinder',siloX,siloY+6.45,siloZ,.19,.25,.19,'#697b75');
  for(let i=0;i<9;i++)put('cylinder',siloX,siloY+.33+i*.60,siloZ,1.59,.051,1.59,'#88988e');
  for(const off of [-.22,.22])box(siloX+off,siloY+2.8,siloZ+1.63,.043,5.25,.053,'#596860');
  for(let i=0;i<15;i++)box(siloX,siloY+.28+i*.34,siloZ+1.64,.44,.035,.045,'#6c7b70');
  addBox(siloX,siloZ,1.55,1.55);
  fence(-10.7,.75,-5.4,.75,{low:true,rail:'#b5a07a'});
  fence(-3.3,.74,1.9,.74,{low:true,rail:'#b5a07a'});
  fence(-10.7,.75,-10.7,5.7,{low:true,rail:'#b5a07a'});
  for(let i=0;i<124;i++) {
    const x=-10.45+rng()*12.36,z=-.42+rng()*.85;
    if(Math.abs(x+4.3)<1.0)continue;
    const y=base(x,z),h=.18+rng()*.29;
    put('grass',x,y,z,.42,h,.34,choice(['#8d9f68','#91a571','#a2ac79']),0,rng()*6);
    if(i%4)continue;
    for(let j=0;j<3;j++) {
      const fx=x+(rng()-.5)*.23,fz=z+(rng()-.5)*.20,fy=y+h*.85+rng()*.055;
      put('rock',fx,fy,fz,.067,.03,.060,i%8?'#d8ae7a':'#e9d9a7');
    }
  }

  const cottage=house(11,7,5.5,5.50,3.05,'#98a58a','#626e5d',{door:'#536a59',siding:'#838e79',steep:true});
  box(11,cottage.y+2.75,10.35,3.40,.16,1.30,'#6b7765',-.13);
  for(const sx of [-1.44,1.44])box(11+sx,cottage.y+1.36,10.86,.12,2.62,.12,cream);
  box(11,cottage.y+.10,10.40,3.38,.19,1.28,'#af9873');
  for(const fx of [8.7,13.3]) {
    put('tapered',fx,cottage.y+.29,10.28,.30,.55,.30,'#b37550');
    put('leaf',fx,cottage.y+.61,10.28,.35,.22,.32,'#637849');
    for(let n=0;n<5;n++)put('rock',fx+(rng()-.5)*.46,cottage.y+.75+rng()*.09,10.28+(rng()-.5)*.4,.09,.065,.085,'#eab98f');
  }
  barrel(14.25,8.2,.78);
  fence(14.5,11,17.5,11,{low:true}); fence(17.5,11,17.5,3,{low:true});
  // Market hall with striped canvas, baskets and seasonal produce.
  const market=house(12,-20.85,6.5,5.75,3.50,'#dfc49b','#726654',{door:'#756347',siding:'#c5aa84'});
  const fy=market.y,fz=market.f;
  for(let i=0;i<11;i++){
    box(12+(i-5)*.60,fy+2.93,fz+.91,.607,.10,1.94,i%2?'#dfc892':'#7b9279',.20);
    box(12+(i-5)*.60,fy+2.61,fz+1.85,.608,.27,.085,i%2?'#e6d4a7':'#81967d');
  }
  for(const offset of [-3.1,3.1])box(12+offset,fy+1.36,fz+1.83,.13,2.68,.13,timber);
  sign(T,scene,12,fy+3.81,fz+.13,3.44,.67,'VADİ PAZARI');
  for(let i=0;i<5;i++) {
    const x=9.65+i*.98,z=fz+1.28;
    box(x,fy+.46,z,.92,.9,.60,'#8c7350');
    crate(x,fy+.9,z,.91,.59,.32);
    for(let j=0;j<9;j++) {
      const c=['#d39a47','#9cab61','#b96843','#b44e47','#dfbd65'][i];
      put('rock',x+(j%3-1)*.22,fy+1.22+rng()*.07,z+(Math.floor(j/3)-1)*.14,.115,.118,.113,c,0,rng()*4);
    }
  }
  const shop=house(-12,-21.6,6,5.7,3.43,'#9c9c8a','#556362',{door:'#59685b',siding:'#8b8e7d'});
  sign(T,scene,-12,shop.y+3.50,shop.f+.145,3.2,.66,'DEĞİRMEN','#693f30');
  barrel(-15.6,-19.05);crate(-15.6,base(-15.6,-20.2),-20.2);
  // A working wooden sail mill gives the village a silhouette visible from the farm.
  const mx=-4.2,mz=-34.0,my=base(mx,mz),hubY=my+5.45,hubZ=mz+1.51;
  put('tapered',mx,my+2.75,mz,1.81,5.50,1.81,'#c6ba97');
  put('cone',mx,my+5.94,mz,2.08,1.58,2.08,'#654f3e');
  box(mx,my+1.08,mz+1.63,.96,2.15,.12,'#615641');
  const mill=new T.Group(); mill.position.set(mx,hubY,hubZ+.28);scene.add(mill);
  const sailGeo=new T.BoxGeometry(1,1,1);
  const sailWood=new T.MeshLambertMaterial({color:'#76563a'});
  const canvasMat=new T.MeshLambertMaterial({color:'#e6d7ab'});
  function sailPart(p,w,h,d,x,y,z,mat) {
    const m=new T.Mesh(sailGeo,mat);m.scale.set(w,h,d);m.position.set(x,y,z);p.add(m);
  }
  for(let i=0;i<4;i++){
    const arm=new T.Group();arm.rotation.z=i*Math.PI/2+.2;mill.add(arm);
    sailPart(arm,.13,3.18,.12,0,1.62,0,sailWood);
    sailPart(arm,.52,1.91,.065,.24,2.18,0,canvasMat);
    for(let j=0;j<5;j++)sailPart(arm,.60,.042,.08,.22,1.3+j*.42,.045,sailWood);
  }
  put('cylinder',mx,hubY,hubZ+.50,.27,.32,.27,'#735d41',Math.PI/2);
  addBox(mx,mz,1.82,1.82);

  house(2,-31,4.7,4.65,3.48,'#c5a789','#696557',{door:'#774d3b',detail:false});
  house(19,-30,5.1,4.9,3.0,'#b3b79a','#8b6751',{detail:false});
  house(-14,-35,5.3,5.3,3.0,'#bc9a77','#666a5b',{detail:false,steep:true});
  house(40,-14,5.6,5.2,2.9,'#b8a175','#6c7866',{detail:false,siding:'#a7966c'});
  house(-51,16,5.5,4.0,2.6,'#978f70','#6d6853',{detail:false,chimney:false});
  house(28,-45,5.5,4.7,3.25,'#a9af96','#846f55',{detail:false});
  const squareY=base(2,-25);
  put('cylinder',2,squareY+.21,-25.6,1.05,.43,1.05,'#8e8e77');
  put('cylinder',2,squareY+.42,-25.6,.83,.065,.83,'#6d9994');
  box(2,squareY+1.03,-25.6,.26,1.30,.23,'#65766a');
  beam(2,squareY+1.55,-25.6,2.53,squareY+1.53,-25.6,.18,.17,'#65766a');
  addBox(2,-25.6,.83,.83);
  const pen=[[-28,6,-18,6],[-28,6,-28,13.5],[-28,13.5,-23.25,13.5],[-20.15,13.5,-18,13.5],[-18,6,-18,13.5]];
  pen.forEach(v=>fence(...v));
  let y=base(-25.4,7.85);
  box(-25.4,y+.76,7.85,2.34,1.37,1.78,'#ae875e');
  roof(-25.4,7.85,2.5,1.95,y+1.46,.62,'#a1764f','#657260',false);
  box(-25.28,y+.71,8.77,.66,.80,.08,'#4a4536');
  box(-25.29,y+.25,9.12,.56,.10,.83,'#ad9165',-.31);
  addBox(-25.4,7.85,1.16,.87);
  // Roadside posts, lamps and small objects provide scale at walking height.
  for(const [x,z] of [[5,-9],[5,-24],[17,-14],[-9,-13],[-4,14.1]]) {
    const h=base(x,z);
    box(x,h+1.65,z,.15,3.3,.15,'#796c53');
    beam(x,h+3.15,z,x+.58,h+3.15,z,.105,.10,timber);
    box(x+.47,h+2.94,z,.21,.31,.21,'#e7cd90');
    put('cone',x+.47,h+3.14,z,.235,.15,.235,iron,0,Math.PI/4);
  }
  // Mine portal and stream dock.
  const ax=-34,az=-25.7,ay=base(ax,az);
  for(let i=0;i<20;i++) {
    const a=i/20*Math.PI*2;
    const rx=ax+Math.cos(a)*3.25,rz=az+Math.sin(a)*2.15;
    if(Math.abs(rx-ax)<1.72 && rz>az)continue;
    addRock(rx,rz,1.28+rng()*1.65);
  }
  box(ax,ay+1.33,az+.67,2.55,2.75,.3,'#393e35');
  for(const q of [-1.47,1.47])box(ax+q,ay+1.45,az+.96,.36,2.94,.42,'#6b5943');
  box(ax,ay+2.95,az+1.02,3.53,.44,.52,board);
  sign(T,scene,ax,ay+2.98,az+1.30,2.34,.33,'TAŞ OCAĞI','#5e5141');
  for(let i=0;i<6;i++)box(ax,ay+.048,az+1.32+i*.57,1.79,.085,.22,'#7a684d');
  for(const off of [-.55,.55])box(ax+off,ay+.11,az+2.73,.10,.095,3.85,'#737c73');
  addBox(ax,az,2.65,1.22);
  const dockY=base(27,3)+.12;
  for(let i=0;i<13;i++)box(27+i*.31,dockY,3,.29,.15,1.75,choice(['#9f8867','#ab9170','#958265']));
  for(const x of [27.28,30.40])for(const z of [2.22,3.78])put('cylinder',x,dockY-.12,z,.103,1.25,.103,'#736650');
  // Trellis greenhouse overlooking the belt of allotments.
  const gx=21.5,gz=-8.9,gy=base(gx,gz),gw=4.6,gd=6.2,gh=2.28;
  const glass=new T.MeshLambertMaterial({color:'#bdd9ca',transparent:true,opacity:.33,depthWrite:false});
  const walls=new T.Mesh(new T.BoxGeometry(gw,gh,gd),glass);walls.position.set(gx,gy+gh/2,gz);scene.add(walls);
  for(let zz=-gd/2;zz<=gd/2+.03;zz+=gd/4) {
    for(const sx of [-1,1]) {
      box(gx+sx*gw/2,gy+gh/2,gz+zz,.075,gh,.09,'#ded7b5');
      beam(gx+sx*gw/2,gy+gh,gz+zz,gx,gy+gh+1.04,gz+zz,.085,.10,'#dad6bb');
    }
  }
  for(const sx of [-1,1])for(const yy of [.2,1.1,gh])box(gx+sx*gw/2,gy+yy,gz,.09,.075,gd,'#dcd7b9');
  box(gx,gy+gh+1.04,gz,.09,.08,gd,'#ddd8c1');
  for(let i=0;i<8;i++)for(const sx of [-1,1])put('leaf',gx+sx,gy+.49,gz-2.45+i*.71,.44,.49,.42,'#72925c');
  addBox(gx,gz,gw/2,gd/2);
  // Gateposts and wayfinding board. Keep the entire crop approach open.
  const wayX=5.6, wayZ=2.0, wy=base(wayX,wayZ);
  box(wayX,wy+1.03,wayZ,.17,2.08,.17,'#816849');
  box(wayX,wy+1.78,wayZ,1.61,.43,.13,'#776448');
  sign(T,scene,wayX,wy+1.79,wayZ+.076,1.55,.37,'KÖY  ↑','#6a7156');
  for(const [x,z,s] of [[15,1.8,1.05],[6.8,-7.0,.94],[-25,-12,.94],[-6,-26,.92],[23,-19,1.03],[-28,1,1.02]])addTree(x,z,s,'broad');
  return {fence,update(dt,wind){mill.rotation.z+=dt*(.14+wind*.19);}};
}
