import * as T from 'three';
import { Batch,TAU,tint,seeded } from './geometry.js';

const fallback={ sky:'#68b7db',horizon:'#ffd2a0',ground:'#b4b277',road:'#424c61',curb:'#f67c64',accent:'#79e8da',water:'#53b7bc',fog:'#b0d6d0' };
export function createSky(scene,p,night) {
  const sky=new T.Mesh(new T.SphereGeometry(1800,64,32),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false, fog:false,
    uniforms:{top:{value:new T.Color(p.sky)},horizon:{value:new T.Color(p.horizon)},sun:{value:new T.Color(night?'#dddfff':'#ffecb1')}},
    vertexShader:'varying vec3 ray; void main(){ray=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec3 ray; uniform vec3 top,horizon,sun;
    void main(){vec3 n=normalize(ray);float y=clamp(n.y,0.,1.);vec3 c=mix(horizon,top,smoothstep(-.02,.72,y));
    float disc=distance(n,normalize(vec3(-.54,.19,.83)));
    c+=sun*.19*exp(-disc*11.);float stripes=n.y>.177?1.:smoothstep(.20,.35,fract(n.y*168.));
    c=mix(c,sun,(1.-smoothstep(.073,.076,disc))*stripes);gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`
  }));
  sky.frustumCulled=false;sky.renderOrder=-5;scene.add(sky);return sky;
}

function trees(batch,type,x,z,y,size,rng,p) {
  if(type==='palm'){
    const lean=(rng()-.5)*.42,angle=rng()*TAU;
    for(let i=0;i<4;i++){
      const t=(i+.5)/4;
      batch.add('stump',i%2?'#9a7057':'#b4835e',x+lean*size*t,y+size*t,z,.72*size/7,size*.27,.72*size/7,0,0,-lean);
    }
    const crownX=x+lean*size;
    for(let i=0;i<8;i++){
      const a=angle+TAU*i/8,reach=size*(.32+rng()*.10);
      batch.add('leaf',i%2?'#297c66':'#449771',crownX+Math.sin(a)*reach*.55,y+size*.97,z+Math.cos(a)*reach*.55,reach*.43,.25,reach*1.5,.13,a);
      batch.add('leaf',i%2?'#34876d':'#52986e',crownX+Math.sin(a)*reach*1.46,y+size*.85,z+Math.cos(a)*reach*1.46,reach*.25,.18,reach*.97,.46,a);
    }
  }else if(type==='pine'){
    batch.add('pole','#665d5d',x,y+size*.22,z,size*.10,size*.44,size*.10);
    for(let i=0;i<3;i++)batch.add('cone',i%2?'#548b89':'#416f70',x,y+size*(.37+i*.19),z,size*(.64-i*.13),size*.56,size*(.64-i*.13));
    if(p.snow)for(let i=0;i<3;i++)batch.add('cone','#d8f6f5',x,y+size*(.52+i*.19),z,size*(.34-i*.063),size*.27,size*(.34-i*.063));
  }else{
    batch.add('stump','#685644',x,y+size*.32,z,size*.21,size*.65,size*.21);
    for(let i=0;i<4;i++){
      const a=i*2.18;
      batch.add('boulder',i%2?'#518d70':'#2e7364',x+Math.sin(a)*size*.14,y+size*(.67+i*.07),z+Math.cos(a)*size*.15,size*.56,size*.51,size*.60);
    }
  }
}

function sculpture(batch,theme,x,y,z,sz,rng,p) {
  const a=rng()*TAU,u=rng(),as=(shape,col,ox,oy,oz,w,h,d,rx=0,ry=0,rz=0,lit=false)=>batch.add(shape,col,x+ox,y+oy,z+oz,w,h,d,rx,ry,rz,lit);
  switch(theme) {
    case 'coast':
      as('boulder','#d8b181',0,-.20,0,sz*1.94,1.17,sz*1.63,0,a);
      if(u>.19) trees(batch,'palm',x,z,y,sz,rng,p);
      else {
        as('pole','#e0c395',0,sz*.24,0,.13,sz*.48,.13);
        as('cone',rng()>.5?'#ff8266':'#6ee4d0',0,sz*.53,0,sz*.76,sz*.24,sz*.76);
        as('box','#eee1b4',1.1,.29,.7,.67,.16,1.84,.13,a);
      }
      break;
    case 'city': case 'cyber':
      if(theme==='cyber'&&u<.36){
        as('ring',p.accent,0,sz*.7,0,sz*1.2,sz*1.2,sz*.8,0,a,.28,true);
        as('pole','#39405c',0,sz*.25,0,.58,sz*.55,.58);
      }else{
        const h=sz*(1.5+rng()*3.8),w=sz*(.45+rng()*.73),d=w*(.68+rng()*.56);
        const base=theme==='city'?(u>.5?'#303657':'#474361'):'#304766';
        as('box',base,0,h*.5,0,w,h,d);
        as('box',tint(base,1.2),0,h*.91,0,w*.7,h*.28,d*.82);
        as('box',p.accent,-w*.48,h*.54,-d*.505,w*.045,h*.88,.06,0,0,0,true);
        for(let i=0;i<Math.min(10,h/2);i++){
          const yy=1+i*(h*.81/Math.min(10,h/2));
          as('box',i%4===0?'#fd9888':p.accent,0,yy,d*.505,w*.76,.12,.06,0,0,0,true);
          as('box',i%4===0?'#fd9888':p.accent,w*.505,yy,0,.06,.12,d*.76,0,0,0,true);
        }
        if(u>.65)as('pole',p.curb,0,h*1.12,0,.10,h*.20,.10,0,0,0,true);
      }
      break;
    case 'volcano':
      as('rock',u>.5?'#59383a':'#3f3440',0,sz*.28,0,sz,sz*(.72+rng()),sz*.84,a*.12,a);
      if(u>.5){as('cone','#47323b',sz*.18,sz*.53,0,sz*.6,sz*.84,sz*.55);as('box','#ff7645',sz*.25,sz*.31,sz*.36,.22,sz*.6,.12,0,.4,.20,true);}
      break;
    case 'crystal': case 'space':
      if(theme==='crystal'||u<.32){
        for(let i=0;i<3;i++){
          const s=sz*(.4+rng()*.72);
          as('gem',i%2?p.accent:p.curb,(i-1)*sz*.24,s*.36,rng()*.72,s*.35,s*1.22,s*.31,(rng()-.5)*.44,a,(i-1)*.22);
        }
      } else {
        as('drum','#71849c',0,sz*.43,0,sz*.83,sz*.86,sz*.83);
        as('ball','#adcfe0',0,sz*.97,0,sz*.85,sz*.48,sz*.85);
        as('ring',p.accent,0,sz*.69,0,sz*.9,sz*.9,sz*.9,Math.PI/2,0,0,true);
        as('box','#4c6091',sz*.87,sz*.70,0,sz*.96,.25,sz*.52,.13,0,-.13);
      }
      break;
    case 'garden': case 'forest':
      if(theme==='garden'&&u<.42){
        as('stump','#4b987a',0,sz*.43,0,sz*.12,sz*.86,sz*.12,0,0,.07);
        for(let j=0;j<5;j++){const ang=j*TAU/5;as('ball',j%2?'#f49aa9':'#fbd27c',Math.cos(ang)*sz*.19,sz*.89,Math.sin(ang)*sz*.19,sz*.32,sz*.22,sz*.32);}
        as('ball','#ffdb88',0,sz*.95,0,sz*.23,sz*.18,sz*.23);
      }else trees(batch,u>.25?'oak':'pine',x,z,y,sz*(theme==='forest'?1.55:1.05),rng,p);
      break;
    case 'desert':
      if(u<.5){
        as('stump','#d3a071',0,sz*.43,0,sz*.42,sz*.86,sz*.42);
        as('box','#e1b583',0,sz*.88,0,sz*.55,sz*.12,sz*.55);
        as('box','#ad805f',0,sz*.085,0,sz*.58,sz*.17,sz*.58);
        if(u<.16){as('box','#d5a678',sz*.54,sz*.99,0,sz*1.65,sz*.15,sz*.47);as('stump','#bb8c64',sz*1.06,sz*.43,0,sz*.40,sz*.84,sz*.41);}
      }else{
        as('pole','#548c72',0,sz*.35,0,sz*.19,sz*.72,sz*.19);
        as('ball','#548c72',0,sz*.70,0,sz*.19,sz*.16,sz*.19);
        as('box','#548c72',sz*.16,sz*.34,0,sz*.3,sz*.13,sz*.13);
        as('pole','#548c72',sz*.27,sz*.44,0,sz*.12,sz*.25,sz*.12);
      }
      break;
    case 'ice':
      if(u>.28)trees(batch,'pine',x,z,y,sz,rng,{snow:true});
      else as('rock','#bdd9eb',0,sz*.23,0,sz,sz*.70,sz*.82,.18,a);
      break;
    case 'carnival':
      if(u<.70){
        as('drum','#a982a2',0,sz*.26,0,sz*.71,sz*.52,sz*.71);
        as('cone',u<.3?'#f0848e':'#ae82ce',0,sz*.7,0,sz,sz*.42,sz);
        as('pole','#e5b997',0,sz*.99,0,.085,sz*.25,.085);
        as('box','#ffc368',.24,sz*1.10,0,.48,.20,.075);
      }else {as('pole','#b8a2ae',0,sz*.42,0,.20,sz*.85,.20);as('ball',p.accent,0,sz*.91,0,sz*.42,sz*.42,sz*.42,0,0,0,true);}
      break;
    default:
      if(u>.35){
        as('stump','#506073',0,sz*.67,0,.44,sz*1.34,.44);
        as('box','#303f54',0,sz*1.39,0,sz*.6,sz*.19,.40);
        for(let i=0;i<3;i++)as('box','#ffefb5',(i-1)*sz*.17,sz*1.39,.22,sz*.14,sz*.10,.10,0,0,0,true);
      }else as('box',p.curb,0,sz*.28,0,sz*.95,sz*.58,sz*1.2);
  }
}

function roadRibbon(root,layout,latA,latB,height,getColor,segments) {
  const pos=[],colors=[],c=new T.Color();
  function point(t,l) {
    const a=layout.sample(t,l);
    return [a.x,a.y+height,a.z];
  }
  for(let i=0;i<segments;i++){
    const t=i/segments,n=(i+1)/segments;
    const a=point(t,latA),b=point(t,latB),d=point(n,latA),e=point(n,latB);
    const color=typeof getColor==='function'?getColor(i,t):getColor;
    if(!color)continue;
    c.set(color);
    pos.push(...a,...d,...b,...b,...d,...e);
    for(let j=0;j<6;j++)colors.push(c.r,c.g,c.b);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();
  const mesh=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.97,metalness:.02,polygonOffset:height>.05,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));
  mesh.receiveShadow=true;root.add(mesh);
}

function signTexture(title,accent) {
  const c=document.createElement('canvas');c.width=1024;c.height=160;
  const ctx=c.getContext('2d');
  ctx.fillStyle='#182631';ctx.fillRect(0,0,1024,160);
  ctx.fillStyle=accent;ctx.fillRect(0,0,1024,8);ctx.fillRect(0,152,1024,8);
  for(const s of [18,878])for(let r=0;r<2;r++)for(let j=0;j<4;j++){
    ctx.fillStyle=(r+j)%2?'#2a4550':'#e6e8c9';ctx.fillRect(s+j*28,52+r*28,28,28);
  }
  ctx.font='italic 900 79px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff1d8';ctx.fillText(title,512,83,725);
  const texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace;texture.wrapS=T.RepeatWrapping;texture.repeat.x=-1;return texture;
}
function arch(root,batch,layout,p) {
  const w=layout.width,r=layout.sample(0);
  for(const s of [-1,1]){
    const point=layout.sample(0,(w+.55)*s);
    batch.add('box','#45505d',point.x,point.y+2.65,point.z,.66,5.3,1.02,0,r.heading);
    batch.add('box',p.accent,point.x,point.y+2.4,point.z,.71,.42,1.08,0,r.heading,0,true);
  }
  const board=new T.Mesh(new T.BoxGeometry(w*2+2.6,1.68,.5),new T.MeshStandardMaterial({map:signTexture('TURBOVERSE  GP',p.accent),roughness:.78}));
  board.position.set(r.x,r.y+5.38,r.z);board.rotation.y=r.heading;root.add(board);
  const n=Math.max(12,Math.round(w*2/.7)),tile=w*2/n;
  for(let i=0;i<n;i++)for(let j=0;j<2;j++){
    const pt=layout.sample((j*.67+.12)/layout.length,-w+tile*(i+.5));
    batch.add('box',(i+j)%2?'#24303d':'#e9eacb',pt.x,pt.y+.09,pt.z,tile+.006,.032,.68,0,pt.heading);
  }
}

function grandstand(batch,layout,t,lane,rng,p) {
  const center=layout.sample(t);
  const dir=lane>=0?1:-1;
  for(let row=0;row<4;row++) {
    const q=layout.sample(t,lane+dir*row*1.35);
    batch.add('box',row%2?'#78838d':'#9ba2a2',q.x,q.y+row*.50+.31,q.z,1.43,.70+row*.2,11,0,center.heading);
    for(let seat=0;seat<9;seat++) {
      const d=(seat-4)*1.10,xx=q.x+Math.sin(center.heading)*d,zz=q.z+Math.cos(center.heading)*d;
      const colors=[p.curb,p.accent,'#e9c88d','#8993b2','#d48f9a'];
      batch.add('ball',colors[Math.floor(rng()*colors.length)],xx,q.y+row*.61+.95,zz,.44,.64,.43);
      batch.add('ball','#cf9e81',xx,q.y+row*.61+1.32,zz,.32,.35,.32);
    }
  }
}

export function makeEnvironment(root,race) {
  const {layout}=race,track=race.track||{},arena=layout.kind==='arena',theme=(arena&&layout.arena?.theme)||track.theme||'coast';
  const p={...fallback,...track.palette,...(arena?layout.arena?.palette:null)};
  const rng=seeded((track.id||theme)+(arena?'arena':'')),batch=new Batch(),anim=[];
  const N=160,list=arena?[]:Array.from({length:N},(_,i)=>layout.sample(i/N));
  const minY=arena?0:Math.min(...list.map(a=>a.y)),groundY=minY-2.1;
  const cx=arena?0:list.reduce((s,a)=>s+a.x,0)/N,cz=arena?0:list.reduce((s,a)=>s+a.z,0)/N;
  const radius=arena?(layout.arenaRadius||34):Math.max(...list.map(a=>Math.hypot(a.x-cx,a.z-cz)));
  const night=['city','space','cyber','crystal','carnival','volcano'].includes(theme);
  const sky=createSky(root,p,night);
  const groundColor=theme==='coast'||theme==='garden'?p.water:theme==='volcano'?'#a84239':p.ground;
  batch.add('box',groundColor,cx,groundY-2,cz,2100,4,2100);
  // Terrain several meters below the pavement lets crests read clearly.
  if(!arena){
    const w=layout.width,segments=Math.max(160,Math.min(600,Math.ceil(layout.length/2)));
    roadRibbon(root,layout,-w-4.8,w+4.8,-.10,p.ground,segments);
    const shoulder=['city','space','cyber','stadium'].includes(theme)?'#596373':p.ground;
    for(const sign of [-1,1]){
      const pos=[],col=new T.Color(shoulder);
      for(let i=0;i<segments;i++){
        const s=layout.sample(i/segments,sign*(w+4.8)),e=layout.sample((i+1)/segments,sign*(w+4.8));
        pos.push(s.x,s.y-.095,s.z,e.x,e.y-.095,e.z,s.x,groundY-.4,s.z,e.x,e.y-.095,e.z,e.x,groundY-.4,e.z,s.x,groundY-.4,s.z);
      }
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.computeVertexNormals();
      root.add(new T.Mesh(g,new T.MeshStandardMaterial({color:col,side:T.DoubleSide,roughness:1})));
    }
    roadRibbon(root,layout,-w,w,.018,p.road,segments);
    for(const s of [-1,1]){
      roadRibbon(root,layout,s*(w-.65),s*w,.043,i=>i%4<2?p.curb:'#eee0bb',segments);
      roadRibbon(root,layout,s*(w-.79),s*(w-.66),.048,'#e5dec7',segments);
    }
    roadRibbon(root,layout,-.083,.083,.050,i=>i%9<3?'#d8cfb3':null,segments);
    const roadZones=[...(track.zones||[]),...(track.shortcuts||[]).map(q=>({...q,surface:track.shortcutSurface,shortcut:true}))];
    const zoneColors={sand:'#cfa478',grass:'#8eaf78',mud:'#806450',dirt:'#ad8a72',ice:'#a2d9e1',water:'#67beb8','anti-gravity':'#7c79a4'};
    for(const q of roadZones){
      const left=layout.toLane(q.lane)-q.width*.5,right=layout.toLane(q.lane)+q.width*.5;
      const color=zoneColors[q.surface]||(q.shortcut?tint(p.road,1.2):null);
      if(!color)continue;
      roadRibbon(root,layout,left,right,.055,(i,t)=>{
        const raw=layout.toT(t);
        return raw>=q.t && raw<=q.end?(i%6===0?tint(color,1.05):color):null;
      },segments);
    }
    arch(root,batch,layout,p);
    for(let i=0;i<Math.round(layout.length/4.8);i++){
      const t=i/Math.round(layout.length/4.8);
      for(const s of [-1,1]){
        // Open scenic shoulders as well as protected elevated corners.
        if(theme!=='space'&&theme!=='cyber' && (Math.floor(t*11+s+4)%4<2||t<.026))continue;
        const raw=layout.toT(t);
        if((track.shortcuts||[]).some(q=>raw>=q.t-.012&&raw<=q.end+.012&&s===Math.sign(layout.toLane(q.lane))))continue;
        const a=layout.sample(t,s*(w+1.48));
        batch.add('pole','#5c6568',a.x,a.y+.40,a.z,.17,.91,.17);
        batch.add('box',i%6===0?p.accent:'#a6a9ac',a.x,a.y+.58,a.z,.19,.27,4.76,0,a.heading);
      }
    }
    const count=Math.max(40,Math.min(165,Math.round(layout.length/5.1)));
    for(let i=0;i<count;i++){
      const t=(i+rng()*.65)/count,s=rng()>.5?1:-1,lane=s*(w+7+rng()*23);
      const a=layout.sample(t,lane);
      if(list.some((q,j)=>Math.abs(j/N-t)>.036&&Math.abs(j/N-t)<.965&&Math.hypot(q.x-a.x,q.z-a.z)<w+5))continue;
      sculpture(batch,theme,a.x,groundY,a.z,4.5+rng()*5.7,rng,p);
    }
    grandstand(batch,layout,.041,-(w+4.12),rng,p);
    grandstand(batch,layout,.967,w+4.0,rng,p);
    for(let row=0;row<3;row++){
      const t=1-(row*3.2+3)/layout.length;
      for(const sign of [-1,1]){
        const c=layout.sample(t,sign*w*.35);
        batch.add('box','#e4ddc5',c.x,c.y+.07,c.z,1.82,.028,.105,0,c.heading);
      }
    }
  } else {
    const r=layout.arenaRadius||35;
    batch.add('drum',p.road,0,-.39,0,r*2,.78,r*2);
    for(let j=0;j<64;j++){
      const a=j/64*TAU,xx=Math.sin(a)*r,zz=Math.cos(a)*r;
      batch.add('box',j%2?p.curb:'#c5c9b9',xx,.54,zz,r*.102,1.1,.5,0,a);
      if(j%3===0)sculpture(batch,theme,xx*1.24,groundY,zz*1.24,5.5+rng()*4,rng,p);
    }
    for(const a of layout.arena?.obstacles||[]){
      const r=a.radius||a.r||1.65;
      batch.add('drum',p.curb,a.x,.7,a.z,r*2,1.4,r*2);
      batch.add('drum',p.accent,a.x,1.46,a.z,r*1.90,.13,r*1.90);
    }
  }
  const mountainCols=theme==='coast'?['#87a7a7','#759b9a','#719395']:night?['#34364f','#4b445e','#54506b']:[tint(p.ground,.71),tint(p.ground,.85),tint(p.ground,.62)];
  for(let i=0;i<37;i++){
    const a=(i+rng()*.4)*TAU/37,r=radius+70+rng()*110,s=25+rng()*42;
    const x=cx+Math.sin(a)*r,z=cz+Math.cos(a)*r;
    if(theme==='city'||theme==='cyber')sculpture(batch,theme,x,groundY,z,s*.43,rng,p);
    else{
      batch.add('rock',mountainCols[i%3],x,groundY+s*.105,z,s*(1.4+rng()*.5),s*(.75+rng()*.8),s*(1.3+rng()),0,a);
      if(theme==='ice')batch.add('cone','#e6f6f2',x,groundY+s*.63,z,s*.57,s*.38,s*.57);
    }
  }
  if(theme==='coast'){
    const q=arena?{x:cx-54,z:cz+53}:layout.sample(.17,-layout.width-31),h=arena?8.6:13.7;
    batch.add('boulder','#c3997a',q.x,groundY+.12,q.z,23,3.1,18,0,.35);
    for(let j=0;j<4;j++)batch.add('stump',j%2?'#e98971':'#f6dfbb',q.x,groundY+1.40+h*(j+.5)/4,q.z,2.9-j*.24,h*.25,2.9-j*.24);
    batch.add('drum','#40596a',q.x,groundY+h+1.6,q.z,2.60,.38,2.60);
    batch.add('drum','#ffda8a',q.x,groundY+h+2.33,q.z,1.58,1.12,1.58,0,0,0,true);
    batch.add('cone','#df795f',q.x,groundY+h+3.15,q.z,2.55,1.14,2.55);
    const tide=new T.Group(),b=new Batch();
    for(let i=0;i<8;i++){
      const a=i*.83+1.4,r=radius+38+(i%3)*12,x=cx+Math.sin(a)*r,z=cz+Math.cos(a)*r;
      b.add('leaf','#825e5f',x,groundY+.15,z,1.4,.80,4.9,0,a);
      b.add('pole','#bf9f80',x,groundY+2.45,z,.10,4.6,.10);
      b.add('cone',i%2?'#fff0ce':'#ef927f',x+.20,groundY+2.5,z,1.9,3.40,.29,0,a,-.15);
    }
    b.finish(tide);root.add(tide);anim.push({object:tide,axis:'tide',speed:.5});
  }
  if(theme==='space'){
    batch.add('ball','#c1a4bb',cx+100,76,cz-152,47,47,47);
    batch.add('ring','#d4c7a2',cx+100,76,cz-152,85,85,85,1.2,.25,-.18);
  }
  if(theme==='carnival'){
    const wheel=new T.Group(),wb=new Batch();
    wb.add('ring',p.accent,0,0,0,23,23,1,0,0,0,true);
    for(let j=0;j<12;j++){const a=j*Math.PI/6;wb.add('box','#cfacb4',Math.sin(a)*5,Math.cos(a)*5,0,.16,10,.16,0,0,-a);wb.add('ball',j%2?p.curb:p.accent,Math.sin(a)*10.3,Math.cos(a)*10.3,0,1.4,1.55,1.25);}
    wb.finish(wheel);wheel.position.set(cx,groundY+16,cz);root.add(wheel);anim.push({object:wheel,axis:'z',speed:.13});
    batch.add('pole','#ac8292',cx,groundY+8,cz,.88,16,.88);
  }
  // Wave glints, islands and cloud layers give open tracks a moving horizon.
  if(theme==='coast'||theme==='garden'||theme==='volcano'){
    for(let i=0;i<105;i++){
      const x=cx+(rng()-.5)*radius*5,z=cz+(rng()-.5)*radius*5;
      batch.add('box',theme==='volcano'?'#f77548':'#a0ddcb',x,groundY+.014,z,1+rng()*7,.05,.13+rng()*.25);
    }
  }
  if(!night || theme==='space'){
    const clouds=new T.Group(),cb=new Batch();
    for(let i=0;i<(night?150:27);i++){
      const a=rng()*TAU,rad=radius*.7+rng()*220;
      const x=cx+Math.sin(a)*rad,z=cz+Math.cos(a)*rad,y=24+rng()*33;
      if(night)cb.add('ball','#dceaf7',x,y+35,z,.13,.13,.13,0,0,0,true);
      else for(let j=0;j<3;j++)cb.add('boulder',j===2?'#f9e7cd':'#f4e2d3',x+j*3.9,y+rng()*1.4,z,9+j*2,3.2+rng()*2.1,5.6);
    }
    cb.finish(clouds);root.add(clouds);anim.push({object:clouds,axis:'cloud',speed:.55});
  }
  batch.finish(root);
  return {palette:p,sky,night,animate(t,dt){for(const a of anim){if(a.axis==='cloud')a.object.position.x=Math.sin(t*.038)*14;else if(a.axis==='tide')a.object.position.y=Math.sin(t*.8)*.12;else a.object.rotation[a.axis]+=dt*a.speed;}}};
}
